import { useState } from 'react'
import { DEFAULT_PLAYER_NAME, SECONDS_PER_TURN } from '../../constants/game.js'
import { getLastPlayerName, saveLastPlayerName } from '../../services/storage.js'

export default function PlayerForm({ onStart }) {
  const [name, setName] = useState(getLastPlayerName)

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    saveLastPlayerName(trimmedName)
    onStart(trimmedName || DEFAULT_PLAYER_NAME)
  }

  return (
    <section className="card player-form" aria-labelledby="player-form-title">
      <h1 id="player-form-title" className="player-form__title">
        ¿Quién juega?
      </h1>

      <form className="player-form__form" onSubmit={handleSubmit}>
        <label htmlFor="player-name" className="player-form__label">
          Tu nombre (para el ranking)
        </label>
        <div className="player-form__row">
          <input
            id="player-name"
            className="player-form__input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            onFocus={(event) => event.target.select()}
            placeholder={DEFAULT_PLAYER_NAME}
            maxLength={20}
            autoComplete="nickname"
            autoFocus
          />
          <button type="submit" className="btn btn--dark">
            ¡A jugar!
          </button>
        </div>
        <p className="player-form__hint">Si lo dejás vacío jugás como «{DEFAULT_PLAYER_NAME}».</p>
      </form>

      <ul className="player-form__rules">
        <li>Cada palabra empieza con la última letra de la anterior.</li>
        <li>Tenés {SECONDS_PER_TURN} segundos por palabra.</li>
        <li>Cada letra suma 1 punto.</li>
      </ul>
    </section>
  )
}
