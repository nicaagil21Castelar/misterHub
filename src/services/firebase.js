import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const configuracion = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const variablesFaltantes = Object.keys(configuracion).filter(
  (clave) => !configuracion[clave],
)

let errorInicializacion = null
let db = null

if (variablesFaltantes.length > 0) {
  errorInicializacion = `Faltan las variables de entorno de Firebase: ${variablesFaltantes.join(', ')}. Revisa el archivo .env.`
} else {
  try {
    const app = initializeApp(configuracion)
    db = getFirestore(app)
  } catch (error) {
    errorInicializacion = `No se pudo inicializar Firebase: ${error?.message ?? error}`
  }
}

export const firebaseConfigurado = db !== null
export const errorFirebase = errorInicializacion

export function obtenerDb() {
  if (!db) {
    throw new Error(
      errorInicializacion ?? 'Firestore no está disponible en este entorno',
    )
  }
  return db
}

export { db }
export default db