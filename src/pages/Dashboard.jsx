import { Link } from 'react-router-dom'
import {
  JUGADORES_EN_CAMPO,
  formatoEnfrentamiento,
} from '../constants/football'
import { useEquipo } from '../context/EquipoContext'

const POS_ICO = {
  11: [
    [50, 9], [22, 26], [40, 22], [60, 22], [78, 26],
    [30, 50], [50, 44], [70, 50], [24, 76], [50, 70], [76, 76],
  ],
  7: [
    [50, 9], [26, 30], [74, 30], [36, 55], [64, 55], [40, 80], [60, 80],
  ],
  5: [
    [50, 9], [26, 35], [74, 35], [36, 70], [64, 70],
  ],
}

function CampoRapido({ modalidad }) {
  const posiciones = POS_ICO[JUGADORES_EN_CAMPO[modalidad]] ?? POS_ICO[7]
  return (
    <div className="campo-mini" aria-hidden="true">
      {posiciones.map(([x, y], indice) => (
        <span
          key={`${x}-${y}`}
          className={`ficha-jugador ${indice % 2 === 0 ? 'ficha-amarilla' : 'ficha-roja'}`}
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          {indice + 1}
        </span>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { equipoActivo, cargando, error, recargarEquipos } = useEquipo()

  if (cargando) {
    return (
      <div className="container py-5 d-flex flex-column align-items-center gap-3">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Cargando equipos…</span>
        </div>
        <p className="text-secondary mb-0">Cargando equipos…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5" style={{ maxWidth: '640px' }}>
        <div className="alert alert-danger" role="alert">
          <h2 className="alert-heading h5">
            <i className="bi bi-exclamation-triangle-fill me-2" aria-hidden="true" />
            No se pudieron cargar los equipos
          </h2>
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={recargarEquipos}
          >
            <i className="bi bi-arrow-clockwise me-1" aria-hidden="true" />
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  if (!equipoActivo) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-9 col-lg-6">
            <div className="card mh-card text-center">
              <div className="card-body py-5">
                <i className="bi bi-people display-4 mh-logo-amarillo" aria-hidden="true" />
                <h1 className="h4 mt-3">Todavía no hay equipos</h1>
                <p className="text-secondary mb-0">
                  Usa el botón «Nuevo Equipo» de la barra superior para crear el
                  primero y empezar a gestionar tu plantilla.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const jugadoresInscritos = equipoActivo.plantilla?.length ?? 0

  return (
    <div className="container py-4">
      <div className="row g-3">
        <div className="col-12 col-lg-4 d-flex flex-column gap-3">
          <section className="card mh-card">
            <div className="card-body">
              <h2 className="mh-titulo-card">Ficha del equipo activo</h2>
              <div className="d-flex gap-3 align-items-start">
                <span className="mh-escudo">
                  <i className="bi bi-shield-fill" aria-hidden="true" />
                </span>
                <div className="flex-grow-1">
                  <div className="mh-fila-dato">
                    <span className="text-secondary">Nombre</span>
                    <span className="fw-semibold text-end">{equipoActivo.nombre}</span>
                  </div>
                  <div className="mh-fila-dato">
                    <span className="text-secondary">Categoría</span>
                    <span className="fw-semibold">{equipoActivo.categoria ?? '—'}</span>
                  </div>
                  <div className="mh-fila-dato">
                    <span className="text-secondary">Modalidad</span>
                    <span className="fw-semibold">
                      {equipoActivo.modalidad ?? '—'} ({formatoEnfrentamiento(equipoActivo.modalidad)})
                    </span>
                  </div>
                </div>
              </div>
              <span className="badge mh-temporada mt-3">
                Temp {equipoActivo.temporada ?? '—'}
              </span>
            </div>
          </section>

          <section className="card mh-card">
            <div className="card-body">
              <h2 className="mh-titulo-card">Resumen plantilla</h2>
              <p className="fw-semibold mb-2">
                {jugadoresInscritos} jugador{jugadoresInscritos === 1 ? '' : 'es'} inscrito
                {jugadoresInscritos === 1 ? '' : 's'}
              </p>
              {jugadoresInscritos === 0 ? (
                <p className="text-secondary small">
                  Añade tu primera plantilla desde el módulo Plantilla.
                </p>
              ) : (
                <div className="d-flex gap-1 flex-wrap mb-2">
                  <span className="badge mh-chip-pos">#1 POR</span>
                  <span className="badge mh-chip-pos">#4 DEF</span>
                  <span className="badge mh-chip-pos">#8 MED</span>
                  <span className="badge mh-chip-pos">#9 DEL</span>
                  <span className="badge mh-chip-pos">…</span>
                </div>
              )}
              <Link to="/app/plantilla" className="btn btn-outline-dark btn-sm mt-2">
                Ir a Plantilla →
              </Link>
            </div>
          </section>
        </div>

        <div className="col-12 col-lg-4">
          <section className="card mh-card h-100">
            <div className="card-body d-flex flex-column">
              <h2 className="mh-titulo-card">Pizarra táctica rápida</h2>
              <CampoRapido modalidad={equipoActivo.modalidad} />
              <Link to="/app/pizarra-tactica" className="btn btn-outline-dark btn-sm mt-3">
                Ir a Pizarra completa →
              </Link>
            </div>
          </section>
        </div>

        <div className="col-12 col-lg-4 d-flex flex-column gap-3">
          <section className="card mh-card">
            <div className="card-body">
              <h2 className="mh-titulo-card">Próximo encuentro</h2>
              <div className="text-center mb-3">
                <span className="mh-vs">VS</span>
              </div>
              <p className="text-secondary small mb-1">
                <strong className="text-dark">Rival:</strong> sin programar
              </p>
              <p className="text-secondary small mb-1">
                <strong className="text-dark">Fecha:</strong> —
              </p>
              <p className="text-secondary small mb-0">
                <strong className="text-dark">Convocatoria:</strong> —
              </p>
              <p className="text-secondary small mt-3 mb-0">
                Crea el acta desde el módulo de Estadísticas cuando esté listo.
              </p>
            </div>
          </section>

          <section className="card mh-card">
            <div className="card-body">
              <h2 className="mh-titulo-card">Últimos entrenamientos</h2>
              <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                <li className="text-secondary small d-flex gap-2">
                  <i className="bi bi-square" aria-hidden="true" /> Sin entrenamientos
                  registrados todavía
                </li>
                <li className="text-secondary small d-flex gap-2">
                  <i className="bi bi-square" aria-hidden="true" /> Planifica la sesión
                  semanal desde Entrenamientos
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
