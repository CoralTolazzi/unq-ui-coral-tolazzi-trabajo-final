import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import RankingTable from '../components/ranking/RankingTable.jsx'
import { RANKING_SIZE } from '../constants/game.js'
import { getRanking } from '../services/storage.js'
import './pages.css'

export default function RankingPage() {
  const [ranking] = useState(getRanking)
  const location = useLocation()
  const highlightId = location.state?.highlightId

  return (
    <section className="card content-card" aria-labelledby="ranking-title">
      <h1 id="ranking-title" className="content-card__title">
        Ranking
      </h1>
      <p className="content-card__intro">Los {RANKING_SIZE} mejores puntajes jugados en este navegador.</p>

      {ranking.length === 0 ? (
        <p className="ranking__empty">Todavía no hay partidas guardadas. ¡Jugá la primera!</p>
      ) : (
        <RankingTable entries={ranking} highlightId={highlightId} />
      )}

      <div className="content-card__actions">
        <Link to="/jugar" className="btn btn--dark">
          Jugar
        </Link>
        <Link to="/" className="btn btn--outline">
          Volver al menú
        </Link>
      </div>
    </section>
  )
}
