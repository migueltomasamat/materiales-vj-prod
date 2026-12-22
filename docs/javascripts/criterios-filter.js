(function () {
  const RA_INFO = {
    RA1: { titulo: "Verifica los documentos del videojuego con descripción de todas las fases y aspectos relacionados con la creación del videojuego.", unidad: "UD1 · Documentación de diseño (GDD), narrativa, UI/audio y arquitectura del videojuego", peso: "15 %", href: "resultados-aprendizaje/ra1/" },
    RA2: { titulo: "Gestiona proyectos de videojuegos definiendo e implementando todas las etapas de los diferentes perfiles profesionales que forman parte de su desarrollo.", unidad: "UD2 · Gestión ágil de proyectos, perfiles, repositorios y automatización de equipo", peso: "15 %", href: "resultados-aprendizaje/ra2/" },
    RA3: { titulo: "Verifica el funcionamiento de los proyectos de videojuegos aplicando procesos de pruebas.", unidad: "UD3 · Aseguramiento de calidad (QA), optimización, pruebas de red y jugabilidad", peso: "14 %", href: "resultados-aprendizaje/ra3/" },
    RA4: { titulo: "Publica videojuegos teniendo en cuenta las características de las plataformas y dispositivos.", unidad: "UD4 · Publicación multiplataforma, clasificación PEGI y monetización responsable", peso: "14 %", href: "resultados-aprendizaje/ra4/" },
    RA5: { titulo: "Caracteriza los distintos segmentos de mercado a los que puede ir destinado el videojuego.", unidad: "UD5 · Segmentación de mercado, público objetivo y experiencia interactiva", peso: "14 %", href: "resultados-aprendizaje/ra5/" },
    RA6: { titulo: "Diseña planes de difusión de videojuegos teniendo en cuenta las características y particularidades de los diferentes canales.", unidad: "UD6 · Planes de difusión, mercadotecnia, web del juego y eventos del sector", peso: "14 %", href: "resultados-aprendizaje/ra6/" },
    RA7: { titulo: "Diseña el plan de negocio del proyecto del videojuego identificando los segmentos del mercado y las características de los mismos.", unidad: "UD7 · Plan de negocio, viabilidad económica, financiación y gestión de calidad", peso: "14 %", href: "resultados-aprendizaje/ra7/" },
  };
  function formatPct(value) { return value.toFixed(2).replace(".", ",") + " %"; }
  function initWidget(widget) {
    if (widget.dataset.ceBound === "1") return;
    widget.dataset.ceBound = "1";
    const pills = Array.from(widget.querySelectorAll(".ce-pill"));
    const searchInput = widget.querySelector(".ce-search-input");
    const rows = Array.from(widget.querySelectorAll("tbody tr[data-ra]"));
    const emptyRow = widget.querySelector(".ce-empty-row");
    const banner = widget.querySelector(".ce-ra-banner");
    const countEl = widget.querySelector("[data-ce-count]");
    const raSumEl = widget.querySelector("[data-ce-ra-sum]");
    const globalSumEl = widget.querySelector("[data-ce-global-sum]");
    const footRaEl = widget.querySelector("[data-ce-foot-ra]");
    const footGlobalEl = widget.querySelector("[data-ce-foot-global]");
    let activeRa = "ALL";
    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visible = 0, raSum = 0, globalSum = 0;
      rows.forEach((row) => {
        const matchRa = activeRa === "ALL" || row.dataset.ra === activeRa;
        const matchText = !query || row.textContent.toLowerCase().includes(query);
        const show = matchRa && matchText;
        row.hidden = !show;
        if (show) { visible += 1; raSum += parseFloat(row.dataset.pesoRa || "0"); globalSum += parseFloat(row.dataset.pesoGlobal || "0"); }
      });
      if (emptyRow) emptyRow.hidden = visible > 0;
      if (countEl) countEl.textContent = String(visible);
      const raText = activeRa !== "ALL" ? formatPct(raSum) : "—";
      const globalText = formatPct(globalSum);
      if (raSumEl) raSumEl.textContent = raText;
      if (globalSumEl) globalSumEl.textContent = globalText;
      if (footRaEl) footRaEl.textContent = raText;
      if (footGlobalEl) footGlobalEl.textContent = globalText;
      if (banner) {
        if (activeRa !== "ALL" && RA_INFO[activeRa]) {
          const info = RA_INFO[activeRa];
          banner.hidden = false;
          banner.innerHTML = `<strong>${activeRa} (${info.peso})</strong> — ${info.unidad}: ${info.titulo} <a href="${info.href}">Ver ficha y rúbrica &rarr;</a>`;
        } else { banner.hidden = true; banner.innerHTML = ""; }
      }
    }
    pills.forEach((pill) => pill.addEventListener("click", () => {
      activeRa = pill.dataset.ra || "ALL";
      pills.forEach((p) => { const active = p === pill; p.classList.toggle("is-active", active); p.setAttribute("aria-pressed", active ? "true" : "false"); });
      applyFilter();
    }));
    if (searchInput) searchInput.addEventListener("input", applyFilter);
    applyFilter();
  }
  function boot() { document.querySelectorAll("[data-ce-filter-widget]").forEach(initWidget); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
