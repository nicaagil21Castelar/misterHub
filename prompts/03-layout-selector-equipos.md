# Prompt 03 — Layout principal con Bootstrap 5 y selector de equipos

## Prompt ejecutado

```
@interfaz activar para implementar el Issue #3 ('Layout principal con Bootstrap 5 y selector de equipo activo') en la rama `dev`:
   - Configura Bootstrap 5 y Bootstrap Icons en `src/main.jsx` con diseño deportivo limpio y responsive.
   - Crea `Navbar.jsx` y `Layout.jsx` con navegación a: Dashboard, Plantilla, Pizarra Táctica, Entrenamientos y Estadísticas.
   - Incluye el selector de equipo activo conectado a `useEquipo()`, contador `totalEquipos / 10`, botón '+ Nuevo Equipo' (deshabilitado si ya hay 10) con modal para crear equipo (nombre, temporada y categoría de `src/constants/football.js`) y opción para eliminar equipo con confirmación.
   - Conecta `App.jsx` mostrando una tarjeta de bienvenida con los datos del `equipoActivo` en la vista activa.
   - Guarda el prompt y resumen de archivos en `prompts/03-layout-selector-equipos.md`, comprueba `npm run build` y haz commit y push en `dev` con el mensaje `feat(interfaz): layout principal con bootstrap 5 y selector de equipo activo (#3)`.
```

## Archivos creados

- `src/components/Layout.jsx`: estructura general (Navbar + `<Outlet />` de react-router + pie de página), ocupa toda la altura disponible.
- `src/components/Navbar.jsx`: navbar oscura fija arriba (`navbar-expand-lg`, colapso en móvil) con marca misterHub y los 5 enlaces con Bootstrap Icons: Dashboard, Plantilla, Pizarra Táctica, Entrenamientos y Estadísticas.
- `src/components/SelectorEquipo.jsx`: selector de equipo activo conectado a `useEquipo()` (dropdown con la lista de equipos y el activo marcado), contador `totalEquipos / limiteEquipos` (10), botón «+ Nuevo Equipo» deshabilitado al alcanzar el límite, modal Bootstrap 5 para crear equipo (nombre, temporada con valor por defecto y categoría de `src/constants/football.js`, la modalidad se deriva de la categoría) y opción «Eliminar equipo activo» con modal de confirmación previo. Los errores de Firestore se muestran en español dentro de cada modal.
- `src/components/ui/ModuloEnConstruccion.jsx`: tarjeta reutilizable «módulo en construcción» para las secciones aún sin implementar.
- `src/pages/Dashboard.jsx`: tarjeta de bienvenida con los datos del `equipoActivo` (nombre, temporada, categoría, modalidad y división) y gestión de los estados de carga, error (con botón reintentar) y vacío del contexto.
- `src/pages/Plantilla.jsx`, `src/pages/PizarraTactica.jsx`, `src/pages/Entrenamientos.jsx`, `src/pages/Estadisticas.jsx`: páginas placeholder mínimas.

## Archivos modificados

- `src/main.jsx`: añade los imports de `bootstrap-icons/font/bootstrap-icons.css` y `bootstrap/dist/js/bootstrap.bundle.min.js` (ya estaba el CSS de Bootstrap 5).
- `src/App.jsx`: sustituye la vista provisional por `BrowserRouter` + `EquipoProvider` + rutas anidadas bajo `Layout` (índice = Dashboard, más las 4 secciones y redirección de ruta desconocida a `/`).
- `src/index.css`: tema oscuro deportivo con variables CSS (fondo `#0a0f2c`, acento `#fbff00`, verde campo `#15803d`), `color-scheme: dark`, ajuste de `--bs-warning` al acento de marca y overrides mínimos de Bootstrap para cards, dropdowns, modales y formularios sobre fondo oscuro. Se retiran los estilos de la plantilla Vite (ancho fijo de `#root`, tipografía clara).
- `src/services/equiposService.js`: añade el campo `temporada` a `normalizarEquipo` (con valor por defecto temporada en curso) para que el equipo creado desde el modal persista la temporada.
- `package.json` / `package-lock.json`: instalación de `bootstrap-icons` (única dependencia añadida, con permiso explícito).

## Resumen

Se implementa el Issue #3: layout principal responsive con Bootstrap 5 y Bootstrap Icons, navegación a las 5 secciones de misterHub y selector de equipo activo completo (cambiar, crear con modal y límite de 10, eliminar con confirmación) conectado al `EquipoContext`. El Dashboard muestra la tarjeta de bienvenida con los datos del equipo activo y los estados de carga/error; el resto de secciones quedan como placeholders para los siguientes issues.