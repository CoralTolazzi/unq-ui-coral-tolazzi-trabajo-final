import { SECONDS_PER_TURN } from '../../constants/game.js'
import StatCard from './StatCard.jsx'

const URGENT_SECONDS = 5
const SEGMENTS = Array.from({ length: SECONDS_PER_TURN }, (_, index) => index + 1)

export default function Timer({ secondsLeft, isRunning }) {
  const isUrgent = isRunning && secondsLeft <= URGENT_SECONDS

  return (
    <StatCard
      label="Tiempo"
      value={
        <>
          {secondsLeft}
          <span className="stat-card__unit">seg</span>
        </>
      }
      className={`timer ${isUrgent ? 'timer--urgent' : ''}`}
    >
      <div className="timer__bar" aria-hidden="true">
        {SEGMENTS.map((segment) => (
          <span key={segment} className={segment <= secondsLeft ? 'timer__segment is-full' : 'timer__segment'} />
        ))}
      </div>
      <p className="stat-card__hint">{isRunning ? 'para la próxima palabra' : 'Arranca con tu primera palabra'}</p>
    </StatCard>
  )
}
