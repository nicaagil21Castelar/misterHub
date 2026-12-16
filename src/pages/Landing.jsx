import { Link } from 'react-router-dom'

const ENLACES_SECCION = [
  { href: '#caracteristicas', texto: 'Características' },
  { href: '#como-funciona', texto: 'Cómo Funciona' },
  { href: '#pizarra', texto: 'Pizarra Táctica' },
  { href: '#precios', texto: 'Precios' },
  { href: '#ia-coach', texto: 'IA Coach' },
]

const CARACTERISTICAS = [
  {
    icono: 'bi-trophy-fill',
    titulo: 'Multi-Equipo (Máx. 10)',
    texto: 'Gestiona hasta 10 equipos a la vez con selector persistente y ficha por equipo.',
  },
  {
    icono: 'bi-easel',
    titulo: 'Pizarra Táctica 2D',
    texto: 'Alineaciones con caras sobre campo proporcional para F11, F7 y Futsal.',
    id: 'pizarra',
  },
  {
    icono: 'bi-robot',
    titulo: 'IA Coach & Análisis',
    texto: 'Sesiones de entrenamiento generadas con IA y estadísticas de temporada.',
  },
]

const PASOS = [
  { numero: 1, titulo: 'Crea tus equipos', texto: 'Registra hasta 10 equipos con su categoría y modalidad.' },
  { numero: 2, titulo: 'Gestiona la plantilla', texto: 'Jugadores con dorsal, posición, estado y fotos.' },
  { numero: 3, titulo: 'Entrena y compite', texto: 'Planifica sesiones, alinea el equipo y guarda actas.' },
]

function MockupHero() {
  const barras = [
    [40, 'ficha-amarilla'], [70, 'ficha-roja'], [55, 'ficha-amarilla'],
    [85, 'ficha-roja'], [60, 'ficha-amarilla'], [75, 'ficha-roja'],
  ]
  return (
    <div className="mock-window" aria-hidden="true">
      <div className="mock-barra">
        <span className="mock-dot" style={{ background: '#ef4444' }} />
        <span className="mock-dot" style={{ background: '#facc15' }} />
        <span className="mock-dot" style={{ background: '#22c55e' }} />
      </div>
      <div className="mock-cuerpo">
        <div className="mock-panel d-none d-md-flex flex-column gap-2">
          <span className="fw-semibold mh-logo-amarillo">misterHub</span>
          <span>Dashboard</span>
          <span className="mh-logo-amarillo fw-semibold">Equipos</span>
          <span>Pizarra</span>
          <span>Plantilla</span>
          <span>Entrenos</span>
          <span>Stats</span>
        </div>
        <div className="campo-mini mx-auto w-100">
          {[
            [50, 10], [25, 30], [75, 30], [35, 55], [65, 55], [40, 80], [60, 80],
          ].map(([x, y], indice) => (
            <span
              key={`${x}-${y}`}
              className={`ficha-jugador ${indice % 2 === 0 ? 'ficha-amarilla' : 'ficha-roja'}`}
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}
        </div>
        <div className="d-flex flex-column gap-2">
          <div className="mock-panel">
            <div className="fw-semibold mb-2">Asistencia</div>
            <div className="d-flex gap-1 align-items-end" style={{ height: '3.5rem' }}>
              {barras.map(([altura, color], indice) => (
                <span
                  key={indice}
                  className={`mock-barra-v ${color}`}
                  style={{ height: `${altura}%` }}
                />
              ))}
            </div>
          </div>
          <div className="mock-panel">
            <div className="fw-semibold mb-1">Partidos recientes</div>
            <div className="d-flex justify-content-between">
              <span>Juvenil A</span>
              <span className="fw-bold">1 – 2</span>
              <span>Mister A</span>
            </div>
          </div>
          <div className="mock-panel d-flex gap-2 justify-content-around">
            <span
              className="mock-circulo"
              style={{ background: 'conic-gradient(#facc15 60%, #1e293b 0)' }}
            >
              60%
            </span>
            <span
              className="mock-circulo"
              style={{ background: 'conic-gradient(#dc2626 35%, #1e293b 0)' }}
            >
              35%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Landing() {
  return (
    <div className="landing" data-bs-theme="dark">
      <header className="landing-nav py-3">
        <div className="container d-flex flex-wrap align-items-center gap-3">
          <Link to="/app" className="mh-logo d-flex align-items-center gap-2 text-decoration-none">
            <i className="bi bi-bounding-circle-fill fs-4 mh-logo-amarillo" aria-hidden="true" />
            <span className="fw-bold mh-logo-amarillo">misterHub</span>
          </Link>
          <nav className="d-none d-lg-flex gap-4 mx-auto">
            {ENLACES_SECCION.map((enlace) => (
              <a key={enlace.href} className="landing-enlace" href={enlace.href}>
                {enlace.texto}
              </a>
            ))}
          </nav>
          <div className="d-flex align-items-center gap-3 ms-auto ms-lg-0">
            <Link to="/app" className="landing-enlace">
              Iniciar Sesión
            </Link>
            <Link to="/app" className="btn mh-btn-amarillo btn-sm">
              <i className="bi bi-bounding-circle-fill me-1" aria-hidden="true" />
              Probar Gratis
            </Link>
          </div>
        </div>
      </header>

      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6">
            <span className="badge landing-badge px-3 py-2 mb-4">
              🚀 Diseñado por y para entrenadores de fútbol
            </span>
            <h1 className="landing-titulo mb-3">
              <span className="landing-amarillo">misterHub</span>
              <br />
              Gestiona tu equipo
              <br />
              <span className="landing-rojo">como un</span> profesional
            </h1>
            <p className="fs-5 text-secondary mb-4">
              Lleva el control de convocatorias, asistencia, tácticas en pizarra
              interactiva y estadísticas de hasta 10 equipos. Potenciado con IA
              Coach.
            </p>
            <div className="d-flex flex-wrap gap-3 mb-4">
              <Link to="/app" className="btn mh-btn-amarillo px-4">
                Comienza Gratis Ahora →
              </Link>
              <Link to="/app" className="landing-boton-demo">
                <i className="bi bi-play-fill me-1" aria-hidden="true" />
                Ver Demo Interactiva
              </Link>
            </div>
            <p className="small text-secondary mb-0">
              <i className="bi bi-bounding-circle me-1" aria-hidden="true" />
              Fútbol 11 • Fútbol 7 • Fútbol Sala
              <span className="mx-2">|</span>
              Sin tarjetas, setup en 1 minuto
            </p>
          </div>
          <div className="col-12 col-lg-6">
            <MockupHero />
          </div>
        </div>
      </section>

      <section id="caracteristicas" className="mh-seccion">
        <div className="container">
          <h2 className="mh-titulo-seccion text-center mb-5">Características</h2>
          <div className="row g-4">
            {CARACTERISTICAS.map((caracteristica) => (
              <div className="col-12 col-md-4" key={caracteristica.titulo} id={caracteristica.id}>
                <div className="card mh-card-feature h-100">
                  <div className="card-body">
                    <i className={`bi ${caracteristica.icono} fs-1`} aria-hidden="true" />
                    <h3 className="h5 mt-3">{caracteristica.titulo}</h3>
                    <p className="mb-0">{caracteristica.texto}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="como-funciona" className="mh-seccion">
        <div className="container">
          <h2 className="mh-titulo-seccion text-center mb-5">Cómo Funciona</h2>
          <div className="row g-4">
            {PASOS.map((paso) => (
              <div className="col-12 col-md-4" key={paso.numero}>
                <div className="text-center">
                  <span className="mock-circulo mx-auto mh-btn-amarillo">{paso.numero}</span>
                  <h3 className="h5 mt-3">{paso.titulo}</h3>
                  <p className="text-secondary">{paso.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ia-coach" className="mh-seccion">
        <div className="container">
          <div className="card mh-card-feature">
            <div className="card-body d-flex flex-wrap align-items-center gap-4 p-4">
              <i className="bi bi-robot display-4" aria-hidden="true" />
              <div className="flex-grow-1">
                <h2 className="h4 mb-2">IA Coach</h2>
                <p className="mb-0">
                  Genera sesiones de entrenamiento personalizadas con inteligencia
                  artificial según tu plantilla y calendario.
                </p>
              </div>
              <Link to="/app/ia-coach" className="btn mh-btn-amarillo">
                Conocer más
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="precios" className="mh-seccion">
        <div className="container text-center" style={{ maxWidth: '30rem' }}>
          <h2 className="mh-titulo-seccion mb-4">Precios</h2>
          <div className="card mh-card-feature">
            <div className="card-body p-4">
              <div className="display-5 fw-bold mh-logo-amarillo">Gratis</div>
              <p className="mt-3 mb-4">
                Todo el panel para tus 10 equipos. Sin tarjetas, sin permanencia.
              </p>
              <Link to="/app" className="btn mh-btn-amarillo px-4">
                Probar Gratis
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-4 text-center small" style={{ color: '#64748b' }}>
        © 2026 misterHub · Hecho para el fútbol base
      </footer>
    </div>
  )
}
