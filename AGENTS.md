# misterHub — Reglas Globales del Proyecto

## 1. Ahorro de Tokens y Ejecución Directa
- **Edición quirúrgica:** Nunca reescribas un archivo completo si solo cambias una función o un bloque; aplica ediciones parciales.
- **Cero relleno:** Responde con los cambios hechos en máximo 3 líneas.
- **No leas lo innecesario:** Nunca leas `node_modules/`, `.git/`, `package-lock.json` ni `dist/`.
- **Dependencias estrictas:** Usa React, **Bootstrap 5** (`bootstrap`), **Firebase** (`firebase`), `react-router-dom` y `lucide-react`. Prohibido instalar otras librerías sin permiso.

## 2. Seguridad y Control
- **Secretos protegidos:** Jamás leas `.env` ni escribas credenciales de Firebase o API keys a fuego en el código. Usa siempre `import.meta.env.VITE_*`.
- **Comandos restringidos:** Prohibido ejecutar `rm -rf`, `git push --force`, `git reset --hard` o tocar `.git/` y `.gitignore`.
- **Validación de entrada:** Maneja siempre estados de carga (`loading`) y estados vacíos (`?.`, `?? []`) para evitar pantallas en blanco.

## 3. Especificaciones Funcionales de misterHub
- **Idioma:** 100 % español (variables, funciones, componentes, rutas y textos de interfaz).
- **Estilo de código:** Directo, modular, con bucles/métodos claros y sin comentarios obvios.
- **Diseño:** Maquetación responsiva obligatoria con clases y componentes de **Bootstrap 5** (complementado con ajustes mínimos en `src/index.css`).
- **Persistencia:** Base de datos remota en **Firebase Firestore** (`src/services/firebase.js`).
- **Multi-equipo:** Soporte estricto para un máximo de **10 equipos** simultáneos.
- **Categorías y modalidades:** Prebenjamín, Benjamín, Alevín, Infantil, Cadete, Juvenil y Senior; modalidades Fútbol 7, Fútbol 11 y Futsal; divisiones Masculino y Femenino.
- **Módulos obligatorios:**
  1. Selector de equipo activo (hasta 10) + Dashboard.
  2. Gestión de plantilla con foto/avatar, dorsal, posición y estado.
  3. Planificador de entrenamientos (manual y asistido por IA mediante API externa).
  4. Pizarra de alineaciones con caras sobre campo proporcional (F11, F7, Futsal) y gestión de suplentes.
  5. Estadísticas de partido y acumulados de temporada.

## 4. Agentes del proyecto
- **@datos:** Gestiona Firebase Firestore, el `EquipoContext`, el límite de 10 equipos y los cálculos de estadísticas.
- **@interfaz:** Construye páginas, la pizarra de alineaciones con caras y los componentes UI con Bootstrap 5.
- **@ia-mister:** Implementa la generación de entrenamientos con APIs de IA (NVIDIA/DeepSeek) y sesiones manuales.
- **@auditor:** Audita errores de compilación, seguridad de claves, imports y reglas antes de hacer commit.

## 5. Registro obligatorio de prompts
- **Antes de cada commit**, el agente que ejecute la tarea debe guardar en `prompts/` un archivo `.md` numerado secuencialmente (`02-...`, `03-...`, etc., tras el `01-setup-inicial.md` existente) con:
  1. El prompt exacto que se ha ejecutado.
  2. Un resumen de los cambios realizados (archivos creados/modificados y su motivo).
- Ningún commit debe incluir cambios sin su archivo de prompt correspondiente en `prompts/`.