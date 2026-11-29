import { WORD_API_URL } from '../constants/game.js'

const TIMEOUT_MS = 8000

// Pregunta a la API de la cátedra si la palabra existe en el diccionario.
// Devuelve true o false. Si la API falla (sin conexión, timeout, error 4xx/5xx)
// lanza un error: quien la usa decide qué mostrarle al usuario.
export async function existsInDictionary(word) {
  const url = `${WORD_API_URL}?word=${encodeURIComponent(word)}`
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) })

  if (!response.ok) {
    throw new Error(`La API respondió con estado ${response.status}`)
  }

  const data = await response.json()
  return data.exists === true
}
