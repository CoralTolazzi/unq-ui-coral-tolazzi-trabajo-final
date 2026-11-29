import { Link, NavLink, Outlet } from 'react-router'

const SECTIONS = [
  { to: '/jugar', label: 'Jugar' },
  { to: '/ranking', label: 'Ranking' },
  { to: '/como-jugar', label: 'Cómo jugar' },
]

// Encabezado con navegación para todas las pantallas menos el menú principal
export default function PageLayout() {
  return (
    <div className="page">
      <header className="page__header">
        <Link to="/" className="page__logo">
          Palabras <span>Encadenadas</span>
        </Link>
        <nav aria-label="Secciones">
          <ul className="page__nav">
            {SECTIONS.map((section) => (
              <li key={section.to}>
                <NavLink to={section.to} className="pill pill--small">
                  {section.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="page__main">
        <Outlet />
      </main>
    </div>
  )
}
