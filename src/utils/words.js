// Funciones puras sobre palabras: no dependen de React, así se pueden reusar y probar solas.

const ONLY_LETTERS = /^[a-záéíóúüñ]+$/

// Para comparar letras ignoramos la tilde (casa -> árbol es válido),
// pero la ñ se respeta porque es otra letra (año y ano son palabras distintas).
const LETTERS_WITHOUT_ACCENT = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' }

function baseLetter(letter) {
  return LETTERS_WITHOUT_ACCENT[letter] ?? letter
}

// Lo que escribió el usuario: sin espacios a los costados, en minúscula
// y con las tildes "pegadas" a la letra (NFC), así 'á' cuenta como 1 letra.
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

// "camion" y "camión" cuentan como la misma palabra (la API tampoco las distingue)
function withoutAccents(word) {
  return [...word].map(baseLetter).join('')
}

export function wasAlreadyUsed(word, usedWords) {
  const target = withoutAccents(word)
  return usedWords.some((usedWord) => withoutAccents(usedWord) === target)
}

// 1 punto por letra
export function wordScore(word) {
  return word.length
}

export function calculateScore(words) {
  return words.reduce((total, word) => total + wordScore(word), 0)
}
