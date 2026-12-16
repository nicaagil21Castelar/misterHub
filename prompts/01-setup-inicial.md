# Prompt 01 — Setup inicial

## Prompt ejecutado

> Revisa `git status` y `gh issue list`. Completa únicamente lo que falte del setup inicial:
> 1. Etiquetas (`setup`, `datos`, `interfaz`, `ia`) y los 10 issues obligatorios de misterHub en GitHub.
> 2. `.env.example`, `base: '/misterHub/'` en `vite.config.js` y `.github/workflows/deploy.yml` para desplegar `dist` en GitHub Pages al hacer push a `main`.
> 3. Carpeta `prompts/` con `01-setup-inicial.md` y regla en `AGENTS.md` para registrar cada prompt ejecutado en `prompts/` antes de hacer commit.
> 4. Haz commit y push en `dev` con el mensaje `chore: configurar issues, workflow de despliegue y registro de prompts (#1)`.
>
> Ejecuta las siguientes tareas de configuración inicial del proyecto misterHub en la rama dev:
>
> 1. Etiquetas e Issues en GitHub: Ejecuta por bash `gh label create` y `gh issue create` para crear las etiquetas (`setup`, `datos`, `interfaz`, `ia`) y exactamente estos 10 issues:
>    - #1: "Configuración inicial de React, Bootstrap 5, Firebase y OpenCode" (etiqueta: setup)
>    - #2: "Modelo de datos, categorías y contexto multi-equipo (máx. 10)" (etiqueta: datos)
>    - #3: "Layout principal con Bootstrap 5 y selector de equipo activo" (etiqueta: interfaz)
>    - #4: "Dashboard resumen del equipo seleccionado" (etiqueta: interfaz)
>    - #5: "Módulo de Plantilla: gestión de jugadores y fotos optimizadas" (etiqueta: interfaz)
>    - #6: "Pizarra táctica de alineaciones (Fútbol 11, Fútbol 7 y Futsal)" (etiqueta: interfaz)
>    - #7: "Planificador manual de sesiones de entrenamiento" (etiqueta: datos)
>    - #8: "Integración de API externa de IA para generar entrenamientos" (etiqueta: ia)
>    - #9: "Módulo de Estadísticas y actas de partido" (etiqueta: datos)
>    - #10: "Despliegue en GitHub Pages y README técnico completo" (etiqueta: setup)
> 2. Variables de entorno y Despliegue en GitHub Pages: Crea `.env.example` en la raíz con las variables vacías (VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_STORAGE_BUCKET, VITE_FIREBASE_MESSAGING_SENDER_ID, VITE_FIREBASE_APP_ID, VITE_AI_API_URL, VITE_AI_API_KEY y VITE_AI_MODEL). Configura `base: '/misterHub/'` dentro de `vite.config.js`. Crea `.github/workflows/deploy.yml` para compilar `npm run build` inyectando esos 9 secrets de GitHub y desplegar la carpeta `dist` en GitHub Pages automáticamente al hacer push a `main`.
> 3. Carpeta `prompts/` y regla en `AGENTS.md`: Crea la carpeta `prompts/` en la raíz del proyecto con el archivo `01-setup-inicial.md` documentando este prompt exacto, los issues creados y los archivos generados. Añade en `AGENTS.md` la regla obligatoria de que cada agente debe guardar en `prompts/` un archivo `.md` numerado secuencialmente (`02-...`, `03-...`, etc.) con el prompt ejecutado y el resumen de cambios antes de hacer commit.
> 4. Cierre en Git: Verifica con `gh issue list` que están los 10 issues creados. Haz commit de todos estos cambios en la rama `dev` con el mensaje `chore: configurar issues, workflow de despliegue y registro de prompts (#1)` y súbelo con `git push origin dev`.

## Issues creados en GitHub

| # | Título | Etiqueta |
|---|--------|----------|
| 1 | Configuración inicial de React, Bootstrap 5, Firebase y OpenCode | setup |
| 2 | Modelo de datos, categorías y contexto multi-equipo (máx. 10) | datos |
| 3 | Layout principal con Bootstrap 5 y selector de equipo activo | interfaz |
| 4 | Dashboard resumen del equipo seleccionado | interfaz |
| 5 | Módulo de Plantilla: gestión de jugadores y fotos optimizadas | interfaz |
| 6 | Pizarra táctica de alineaciones (Fútbol 11, Fútbol 7 y Futsal) | interfaz |
| 7 | Planificador manual de sesiones de entrenamiento | datos |
| 8 | Integración de API externa de IA para generar entrenamientos | ia |
| 9 | Módulo de Estadísticas y actas de partido | datos |
| 10 | Despliegue en GitHub Pages y README técnico completo | setup |

Etiquetas creadas: `setup` (0E8A16), `datos` (1D76DB), `interfaz` (5319E7), `ia` (D93F0B).

## Archivos generados / modificados

- `.env.example` — 9 variables de entorno vacías (Firebase + IA).
- `vite.config.js` — añadido `base: '/misterHub/'`.
- `.github/workflows/deploy.yml` — workflow de GitHub Actions que compila con `npm run build` inyectando los 9 secrets y publica `dist` en GitHub Pages al hacer push a `main`.
- `AGENTS.md` — añadidas las definiciones de los agentes (@datos, @interfaz, @ia-mister, @auditor) y la regla obligatoria de registro de prompts en `prompts/`.
- `prompts/01-setup-inicial.md` — este archivo.

## Resumen de cambios

Setup inicial completado en la rama `dev`: issues y etiquetas creados en GitHub, configuración de entorno y despliegue preparadas, y sistema de registro de prompts establecido.
