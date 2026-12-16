import { NavLink } from 'react-router-dom'
import SelectorEquipo from './SelectorEquipo'

const ENLACES = [
  { a: '/app', texto: 'Dashboard', icono: 'bi-speedometer2', fin: true },
  { a: '/app/plantilla', texto: 'Plantilla', icono: 'bi-people-fill' },
  { a: '/app/pizarra-tactica', texto: 'Pizarra Táctica', icono: 'bi-easel' },
  { a: '/app/entrenamientos', texto: 'Entrenamientos', icono: 'bi-stopwatch-fill' },
  { a: '/app/estadisticas', texto: 'Estadísticas', icono: 'bi-bar-chart-fill' },
  { a: '/app/ia-coach', texto: 'IA Coach', icono: 'bi-robot' },
]

export default function Navbar() {
  return (
    <header className="mh-navbar sticky-top">
      <div className="d-flex flex-wrap align-items-center gap-2 px-3 py-2">
        <NavLink
          to="/app"
          className="mh-logo d-flex align-items-center gap-2 text-decoration-none me-2"
        >
          <i className="bi bi-shield-fill fs-4" aria-hidden="true" />
          <span className="fw-bold">
            mister<span className="mh-logo-amarillo">Hub</span>
          </span>
        </NavLink>

        <SelectorEquipo />

        <div className="ms-auto d-none d-lg-flex align-items-center gap-3 mh-usuario">
          <span className="d-flex align-items-center gap-2">
            <i className="bi bi-person-circle fs-5" aria-hidden="true" />
            Entrenador
          </span>
          <i className="bi bi-gear-fill fs-5" aria-hidden="true" />
        </div>
      </div>

      <nav className="mh-navbar-tabs d-flex align-items-center gap-1 px-2">
        {ENLACES.map((enlace) => (
          <NavLink
            key={enlace.a}
            to={enlace.a}
            end={enlace.fin}
            className={({ isActive }) =>
              `mh-tab d-flex align-items-center gap-2 ${isActive ? 'active' : ''}`
            }
          >
            <i className={`bi ${enlace.icono}`} aria-hidden="true" />
            {enlace.texto}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
