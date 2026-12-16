import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from 'firebase/firestore'
import { obtenerDb } from './firebase'
import {
  DIVISIONES,
  MODALIDAD_FUTBOL_11,
  esCategoriaValida,
} from '../constants/football'

export const COLECCION_EQUIPOS = 'equipos'
export const LIMITE_EQUIPOS = 10

function temporadaPorDefecto() {
  const fecha = new Date()
  const ano = fecha.getMonth() >= 6 ? fecha.getFullYear() : fecha.getFullYear() - 1
  return `${ano}/${ano + 1}`
}

function normalizarEquipo({
  nombre,
  temporada,
  categoria,
  modalidad,
  division,
  escudo,
}) {
  const nombreFinal = String(nombre ?? '').trim()
  if (!nombreFinal) {
    throw new Error('El nombre del equipo es obligatorio')
  }
  if (!esCategoriaValida(categoria, modalidad)) {
    throw new Error(
      `La categoría "${categoria ?? ''}" no es válida para la modalidad "${modalidad ?? ''}"`,
    )
  }
  return {
    nombre: nombreFinal,
    temporada: String(temporada ?? '').trim() || temporadaPorDefecto(),
    categoria,
    modalidad,
    division: DIVISIONES.includes(division) ? division : DIVISIONES[0],
    escudo: escudo ?? null,
    jugadores: [],
    entrenamientos: [],
    partidos: [],
    fechaCreacion: new Date().toISOString(),
  }
}

export async function listarEquipos() {
  const db = obtenerDb()
  const instantanea = await getDocs(collection(db, COLECCION_EQUIPOS))
  return instantanea.docs.map((documento) => ({
    id: documento.id,
    ...documento.data(),
  }))
}

export async function crearEquipo(datos) {
  const db = obtenerDb()
  const equipo = normalizarEquipo(datos)
  const instantanea = await getDocs(collection(db, COLECCION_EQUIPOS))
  if (instantanea.size >= LIMITE_EQUIPOS) {
    throw new Error('Límite máximo de 10 equipos alcanzado')
  }
  const referencia = await addDoc(collection(db, COLECCION_EQUIPOS), equipo)
  return { id: referencia.id, ...equipo }
}

export async function actualizarEquipo(id, cambios) {
  const db = obtenerDb()
  await updateDoc(doc(db, COLECCION_EQUIPOS, id), cambios)
}

export async function eliminarEquipo(id) {
  const db = obtenerDb()
  await deleteDoc(doc(db, COLECCION_EQUIPOS, id))
}

export async function seedEquipoInicial() {
  const db = obtenerDb()
  const instantanea = await getDocs(collection(db, COLECCION_EQUIPOS))
  if (!instantanea.empty) return null
  return crearEquipo({
    nombre: 'Juvenil A - F11',
    categoria: 'Juvenil',
    modalidad: MODALIDAD_FUTBOL_11,
    division: 'Masculino',
  })
}