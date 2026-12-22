# Instrucciones para agentes de IA (`materiales-vj-prod`)

Este repositorio contiene los apuntes públicos del módulo **Diseño, gestión, publicación y producción (`5052` · Curso de Especialización en Desarrollo de Videojuegos y Realidad Virtual)** construidos con **Zensical** y desplegados en **GitHub Pages** (`.github/workflows/docs.yml`).

## Reglas editoriales y técnicas del proyecto

1. **Mantenimiento curso a curso:** consulta [`MANTENIMIENTO_CURSOS.md`](./MANTENIMIENTO_CURSOS.md) antes de actualizar herramientas, versiones o stack técnico.
2. **Estructura de páginas:** `docs/guia/index.md`, `docs/temario/udXX/index.md` y `docs/ejercicios/udXX.md` consolidados en una sola página con `hide: [navigation]`. No crear *Temporalización*, *Recuperación* ni *Proyecto de 2ª evaluación* (gestionados en **Aules**).
3. **Figuras interactivas (`docs/assets/udXX/*.html`):** HTML 100 % autocontenido sin CDNs, `anatomy-theme`, `anatomy-resize` + `ResizeObserver`, `▶ Play` (2 s) y alto contraste claro/oscuro.
4. **Compilación:** verificar siempre con `uvx zensical build --clean` (`No issues found`) antes de hacer commit y push.
