import { Link } from 'react-router'
import WordChain from './WordChain.jsx'

export default function GameOver({ playerName, words, score, result, onPlayAgain, onChangePlayer }) {
  const position = result?.position

  return (
    <section className="card game-over" aria-labelledby="game-over-title">
      <h1 id="game-over-title" className="game-over__title">
        ¡Se acabó el tiempo!
      </h1>
      <p className="game-over__subtitle">
        Terminó la partida de <strong>{playerName}</strong>
      </p>

      <dl className="game-over__stats">
        <div className="game-over__stat">
          <dt>Palabras encadenadas</dt>
          <dd>{words.length}</dd>
        </div>
        <div className="game-over__stat">
          <dt>Puntaje final</dt>
          <dd>{score}</dd>
        </div>
      </dl>

      <p className="game-over__ranking">
        {position
          ? `¡Entraste al ranking en el puesto #${position}!`
          : 'Esta vez no entraste al top 10. ¡Probá de nuevo!'}
      </p>

      <WordChain words={words} title="Tu cadena final" />

      <div className="game-over__actions">
        <button type="button" className="btn btn--dark" onClick={onPlayAgain} autoFocus>
          Jugar otra vez
        </button>
        <Link to="/ranking" state={{ highlightId: result?.id }} className="btn btn--outline">
          Ver ranking
        </Link>
        <button type="button" className="btn btn--outline" onClick={onChangePlayer}>
          Cambiar jugador
        </button>
      </div>
    </section>
  )
}
