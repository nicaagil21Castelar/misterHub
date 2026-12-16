# Prompt 04 — Rediseño de la interfaz siguiendo bocetos

## Prompt ejecutado

> vale, aparte de lo que te he adjuntado rehaz la interfaz con esos bocetos y colores blancos rojos y amarillos segun tu veas que vaya bien

Contexto previo del usuario (mismo encargo): "te voy a mandar bocetos para que lo hagamos como yo quiero vale? te pondré en una carpeta los bocetos para que se parezcan, MODIFICA LOS ARCHIVOS NECESARIOS PARA QUE SE SIGAN LOS BOCETOS Y CREA LA CARPETA NECESARIA".

Bocetos de referencia en `bocetos/`: `layout.webp`, `navbar.webp`, `selectorEquipo.webp`, `landingPage`.

Paleta aplicada: amarillo `#FACC15` (botones y destacados), rojo `#DC2626` (pestaña activa, eliminar, alertas), blanco `#FFFFFF` (texto y tarjetas) y navy `#0F172A` (navbar y landing oscuros).

## Archivos creados / modificados

- `src/index.css` — reescrito por completo con el nuevo tema (tokens `--mh-*`, navbar oscuro con borde inferior amarillo, pestañas con subrayado rojo en la activa, tarjetas blancas, campo miniatura verde, landing oscura y mockup del hero).
- `src/components/Navbar.jsx` — barra superior oscura sticky-top: logo misterHub (mister blanco + Hub amarillo), selector de equipo, contador, botón amarillo «Nuevo Equipo», papelera roja, «Entrenador» + engranaje; fila de pestañas con iconos (Dashboard, Plantilla, Pizarra Táctica, Entrenamientos, Estadísticas, IA Coach), scroll horizontal en móvil y borde inferior amarillo.
- `src/components/SelectorEquipo.jsx` — botón con escudo + nombre + subetiqueta `(categoría • 11v11)`; dropdown claro con cabecera «Cambiar equipo (X/10)», equipos con badges (categoría y modalidad), activo resaltado en amarillo con «Activo», hueco «(Vacío – disponible)», «+ Crear nuevo equipo (X/10)» y «Eliminar equipo activo»; modales claros de creación y de borrado con confirmación «Sí, eliminar» en rojo.
- `src/components/Layout.jsx` — tema claro del área de aplicación (`data-bs-theme="light"`) y pie oscuro con borde amarillo.
- `src/pages/Dashboard.jsx` — cinco tarjetas según el boceto: Ficha del equipo activo (escudo, datos y badge de temporada degradado), Resumen plantilla (recuento, chips de posición, «Ir a Plantilla →»), Pizarra táctica rápida (campo con fichas amarillas/rojas, «Ir a Pizarra completa →»), Próximo encuentro (VS + estado vacío) y Últimos entrenamientos (estado vacío).
- `src/pages/Landing.jsx` — nueva página de entrada (`/`): nav con anclas, hero oscuro con título tricolor, CTAs amarillo/rojo, mockup decorativo del panel (campo, barras de asistencia, partidos, anillos), secciones Características / Cómo Funciona / IA Coach / Precios y pie.
- `src/pages/IaCoach.jsx` — nueva pestaña IA Coach (módulo en construcción).
- `src/components/ui/ModuloEnConstruccion.jsx` — recortado con el estilo de tarjeta blanco/amarillo.
- `src/constants/football.js` — helpers `codigoModalidad()` y `formatoEnfrentamiento()`.
- `src/App.jsx` — rutas: `/` = Landing; `/app` = Layout con Dashboard (índice), plantilla, pizarra-tactica, entrenamientos, estadisticas, ia-coach y fallback.

## Resumen de cambios

Interfaz rediseñada por completo siguiendo los bocetos del usuario con la paleta blanco/rojo/amarillo sobre base navy: nueva landing pública en `/`, panel de gestión en `/app` con navbar oscuro, selector de equipo fiel al boceto y dashboard de cinco tarjetas.
