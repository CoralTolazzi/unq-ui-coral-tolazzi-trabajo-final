import { Link } from 'react-router'
import Skyline from '../components/pixel/Skyline.jsx'
import Sparkle from '../components/pixel/Sparkle.jsx'
import './pages.css'

const MENU = [
  { to: '/jugar', label: 'Jugar' },
  { to: '/ranking', label: 'Ranking' },
  { to: '/como-jugar', label: 'Cómo jugar' },
]

export default function HomePage() {
  return (
    <main className="home">
      <div className="home__content">
        <div className="home__heading">
          <Sparkle size={36} className="home__sparkle" />
          <h1 className="home__title">
            <span>Palabras</span> <span>Encadenadas</span>
          </h1>
          <Sparkle size={36} className="home__sparkle" />
        </div>
        <p className="home__subtitle">Formá la cadena de palabras más larga antes de que se acabe el tiempo.</p>

        <nav aria-label="Menú principal">
          <ol className="menu">
            {MENU.map((item, index) => (
              <li key={item.to}>
                <Link to={item.to} className="menu__item">
                  <span className="menu__number" aria-hidden="true">
                    {index + 1}
                  </span>
                  <span className="menu__label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <footer className="home__footer">
        <Skyline className="home__skyline" />
        <p className="home__credits">
          Hecho por: <strong>Coral Tolazzi</strong>
        </p>
      </footer>
    </main>
  )
}
