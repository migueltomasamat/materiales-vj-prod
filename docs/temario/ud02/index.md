---
hide:
  - navigation
---

# UD2 · Gestión ágil de proyectos, perfiles, repositorios y automatización de equipo

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA2](../../guia/resultados-aprendizaje/ra2.md)** (*Gestiona proyectos de videojuegos definiendo e implementando todas las etapas de los diferentes perfiles profesionales que forman parte de su desarrollo.*, **15 %** del módulo) cubriendo `CE2a`–`CE2g`.

---

## 1. Perfiles profesionales y metodologías ágiles en videojuegos

Un proyecto de videojuegos coordina perfiles muy diversos (**Game/Level Designer**, **Programador de Gameplay/Red/IA**, **Artista 2D/3D**, **Technical Artist**, **Diseñador de Sonido**, **QA** y **Producer**). Para evitar el *crunch* y los bloqueos entre disciplinas se aplican metodologías ágiles adaptadas: **Kanban** durante la exploración/prototipado y soporte post-lanzamiento, y **Scrum** (sprints de 2 semanas con entrega jugable al cierre y *Definition of Done* compartida) durante la producción.

<iframe class="anatomy-embed" src="../../assets/ud02/perfiles-scrum-videojuegos.html" loading="lazy"></iframe>

## 2. Repositorios, control de versiones integrado y automatización

La gestión técnica de equipo descansa sobre cuatro pilares:

- **Tableros colaborativos** (GitHub Projects, Jira, Trello/HacknPlan) vinculados a tareas por disciplina.
- **Control de versiones integrado en el IDE** con **Git + Git LFS** (para activos binarios pesados como `.fbx`, `.wav`, `.png`), `.gitignore` específico del motor, bloqueo de ficheros (`git lfs lock`) y permisos por rol.
- **Comunicación estructurada** (canales temáticos, documentación wiki y actas breves).
- **Automatizaciones entre herramientas** (webhooks GitHub → Discord/Slack y CI/CD) que notifican Pull Requests, pruebas fallidas y nuevas builds listas para QA.

<iframe class="anatomy-embed" src="../../assets/ud02/pipeline-git-automatizacion-vj.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD2](../../ejercicios/ud02.md)
  - [Ejercicio 1 · Plan de perfiles, metodología ágil y tablero colaborativo](../../ejercicios/ud02.md#ex1-plan-equipo-scrum-tablero) (`CE2a`, `CE2b`, `CE2c`, `CE2e`)
  - [Ejercicio 2 · Configuración de repositorio Git + LFS, permisos y automatización](../../ejercicios/ud02.md#ex2-git-lfs-ci-webhook) (`CE2d`, `CE2f`, `CE2g`)
- **Manual complementario:** [Plantilla profesional de GDD, flujo de pantallas y arquitectura TDD](../../recursos/manuales/plantilla-gdd-tdd.md)
- **Vídeo recomendado:** [UD2 · Gestión ágil de proyectos, perfiles, repositorios y automatización de equipo](../../recursos/videos.md#ud02-video)
