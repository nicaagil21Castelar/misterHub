import { useEquipo } from '../context/EquipoContext'

function DatoEquipo({ icono, etiqueta, valor }) {
  return (
    <div className="col-6 col-md-3">
      <div className="card h-100">
        <div className="card-body text-center py-3">
          <i className={`bi ${icono} fs-4 text-warning`} aria-hidden="true" />
          <div className="small text-secondary mt-1">{etiqueta}</div>
          <div className="fw-semibold text-truncate" title={valor}>
            {valor}
          </div>
        </div>
      </div>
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
            <i
              className="bi bi-exclamation-triangle-fill me-2"
              aria-hidden="true"
            />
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
            <div className="card text-center">
              <div className="card-body py-5">
                <i
                  className="bi bi-people display-4 text-warning"
                  aria-hidden="true"
                />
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

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9">
          <div className="card border-warning shadow">
            <div className="card-header d-flex align-items-center gap-2">
              <i
                className="bi bi-flag-fill fs-4 text-warning"
                aria-hidden="true"
              />
              <h1 className="h4 mb-0">Bienvenido/a al {equipoActivo.nombre}</h1>
            </div>
            <div className="card-body">
              <p className="text-secondary">
                Este es el panel principal de tu equipo. Desde la barra superior
                accederás a la plantilla, la pizarra táctica, los entrenamientos
                y las estadísticas.
              </p>
              <div className="row g-3">
                <DatoEquipo
                  icono="bi-calendar3"
                  etiqueta="Temporada"
                  valor={equipoActivo.temporada ?? '—'}
                />
                <DatoEquipo
                  icono="bi-trophy"
                  etiqueta="Categoría"
                  valor={equipoActivo.categoria ?? '—'}
                />
                <DatoEquipo
                  icono="bi-bounding-circle"
                  etiqueta="Modalidad"
                  valor={equipoActivo.modalidad ?? '—'}
                />
                <DatoEquipo
                  icono="bi-person-badge"
                  etiqueta="División"
                  valor={equipoActivo.division ?? '—'}
                />
              </div>
            </div>
            <div className="card-footer text-secondary small">
              Equipo activo · {equipoActivo.nombre} · {equipoActivo.categoria}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}