const ONLY_LETTERS = /^[a-záéíóúüñ]+$/

const LETTERS_WITHOUT_ACCENT = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' }

function baseLetter(letter) {
  return LETTERS_WITHOUT_ACCENT[letter] ?? letter
}

export function cleanWord(rawWord) {
  return rawWord.trim().toLowerCase().normalize('NFC')
}

export function isSingleWord(word) {
  return ONLY_LETTERS.test(word)
}

export function lastLetter(word) {
  return baseLetter(word.at(-1))
}

export function startsWith(word, letter) {
  return baseLetter(word[0]) === letter
}

function withoutAccents(word) {
  return [...word].map(baseLetter).join('')
}

export function wasAlreadyUsed(word, usedWords) {
  const target = withoutAccents(word)
  return usedWords.some((usedWord) => withoutAccents(usedWord) === target)
}

export function wordScore(word) {
  return word.length
}

export function calculateScore(words) {
  return words.reduce((total, word) => total + wordScore(word), 0)
}
