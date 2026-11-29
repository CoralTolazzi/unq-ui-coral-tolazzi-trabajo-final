import { useEffect, useId, useRef } from 'react'
import { wordScore } from '../../utils/words.js'

// Muestra la cadena en orden y resalta la última letra de cada palabra (el "eslabón").
// La lista tiene scroll propio y baja sola hasta la última palabra.
export default function WordChain({ words, title = 'Tu cadena', emptyText }) {
  const listRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [words])

  return (
    <section className="word-chain" aria-labelledby={titleId}>
      <h2 id={titleId} className="word-chain__title">
        {title}
      </h2>
      {words.length === 0 ? (
        <p className="word-chain__empty">{emptyText}</p>
      ) : (
        <ol ref={listRef} className="word-chain__list">
          {words.map((word) => (
            <li key={word} className="word-chain__item">
              <span className="word-chain__word">
                {word.slice(0, -1)}
                <mark>{word.at(-1)}</mark>
              </span>
              <span className="word-chain__points">+{wordScore(word)}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
