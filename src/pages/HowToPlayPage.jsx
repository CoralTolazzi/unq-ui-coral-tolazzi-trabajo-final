import { Link } from 'react-router'
import PixelArt from '../components/pixel/PixelArt.jsx'
import { CURSOR } from '../components/pixel/patterns.js'
import { SECONDS_PER_TURN } from '../constants/game.js'
import { calculateScore, wordScore } from '../utils/words.js'
import './pages.css'

const RULES = [
  'Escribí cualquier palabra para empezar la cadena.',
  'Cada palabra nueva tiene que empezar con la última letra de la anterior. Las tildes no importan: casa → árbol vale.',
  'No podés repetir palabras y todas tienen que existir en el diccionario.',
  `Tenés ${SECONDS_PER_TURN} segundos por turno. El reloj arranca con tu primera palabra y vuelve a ${SECONDS_PER_TURN} con cada palabra válida. Los intentos inválidos no lo reinician.`,
  'Si una palabra no vale, te avisamos por qué: no existe, ya la usaste o no respeta la cadena.',
  'Cuando el reloj llega a 0 se termina la partida y tu puntaje se guarda en el ranking.',
]

const EXAMPLE = ['casa', 'árbol', 'luna']

export default function HowToPlayPage() {
  return (
    <section className="card content-card" aria-labelledby="how-to-title">
      <h1 id="how-to-title" className="content-card__title">
        Cómo jugar
      </h1>
      <p className="content-card__intro">El objetivo es formar la cadena más larga posible antes de que se acabe el tiempo.</p>

      <ul className="rules">
        {RULES.map((rule) => (
          <li key={rule} className="rules__item">
            <PixelArt art={CURSOR} pixelSize={2} className="rules__icon" />
            <span>{rule}</span>
          </li>
        ))}
      </ul>

      <div className="example">
        <h2 className="example__title">Puntaje: 1 punto por letra</h2>
        <ol className="example__chain">
          {EXAMPLE.map((word) => (
            <li key={word} className="example__word">
              {word} <span>+{wordScore(word)}</span>
            </li>
          ))}
        </ol>
        <p className="example__total">
          Total: <strong>{calculateScore(EXAMPLE)} puntos</strong>
        </p>
      </div>

      <div className="content-card__actions">
        <Link to="/jugar" className="btn btn--dark">
          ¡Jugar!
        </Link>
        <Link to="/" className="btn btn--outline">
          Volver al menú
        </Link>
      </div>
    </section>
  )
}
