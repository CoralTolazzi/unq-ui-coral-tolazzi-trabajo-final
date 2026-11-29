import { useGame } from '../../hooks/useGame.js'
import Feedback from './Feedback.jsx'
import GameOver from './GameOver.jsx'
import NextLetter from './NextLetter.jsx'
import StatCard from './StatCard.jsx'
import Timer from './Timer.jsx'
import WordChain from './WordChain.jsx'
import WordInput from './WordInput.jsx'

export default function Game({ playerName, onChangePlayer }) {
  const game = useGame(playerName)

  if (game.status === 'finished') {
    return (
      <GameOver
        playerName={playerName}
        words={game.words}
        score={game.score}
        result={game.result}
        onPlayAgain={game.restartGame}
        onChangePlayer={onChangePlayer}
      />
    )
  }

  return (
    <section className="game" aria-labelledby="game-title">
      <h1 id="game-title" className="sr-only">
        Partida de {playerName}
      </h1>
      <div className="game__stats">
        <Timer secondsLeft={game.secondsLeft} isRunning={game.status === 'playing'} />
        <StatCard label="Puntaje" value={game.score} />
        <StatCard label="Palabras" value={game.words.length} />
      </div>

      <div className="game__board">
        <div className="card game__play">
          <p className="game__player">
            Juega: <strong>{playerName}</strong>
          </p>
          <NextLetter letter={game.requiredLetter} />
          <WordInput
            onSubmit={game.submitWord}
            onType={game.clearFeedback}
            isValidating={game.isValidating}
          />
          <Feedback feedback={game.feedback} />
        </div>

        <div className="card game__chain">
          <WordChain words={game.words} emptyText="Todavía no hay palabras. ¡La primera la elegís vos!" />
        </div>
      </div>
    </section>
  )
}
