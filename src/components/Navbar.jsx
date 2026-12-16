import { NavLink } from 'react-router-dom'
import SelectorEquipo from './SelectorEquipo'

const ENLACES = [
  { a: '/', texto: 'Dashboard', icono: 'bi-speedometer2' },
  { a: '/plantilla', texto: 'Plantilla', icono: 'bi-people-fill' },
  { a: '/pizarra-tactica', texto: 'Pizarra Táctica', icono: 'bi-easel' },
  { a: '/entrenamientos', texto: 'Entrenamientos', icono: 'bi-stopwatch-fill' },
  { a: '/estadisticas', texto: 'Estadísticas', icono: 'bi-bar-chart-fill' },
]

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-mh sticky-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <i className="bi bi-shield-fill text-warning fs-4" aria-hidden="true" />
          <span className="fw-bold">misterHub</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
          aria-controls="menuPrincipal"
          aria-expanded="false"
          aria-label="Abrir menú de navegación"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {ENLACES.map((enlace) => (
              <li className="nav-item" key={enlace.a}>
                <NavLink
                  className="nav-link"
                  to={enlace.a}
                  end={enlace.a === '/'}
                >
                  <i className={`bi ${enlace.icono} me-1`} aria-hidden="true" />
                  {enlace.texto}
                </NavLink>
              </li>
            ))}
          </ul>
          <SelectorEquipo />
        </div>
      </div>
    </nav>
  )
}