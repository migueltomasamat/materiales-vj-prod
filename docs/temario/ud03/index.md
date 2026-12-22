---
hide:
  - navigation
---

# UD3 · Aseguramiento de calidad (QA), optimización, pruebas de red y jugabilidad

## Objetivos y criterios de evaluación

Esta unidad desarrolla el **[RA3](../../guia/resultados-aprendizaje/ra3.md)** (*Verifica el funcionamiento de los proyectos de videojuegos aplicando procesos de pruebas.*, **14 %** del módulo) cubriendo `CE3a`–`CE3h`.

---

## 1. Plan de pruebas, técnicas QA, optimización y red

El **aseguramiento de calidad (QA)** en videojuegos combina pruebas funcionales, pruebas automatizadas del núcleo, **profiling de rendimiento** (CPU, GPU, *draw calls*, memoria y *garbage collection* para sostener 60 FPS / 90 FPS en RV) y **pruebas de red** bajo latencia, jitter y desconexiones. Todo se coordina mediante un **Plan de Pruebas** con matriz de casos, niveles de severidad (`P0 Blocker` a `P3 Minor`) y criterios de salida por hito.

<iframe class="anatomy-embed" src="../../assets/ud03/plan-qa-optimizacion.html" loading="lazy"></iframe>

## 2. Balanceo de dificultad, compatibilidad multiplataforma y evaluación de jugabilidad

Más allá de eliminar errores técnicos, el QA verifica que el juego sea **divertido y estable en cualquier dispositivo**:

- **Pruebas de dificultad:** telemetría de muertes, tiempos de superación y equilibrio económico.
- **Compatibilidad y plataformas:** matriz de GPUs mínimas, móviles, resoluciones, controles (teclado/mando/táctil) y requisitos de certificación de tienda.
- **Playtesting y experiencia interactiva:** pruebas con distintos perfiles de jugador y contextos reales para detectar fricciones de interfaz, ritmo o accesibilidad.

<iframe class="anatomy-embed" src="../../assets/ud03/matriz-bugs-playtesting.html" loading="lazy"></iframe>

---

## Actividades y recursos de la unidad

- **Boletín práctico:** [Boletín UD3](../../ejercicios/ud03.md)
  - [Ejercicio 1 · Plan de pruebas completo (funcional, rendimiento, red y plataformas)](../../ejercicios/ud03.md#ex1-plan-pruebas-optimizacion-red) (`CE3a`, `CE3b`, `CE3c`, `CE3d`, `CE3f`, `CE3g`)
  - [Ejercicio 2 · Diseño de sesión de playtesting y análisis de curva de dificultad](../../ejercicios/ud03.md#ex2-guion-playtesting-dificultad) (`CE3e`, `CE3h`)
- **Manual complementario:** [Checklist de QA, certificación multiplataforma y publicación](../../recursos/manuales/checklist-qa-publicacion-pegi.md)
- **Vídeo recomendado:** [UD3 · Aseguramiento de calidad (QA), optimización, pruebas de red y jugabilidad](../../recursos/videos.md#ud03-video)
