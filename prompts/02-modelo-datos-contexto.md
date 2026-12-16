# 02 — Modelo de datos, categorías y contexto multi-equipo (Issue #2)

## Prompt exacto ejecutado

> @datos Implementa el Issue #2: 'Modelo de datos, categorías y contexto multi-equipo (máx. 10)' en la rama dev:
>
> 1. Configuración de Firebase (`src/services/firebase.js`):
> - Inicializa Firebase usando las variables de entorno `VITE_FIREBASE_*` y exporta la instancia `db` de Cloud Firestore.
>
> 2. Constantes y Modelo de Datos (`src/constants/football.js`):
> - Define las categorías oficiales con su modalidad y jugadores por equipo en campo:
>   - Fútbol 11 (11 jugadores): Juvenil, Cadete, Infantil, Alevín F11, Senior.
>   - Fútbol 7 (7 jugadores): Alevín F7, Benjamín, Prebenjamín F7.
>   - Fútbol Sala / Futsal (5 jugadores): Prebenjamín Futsal, Benjamín Futsal, Alevín Futsal, Infantil Futsal.
> - Exporta también las posiciones tácticas base por modalidad (`POR`, `DEF`, `MED`, `DEL` en F11/F7 y `POR`, `CIE`, `ALA`, `PIV` en Futsal).
>
> 3. Servicios CRUD en Firestore (`src/services/equiposService.js`):
> - Implementa funciones para listar, crear, actualizar y eliminar equipos en la colección `equipos` de Firestore.
> - Aplica la validación estricta de máximo 10 equipos totales (lanzando un error claro si ya existen 10 equipos al intentar crear uno nuevo).
> - Si la colección está vacía al arrancar por primera vez, incluye una función `seedEquipoInicial()` que cree un equipo de ejemplo (por ejemplo 'Juvenil A - F11') para poder probar la app al instante.
>
> 4. Contexto Multi-equipo (`src/context/EquipoContext.jsx`):
> - Crea `EquipoProvider` y el hook `useEquipo()` que mantengan la lista de equipos, el `equipoActivo` (guardando su ID en `localStorage` para persistir al recargar), el contador `totalEquipos` (X/10) y métodos para cambiar de equipo, crear y borrar equipos con feedback de carga/error.
> - Envuelve `App.jsx` con `EquipoProvider`.
>
> 5. Documentación de Prompts y Cierre:
> - Guarda este prompt exacto y el resumen de archivos creados en `prompts/02-modelo-datos-contexto.md`.
> - Verifica que `npm run build` compila sin errores.
> - Haz commit en la rama `dev` con el mensaje `feat(datos): modelo de datos, firestore y contexto multi-equipo (#2)` y súbelo con `git push origin dev`.

## Archivos creados / modificados

| Archivo | Estado | Motivo |
| --- | --- | --- |
| `src/services/firebase.js` | Creado | Inicializa Firebase con `import.meta.env.VITE_FIREBASE_*` y exporta `db` de Firestore. Si faltan variables o falla la inicialización, expone `errorFirebase` y `firebaseConfigurado` sin romper la app (sin pantalla en blanco). |
| `src/constants/football.js` | Creado | Categorías oficiales (Juvenil→Infantil Futsal), modalidades (Fútbol 11/7 y Futsal), jugadores en campo (11/7/5), divisiones (Masculino/Femenino) y posiciones tácticas por modalidad (`POR/DEF/MED/DEL` y `POR/CIE/ALA/PIV`), con validadores reutilizables. |
| `src/services/equiposService.js` | Creado | CRUD sobre la colección `equipos` (listar, crear, actualizar, eliminar), validación de categoría/modalidad, límite estricto de 10 equipos y `seedEquipoInicial()` que crea 'Juvenil A - F11' si la colección está vacía. |
| `src/context/EquipoContext.jsx` | Creado | `EquipoProvider` + hook `useEquipo()`: lista de equipos, `equipoActivo` persistido en `localStorage`, contador `totalEquipos` (X/10), bloqueo de creación al llegar a 10 equipos (`{ ok: false, error: "Límite máximo de 10 equipos alcanzado" }`), creación/borrado con feedback y traducción de errores de Firestore a español. |
| `src/App.jsx` | Modificado | Se sustituye el contenido de arranque de Vite por la app envuelta en `EquipoProvider`, con estado mínimo de carga (spinner) y de error (alerta con el mensaje del contexto) y un listado básico de equipos para verificar el contexto. |
| `src/main.jsx` | Modificado | Se añade el import de `bootstrap/dist/css/bootstrap.min.css` para que los componentes Bootstrap rendericen correctamente. |
| `prompts/02-modelo-datos-contexto.md` | Creado | Registro obligatorio de este prompt y de los cambios realizados. |

## Resumen de cambios

- Configuración de Firebase tolerante a fallos: sin `.env` configurado la app muestra un error claro en español en lugar de una pantalla en blanco.
- Modelo de `Equipo` en Firestore: `{ nombre, categoria, modalidad, division, escudo, jugadores: [], entrenamientos: [], partidos: [], fechaCreacion }` dentro de la colección `equipos`.
- El contexto aplica el límite de 10 equipos en dos niveles (contexto y servicio) y siembra un equipo de ejemplo la primera vez que se arranca con la colección vacía.
- `npm run build` verificado sin errores antes del commit.