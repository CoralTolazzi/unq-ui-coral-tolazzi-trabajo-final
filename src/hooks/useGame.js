import { useCallback, useReducer, useRef } from 'react'
import { SECONDS_PER_TURN } from '../constants/game.js'
import { saveToRanking } from '../services/storage.js'
import { existsInDictionary } from '../services/wordApi.js'
import {
  calculateScore,
  cleanWord,
  isSingleWord,
  lastLetter,
  startsWith,
  wasAlreadyUsed,
  wordScore,
} from '../utils/words.js'
import { useCountdown } from './useCountdown.js'

const TURN_MS = SECONDS_PER_TURN * 1000

const MESSAGES = {
  notAWord: 'Escribí una sola palabra, usando solo letras.',
  notChained: (letter) =>
    `La palabra no respeta la regla de encadenamiento: tiene que empezar con «${letter.toUpperCase()}».`,
  alreadyUsed: 'La palabra ya fue utilizada.',
  notFound: 'La palabra no existe.',
  apiError: 'No pudimos validar la palabra con el diccionario. Revisá tu conexión y probá de nuevo.',
  accepted: (word) => `¡${word.toUpperCase()}! +${wordScore(word)} puntos`,
}

const initialState = {
  gameId: 0,
  status: 'waiting', // 'waiting' (sin palabras todavía) | 'playing' | 'finished'
  words: [],
  deadline: null,
  isValidating: false,
  feedback: null, // { type: 'success' | 'error', text }
  result: null, // { id, position } en el ranking, al terminar
}

// Todas las transiciones de la partida en un solo lugar.
// Las respuestas de la API que llegan tarde (partida terminada o reiniciada) se ignoran.
function gameReducer(state, action) {
  const isStale = action.gameId !== undefined && action.gameId !== state.gameId
  if (isStale) return state

  switch (action.type) {
    case 'validation_started':
      return { ...state, isValidating: true, feedback: null }

    case 'word_rejected':
      if (state.status === 'finished') return state
      return { ...state, isValidating: false, feedback: { type: 'error', text: action.message } }

    case 'word_accepted':
      if (state.status === 'finished') return state
      return {
        ...state,
        status: 'playing',
        words: [...state.words, action.word],
        deadline: action.now + TURN_MS,
        isValidating: false,
        feedback: { type: 'success', text: MESSAGES.accepted(action.word) },
      }

    case 'feedback_cleared':
      return state.feedback ? { ...state, feedback: null } : state

    case 'time_up':
      return { ...state, status: 'finished', deadline: null, isValidating: false, result: action.result }

    case 'reset':
      return { ...initialState, gameId: state.gameId + 1 }

    default:
      throw new Error(`Acción desconocida: ${action.type}`)
  }
}

// Validaciones que no necesitan la API: se hacen primero para no gastar pedidos de más
function findLocalError(word, usedWords, requiredLetter) {
  if (!isSingleWord(word)) return MESSAGES.notAWord
  if (requiredLetter && !startsWith(word, requiredLetter)) return MESSAGES.notChained(requiredLetter)
  if (wasAlreadyUsed(word, usedWords)) return MESSAGES.alreadyUsed
  return null
}

export function useGame(playerName) {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const isValidatingRef = useRef(false) // evita mandar dos palabras a la vez (doble Enter / doble click)
  const { gameId, status, words } = state

  const lastWord = words.at(-1)
  const requiredLetter = lastWord ? lastLetter(lastWord) : null
  const score = calculateScore(words)

  const finishGame = useCallback(() => {
    const result = saveToRanking({ name: playerName, score: calculateScore(words), wordCount: words.length })
    dispatch({ type: 'time_up', result })
  }, [playerName, words])

  // Si la palabra se mandó antes de que llegue a 0, la partida espera la respuesta
  // de la API: el jugador no pierde porque la validación tarde.
  const timeLeftMs = useCountdown(state.deadline, TURN_MS, finishGame, state.isValidating)

  // Devuelve true si la palabra entró en la cadena, así el input sabe si limpiarse
  const submitWord = useCallback(
    async (rawWord) => {
      if (isValidatingRef.current || status === 'finished') return false

      const word = cleanWord(rawWord)
      const localError = findLocalError(word, words, requiredLetter)
      if (localError) {
        dispatch({ type: 'word_rejected', message: localError })
        return false
      }

      isValidatingRef.current = true
      dispatch({ type: 'validation_started' })
      try {
        const exists = await existsInDictionary(word)
        if (exists) {
          dispatch({ type: 'word_accepted', word, now: Date.now(), gameId })
          return true
        }
        dispatch({ type: 'word_rejected', message: MESSAGES.notFound, gameId })
        return false
      } catch {
        dispatch({ type: 'word_rejected', message: MESSAGES.apiError, gameId })
        return false
      } finally {
        isValidatingRef.current = false
      }
    },
    [gameId, status, words, requiredLetter],
  )

  const clearFeedback = useCallback(() => dispatch({ type: 'feedback_cleared' }), [])

  const restartGame = useCallback(() => {
    isValidatingRef.current = false
    dispatch({ type: 'reset' })
  }, [])

  return {
    status,
    words,
    score,
    requiredLetter,
    secondsLeft: Math.ceil(timeLeftMs / 1000),
    isValidating: state.isValidating,
    feedback: state.feedback,
    result: state.result,
    submitWord,
    clearFeedback,
    restartGame,
  }
}
