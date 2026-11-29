import { useState } from 'react'
import Game from '../components/game/Game.jsx'
import PlayerForm from '../components/game/PlayerForm.jsx'
import '../components/game/game.css'

export default function GamePage() {
  const [playerName, setPlayerName] = useState(null)

  if (playerName === null) {
    return <PlayerForm onStart={setPlayerName} />
  }

  return <Game playerName={playerName} onChangePlayer={() => setPlayerName(null)} />
}
