export const MODALIDAD_FUTBOL_11 = 'Fútbol 11'
export const MODALIDAD_FUTBOL_7 = 'Fútbol 7'
export const MODALIDAD_FUTSAL = 'Futsal'

export const MODALIDADES = [
  MODALIDAD_FUTBOL_11,
  MODALIDAD_FUTBOL_7,
  MODALIDAD_FUTSAL,
]

export const DIVISIONES = ['Masculino', 'Femenino']

export const JUGADORES_EN_CAMPO = {
  [MODALIDAD_FUTBOL_11]: 11,
  [MODALIDAD_FUTBOL_7]: 7,
  [MODALIDAD_FUTSAL]: 5,
}

export const POSICIONES_POR_MODALIDAD = {
  [MODALIDAD_FUTBOL_11]: [
    { valor: 'POR', etiqueta: 'Portero' },
    { valor: 'DEF', etiqueta: 'Defensa' },
    { valor: 'MED', etiqueta: 'Centrocampista' },
    { valor: 'DEL', etiqueta: 'Delantero' },
  ],
  [MODALIDAD_FUTBOL_7]: [
    { valor: 'POR', etiqueta: 'Portero' },
    { valor: 'DEF', etiqueta: 'Defensa' },
    { valor: 'MED', etiqueta: 'Centrocampista' },
    { valor: 'DEL', etiqueta: 'Delantero' },
  ],
  [MODALIDAD_FUTSAL]: [
    { valor: 'POR', etiqueta: 'Portero' },
    { valor: 'CIE', etiqueta: 'Cierre' },
    { valor: 'ALA', etiqueta: 'Ala' },
    { valor: 'PIV', etiqueta: 'Pívot' },
  ],
}

export const CATEGORIAS = [
  { nombre: 'Juvenil', modalidad: MODALIDAD_FUTBOL_11 },
  { nombre: 'Cadete', modalidad: MODALIDAD_FUTBOL_11 },
  { nombre: 'Infantil', modalidad: MODALIDAD_FUTBOL_11 },
  { nombre: 'Alevín F11', modalidad: MODALIDAD_FUTBOL_11 },
  { nombre: 'Senior', modalidad: MODALIDAD_FUTBOL_11 },
  { nombre: 'Alevín F7', modalidad: MODALIDAD_FUTBOL_7 },
  { nombre: 'Benjamín', modalidad: MODALIDAD_FUTBOL_7 },
  { nombre: 'Prebenjamín F7', modalidad: MODALIDAD_FUTBOL_7 },
  { nombre: 'Prebenjamín Futsal', modalidad: MODALIDAD_FUTSAL },
  { nombre: 'Benjamín Futsal', modalidad: MODALIDAD_FUTSAL },
  { nombre: 'Alevín Futsal', modalidad: MODALIDAD_FUTSAL },
  { nombre: 'Infantil Futsal', modalidad: MODALIDAD_FUTSAL },
]

export function obtenerCategoria(nombreCategoria) {
  return (
    CATEGORIAS.find((categoria) => categoria.nombre === nombreCategoria) ?? null
  )
}

export function categoriasPorModalidad(modalidad) {
  return CATEGORIAS.filter((categoria) => categoria.modalidad === modalidad)
}

export function esCategoriaValida(nombreCategoria, modalidad) {
  const categoria = obtenerCategoria(nombreCategoria)
  return categoria !== null && categoria.modalidad === modalidad
}

export function obtenerJugadoresEnCampo(modalidad) {
  return JUGADORES_EN_CAMPO[modalidad] ?? 0
}

export function codigoModalidad(modalidad) {
  if (modalidad === MODALIDAD_FUTBOL_11) return 'F11'
  if (modalidad === MODALIDAD_FUTBOL_7) return 'F7'
  if (modalidad === MODALIDAD_FUTSAL) return 'Sala'
  return '—'
}

export function formatoEnfrentamiento(modalidad) {
  const jugadores = obtenerJugadoresEnCampo(modalidad)
  return jugadores ? `${jugadores}v${jugadores}` : '—'
}

export function obtenerPosiciones(modalidad) {
  return POSICIONES_POR_MODALIDAD[modalidad] ?? []
}