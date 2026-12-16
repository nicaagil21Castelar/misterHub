import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  LIMITE_EQUIPOS,
  crearEquipo as crearEquipoFirestore,
  eliminarEquipo as eliminarEquipoFirestore,
  listarEquipos,
  seedEquipoInicial,
} from '../services/equiposService'
import { errorFirebase, firebaseConfigurado } from '../services/firebase'

const EquipoContext = createContext(null)

const CLAVE_EQUIPO_ACTIVO = 'misterhub:equipoActivoId'

function traducirError(error) {
  const codigo = String(error?.code ?? '')
  if (codigo.includes('permission-denied')) {
    return 'Sin permisos para acceder a Firestore. Revisa las reglas de seguridad de la base de datos.'
  }
  if (codigo.includes('unavailable')) {
    return 'No se pudo conectar con Firestore. Comprueba tu conexión e inténtalo de nuevo.'
  }
  return error?.message ?? 'Ha ocurrido un error desconocido al gestionar los equipos'
}

export function EquipoProvider({ children }) {
  const [equipos, setEquipos] = useState([])
  const [equipoActivoId, setEquipoActivoId] = useState(() => {
    try {
      return localStorage.getItem(CLAVE_EQUIPO_ACTIVO)
    } catch {
      return null
    }
  })
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const cargarEquipos = useCallback(async () => {
    if (!firebaseConfigurado) {
      setError(errorFirebase ?? 'Firebase no está configurado en este entorno')
      setCargando(false)
      return
    }
    setCargando(true)
    setError(null)
    try {
      const equiposExistentes = await listarEquipos()
      if (equiposExistentes.length === 0) {
        const equipoSemilla = await seedEquipoInicial()
        setEquipos(equipoSemilla ? [equipoSemilla] : [])
      } else {
        setEquipos(equiposExistentes)
      }
    } catch (errorCarga) {
      setError(traducirError(errorCarga))
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargarEquipos()
  }, [cargarEquipos])

  const equipoActivo = useMemo(() => {
    if (equipos.length === 0) return null
    return equipos.find((equipo) => equipo.id === equipoActivoId) ?? equipos[0]
  }, [equipos, equipoActivoId])

  useEffect(() => {
    try {
      if (equipoActivo) {
        localStorage.setItem(CLAVE_EQUIPO_ACTIVO, equipoActivo.id)
      } else {
        localStorage.removeItem(CLAVE_EQUIPO_ACTIVO)
      }
    } catch {
      // localStorage no disponible en este entorno
    }
  }, [equipoActivo])

  const cambiarEquipoActivo = useCallback((id) => {
    setEquipoActivoId(id)
  }, [])

  const crearEquipo = useCallback(
    async (datos) => {
      if (equipos.length >= LIMITE_EQUIPOS) {
        return { ok: false, error: 'Límite máximo de 10 equipos alcanzado' }
      }
      try {
        const nuevoEquipo = await crearEquipoFirestore(datos)
        setEquipos((previos) => [...previos, nuevoEquipo])
        setEquipoActivoId(nuevoEquipo.id)
        return { ok: true, equipo: nuevoEquipo }
      } catch (errorCreacion) {
        return { ok: false, error: traducirError(errorCreacion) }
      }
    },
    [equipos.length],
  )

  const borrarEquipo = useCallback(async (id) => {
    try {
      await eliminarEquipoFirestore(id)
      setEquipos((previos) => previos.filter((equipo) => equipo.id !== id))
      setEquipoActivoId((idActual) => (idActual === id ? null : idActual))
      return { ok: true }
    } catch (errorBorrado) {
      return { ok: false, error: traducirError(errorBorrado) }
    }
  }, [])

  const valor = useMemo(
    () => ({
      equipos,
      equipoActivo,
      totalEquipos: equipos.length,
      limiteEquipos: LIMITE_EQUIPOS,
      cargando,
      error,
      firebaseConfigurado,
      cambiarEquipoActivo,
      crearEquipo,
      borrarEquipo,
      recargarEquipos: cargarEquipos,
    }),
    [
      equipos,
      equipoActivo,
      cargando,
      error,
      cambiarEquipoActivo,
      crearEquipo,
      borrarEquipo,
      cargarEquipos,
    ],
  )

  return (
    <EquipoContext.Provider value={valor}>{children}</EquipoContext.Provider>
  )
}

export function useEquipo() {
  const contexto = useContext(EquipoContext)
  if (!contexto) {
    throw new Error('useEquipo debe utilizarse dentro de <EquipoProvider>')
  }
  return contexto
}