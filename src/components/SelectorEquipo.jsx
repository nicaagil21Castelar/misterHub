import { useEffect, useState } from 'react'
import {
  CATEGORIAS,
  codigoModalidad,
  formatoEnfrentamiento,
} from '../constants/football'
import { useEquipo } from '../context/EquipoContext'

function temporadaActual() {
  const fecha = new Date()
  const ano = fecha.getMonth() >= 6 ? fecha.getFullYear() : fecha.getFullYear() - 1
  return `${ano}/${ano + 1}`
}

export default function SelectorEquipo() {
  const {
    equipos,
    equipoActivo,
    totalEquipos,
    limiteEquipos,
    cargando,
    cambiarEquipoActivo,
    crearEquipo,
    borrarEquipo,
  } = useEquipo()

  const [mostrarNuevo, setMostrarNuevo] = useState(false)
  const [nombre, setNombre] = useState('')
  const [temporada, setTemporada] = useState(temporadaActual())
  const [categoria, setCategoria] = useState(CATEGORIAS[0]?.nombre ?? '')
  const [guardando, setGuardando] = useState(false)
  const [errorNuevo, setErrorNuevo] = useState(null)

  const [equipoPorBorrar, setEquipoPorBorrar] = useState(null)
  const [borrando, setBorrando] = useState(false)
  const [errorBorrado, setErrorBorrado] = useState(null)

  const limiteAlcanzado = totalEquipos >= limiteEquipos
  const huecosLibres = Math.max(0, limiteEquipos - totalEquipos)
  const modalAbierto = mostrarNuevo || equipoPorBorrar !== null

  useEffect(() => {
    document.body.classList.toggle('modal-open', modalAbierto)
    return () => document.body.classList.remove('modal-open')
  }, [modalAbierto])

  function abrirNuevoEquipo() {
    setNombre('')
    setTemporada(temporadaActual())
    setCategoria(CATEGORIAS[0]?.nombre ?? '')
    setErrorNuevo(null)
    setMostrarNuevo(true)
  }

  function cerrarNuevoEquipo() {
    if (guardando) return
    setMostrarNuevo(false)
    setErrorNuevo(null)
  }

  async function enviarNuevoEquipo(evento) {
    evento.preventDefault()
    const categoriaElegida = CATEGORIAS.find((item) => item.nombre === categoria)
    if (!nombre.trim()) {
      setErrorNuevo('El nombre del equipo es obligatorio')
      return
    }
    if (!categoriaElegida) {
      setErrorNuevo('Selecciona una categoría válida')
      return
    }
    setGuardando(true)
    setErrorNuevo(null)
    const resultado = await crearEquipo({
      nombre: nombre.trim(),
      temporada: temporada.trim(),
      categoria: categoriaElegida.nombre,
      modalidad: categoriaElegida.modalidad,
    })
    setGuardando(false)
    if (resultado.ok) {
      setMostrarNuevo(false)
      setErrorNuevo(null)
    } else {
      setErrorNuevo(resultado.error)
    }
  }

  function pedirBorrado() {
    if (!equipoActivo) return
    setEquipoPorBorrar(equipoActivo)
    setErrorBorrado(null)
  }

  function cerrarBorrado() {
    if (borrando) return
    setEquipoPorBorrar(null)
    setErrorBorrado(null)
  }

  async function confirmarBorrado() {
    if (!equipoPorBorrar || borrando) return
    setBorrando(true)
    setErrorBorrado(null)
    const resultado = await borrarEquipo(equipoPorBorrar.id)
    setBorrando(false)
    if (resultado.ok) {
      setEquipoPorBorrar(null)
      setErrorBorrado(null)
    } else {
      setErrorBorrado(resultado.error)
    }
  }

  const subEtiqueta = equipoActivo
    ? `(${equipoActivo.categoria} • ${formatoEnfrentamiento(equipoActivo.modalidad)})`
    : 'Selecciona o crea un equipo'

  return (
    <div className="d-flex flex-wrap align-items-center gap-2">
      {cargando ? (
        <span className="badge text-bg-secondary">Cargando equipos…</span>
      ) : (
        <div className="dropdown">
          <button
            className="btn mh-selector dropdown-toggle"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded={false}
          >
            <i className="bi bi-shield-fill mh-selector-escudo fs-5" aria-hidden="true" />
            <span className="d-flex flex-column lh-sm text-start">
              <span className="fw-semibold text-truncate" style={{ maxWidth: '11rem' }}>
                {equipoActivo?.nombre ?? 'Sin equipo'}
              </span>
              <span className="mh-selector-sub text-truncate" style={{ maxWidth: '11rem' }}>
                {subEtiqueta}
              </span>
            </span>
          </button>

          <ul className="dropdown-menu dropdown-menu-end mh-dropdown shadow">
            <li className="mh-dropdown-titulo">
              Cambiar equipo ({totalEquipos}/{limiteEquipos})
            </li>

            {equipos.length === 0 && (
              <li className="dropdown-item-text small text-secondary">
                Todavía no hay equipos
              </li>
            )}

            {equipos.map((equipo) => {
              const activo = equipo.id === equipoActivo?.id
              return (
                <li key={equipo.id}>
                  <button
                    type="button"
                    className={`dropdown-item mh-item-equipo ${activo ? 'mh-item-activo' : ''}`}
                    onClick={() => cambiarEquipoActivo(equipo.id)}
                  >
                    <i
                      className={`bi ${activo ? 'bi-shield-fill' : 'bi-shield'}`}
                      aria-hidden="true"
                    />
                    <span className="d-flex flex-column gap-1">
                      <span className="fw-semibold">{equipo.nombre}</span>
                      <span className="d-flex gap-1 flex-wrap">
                        <span className="badge mh-badge-suave">{equipo.categoria}</span>
                        <span className="badge mh-badge-suave">
                          {codigoModalidad(equipo.modalidad)} – {formatoEnfrentamiento(equipo.modalidad)}
                        </span>
                      </span>
                    </span>
                    {activo && (
                      <span className="ms-auto d-flex align-items-center gap-1 fw-semibold">
                        <i className="bi bi-check2-circle" aria-hidden="true" />
                        Activo
                      </span>
                    )}
                  </button>
                </li>
              )
            })}

            {huecosLibres > 0 && (
              <li className="dropdown-item disabled mh-item-vacio">
                <i className="bi bi-shield me-2" aria-hidden="true" />
                (Vacío – disponible)
              </li>
            )}

            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <button
                type="button"
                className="dropdown-item mh-item-crear"
                onClick={abrirNuevoEquipo}
                disabled={limiteAlcanzado || cargando}
                title={
                  limiteAlcanzado
                    ? `Límite máximo de ${limiteEquipos} equipos alcanzado`
                    : 'Crear un nuevo equipo'
                }
              >
                + Crear nuevo equipo ({totalEquipos}/{limiteEquipos})
              </button>
            </li>
            {equipoActivo && (
              <li>
                <button
                  type="button"
                  className="dropdown-item text-danger"
                  onClick={pedirBorrado}
                >
                  <i className="bi bi-trash me-2" aria-hidden="true" />
                  Eliminar equipo activo
                </button>
              </li>
            )}
          </ul>
        </div>
      )}

      <span
        className="badge mh-contador"
        title={`Equipos creados: ${totalEquipos} de un máximo de ${limiteEquipos}`}
      >
        {totalEquipos} / {limiteEquipos} equipos
      </span>

      <button
        type="button"
        className="btn mh-btn-amarillo btn-sm"
        onClick={abrirNuevoEquipo}
        disabled={limiteAlcanzado || cargando}
      >
        <i className="bi bi-plus-lg me-1" aria-hidden="true" />
        Nuevo Equipo
      </button>

      <button
        type="button"
        className="btn mh-btn-rojo btn-sm"
        onClick={pedirBorrado}
        disabled={!equipoActivo}
        title="Eliminar equipo activo (con confirmación)"
      >
        <i className="bi bi-trash-fill" aria-hidden="true" />
        <span className="visually-hidden">Eliminar equipo activo</span>
      </button>

      {mostrarNuevo && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="tituloNuevoEquipo"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h2 className="modal-title h5" id="tituloNuevoEquipo">
                    <i
                      className="bi bi-plus-circle me-2 mh-logo-amarillo"
                      aria-hidden="true"
                    />
                    Nuevo equipo
                  </h2>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Cerrar"
                    onClick={cerrarNuevoEquipo}
                  />
                </div>
                <form onSubmit={enviarNuevoEquipo}>
                  <div className="modal-body">
                    {errorNuevo && (
                      <div className="alert alert-danger py-2" role="alert">
                        {errorNuevo}
                      </div>
                    )}
                    <div className="mb-3">
                      <label className="form-label" htmlFor="nombreEquipo">
                        Nombre del equipo
                      </label>
                      <input
                        id="nombreEquipo"
                        className="form-control"
                        type="text"
                        value={nombre}
                        onChange={(evento) => setNombre(evento.target.value)}
                        placeholder="Ej.: Cadete A - F7"
                        maxLength={40}
                        autoFocus
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label" htmlFor="temporadaEquipo">
                        Temporada
                      </label>
                      <input
                        id="temporadaEquipo"
                        className="form-control"
                        type="text"
                        value={temporada}
                        onChange={(evento) => setTemporada(evento.target.value)}
                        placeholder="2026/27"
                        maxLength={9}
                        required
                      />
                    </div>
                    <div className="mb-1">
                      <label className="form-label" htmlFor="categoriaEquipo">
                        Categoría
                      </label>
                      <select
                        id="categoriaEquipo"
                        className="form-select"
                        value={categoria}
                        onChange={(evento) => setCategoria(evento.target.value)}
                      >
                        {CATEGORIAS.map((item) => (
                          <option key={item.nombre} value={item.nombre}>
                            {item.nombre} · {item.modalidad}
                          </option>
                        ))}
                      </select>
                      <div className="form-text">
                        La modalidad se asigna automáticamente según la categoría.
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={cerrarNuevoEquipo}
                      disabled={guardando}
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="btn mh-btn-amarillo"
                      disabled={guardando}
                    >
                      {guardando ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          />
                          Guardando…
                        </>
                      ) : (
                        'Crear equipo'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={cerrarNuevoEquipo} />
        </>
      )}

      {equipoPorBorrar && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="tituloBorradoEquipo"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h2 className="modal-title h5" id="tituloBorradoEquipo">
                    <i
                      className="bi bi-exclamation-triangle-fill me-2 text-danger"
                      aria-hidden="true"
                    />
                    Eliminar equipo
                  </h2>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Cerrar"
                    onClick={cerrarBorrado}
                    disabled={borrando}
                  />
                </div>
                <div className="modal-body">
                  {errorBorrado && (
                    <div className="alert alert-danger py-2" role="alert">
                      {errorBorrado}
                    </div>
                  )}
                  <p>
                    ¿Seguro que quieres eliminar <strong>«{equipoPorBorrar.nombre}»</strong>?
                    Se borrarán sus datos permanentemente.
                  </p>
                  <p className="text-secondary small mb-0">
                    También se perderán su plantilla, sus entrenamientos y sus
                    partidos. Esta acción no se puede deshacer.
                  </p>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={cerrarBorrado}
                    disabled={borrando}
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    className="btn mh-btn-rojo"
                    onClick={confirmarBorrado}
                    disabled={borrando}
                  >
                    {borrando ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        />
                        Eliminando…
                      </>
                    ) : (
                      'Sí, eliminar'
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={cerrarBorrado} />
        </>
      )}
    </div>
  )
}
