# Prompt 05 — Despliegue en GitHub Pages (fix)

## Prompt ejecutado

> despliegamelo ya en github sin errores y haz que vaya todo bien, luego dame la ip y dime que has hecho

## Problema detectado

El primer intento de despliegue falló en el paso `actions/configure-pages@v5` con el error
`Not Found ... Get Pages site failed. Please verify that the repository has Pages enabled and
configured to build using GitHub Actions`: el repositorio no tenía Pages activado con source
"GitHub Actions".

## Cambio aplicado

- `.github/workflows/deploy.yml` — el paso `configure-pages` ahora incluye `enablement: true`,
  que activa el sitio de Pages con build type "workflow" la primera vez que se ejecuta.

## Resumen

Corrección mínima del workflow para que el despliegue a GitHub Pages funcione sin intervención
manual en la configuración del repositorio.
