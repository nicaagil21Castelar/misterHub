import { Shield, TriangleAlert } from 'lucide-react'
import { EquipoProvider, useEquipo } from './context/EquipoContext'

function ContenidoAplicacion() {
  const { equipos, equipoActivo, totalEquipos, limiteEquipos, cargando, error } =
    useEquipo()

  if (cargando) {
    return (
      <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 gap-3">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando equipos…</span>
        </div>
        <p className="text-secondary mb-0">Cargando equipos…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5" style={{ maxWidth: '640px' }}>
        <div
          className="alert alert-danger d-flex align-items-start gap-2"
          role="alert"
        >
          <TriangleAlert size={20} className="flex-shrink-0 mt-1" />
          <div>
            <h2 className="alert-heading h5 mb-1">
              No se pudieron cargar los equipos
            </h2>
            <p className="mb-0">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-4" style={{ maxWidth: '720px' }}>
      <header className="d-flex align-items-center gap-2 mb-4">
        <Shield size={28} className="text-primary" />
        <h1 className="h3 mb-0">misterHub</h1>
      </header>
      <div className="card mb-3">
        <div className="card-body">
          <h2 className="h6 card-title">Equipos</h2>
          <p className="mb-2">
            {totalEquipos} de {limiteEquipos} equipos creados
          </p>
          {equipos.length === 0 ? (
            <p className="text-secondary mb-0">
              Todavía no hay equipos. Crea el primero para empezar.
            </p>
          ) : (
            <ul className="list-group list-group-flush">
              {equipos.map((equipo) => (
                <li
                  key={equipo.id}
                  className={`list-group-item d-flex justify-content-between align-items-center ${
                    equipo.id === equipoActivo?.id ? 'active' : ''
                  }`}
                >
                  <span>{equipo.nombre}</span>
                  <small>
                    {equipo.categoria} · {equipo.modalidad}
                  </small>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {equipoActivo && (
        <p className="text-secondary small mb-0">
          Equipo activo: <strong>{equipoActivo.nombre}</strong>
        </p>
      )}
    </div>
  )
}

function App() {
  return (
    <EquipoProvider>
      <ContenidoAplicacion />
    </EquipoProvider>
  )
}

export default App