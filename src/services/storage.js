import { RANKING_SIZE } from '../constants/game.js'

const RANKING_KEY = 'palabras-encadenadas:ranking'
const PLAYER_KEY = 'palabras-encadenadas:jugador'

function readJson(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

function isValidEntry(entry) {
  return (
    typeof entry === 'object' &&
    entry !== null &&
    typeof entry.id === 'string' &&
    typeof entry.name === 'string' &&
    Number.isFinite(entry.score) &&
    Number.isFinite(entry.wordCount) &&
    typeof entry.date === 'string'
  )
}

function byBestScore(a, b) {
  return b.score - a.score || b.wordCount - a.wordCount || a.date.localeCompare(b.date)
}

export function getRanking() {
  const saved = readJson(RANKING_KEY, [])
  if (!Array.isArray(saved)) return []
  return saved.filter(isValidEntry).sort(byBestScore).slice(0, RANKING_SIZE)
}

export function saveToRanking({ name, score, wordCount }) {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    score,
    wordCount,
    date: new Date().toISOString(),
  }

  const ranking = [...getRanking(), entry].sort(byBestScore).slice(0, RANKING_SIZE)
  writeJson(RANKING_KEY, ranking)

  const index = ranking.findIndex((saved) => saved.id === entry.id)
  return { id: entry.id, position: index === -1 ? null : index + 1 }
}

export function getLastPlayerName() {
  const saved = readJson(PLAYER_KEY, '')
  return typeof saved === 'string' ? saved : ''
}

export function saveLastPlayerName(name) {
  writeJson(PLAYER_KEY, name)
}
