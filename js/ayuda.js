(function () {
  "use strict";

  const storage = window.NutriStorage;
  const pagina = document.body.dataset.p || "login";
  const nombresPagina = {
    login: "Inicio de sesión",
    dashboard: "Inicio",
    registro: "Registro de alimentos",
    informacion: "Información"
  };
  const ayudaPagina = {
    login: [
      "Introduce demo y 1234 en Usuario y Clave.",
      "Completa tus datos y pulsa Entrar a mi espacio.",
      "Si un campo necesita atención, verás un mensaje claro junto a él."
    ],
    dashboard: [
      "Consulta tu referencia de energía y el resumen de nutrientes.",
      "Usa + Añadir vaso para hidratarte o − Corregir para retirar el último vaso.",
      "Pulsa Registrar una comida para abrir la bitácora de alimentos.",
      "En Navegación puedes visitar Información o salir de la sesión."
    ],
    registro: [
      "Elige el momento del día y explora los alimentos.",
      "Filtra por categoría, busca por nombre o usa Sugerir al azar.",
      "Pulsa Agregar para incluir una opción y × para quitarla.",
      "Los cambios aparecen en tu resumen diario."
    ],
    informacion: [
      "Selecciona un tema para leer consejos prácticos.",
      "Cambia el sexo usado por la fórmula o tu objetivo.",
      "Los ajustes se guardan en este dispositivo."
    ]
  };
  const guiaPagina = {
    login: ["Crea tu perfil local.", "Pruébalo con demo / 1234.", "Tus datos permanecen en el dispositivo."],
    dashboard: ["Revisa tu resumen.", "Suma tus vasos de agua.", "Celebra cada avance."],
    registro: ["Elige un momento.", "Busca o filtra alimentos.", "Agrega o corrige un registro."],
    informacion: ["Explora temas breves.", "Ajusta tus preferencias.", "Recibe orientación sin presiones."]
  };

  let ultimoFoco = null;
  const preferencias = storage ? storage.obtenerPreferencias() : { reducirAnimaciones: false };

  function aplicarPreferenciaAnimaciones(reducir) {
    document.body.classList.toggle("reduce-motion", reducir);
  }

  function crearSaltarContenido() {
    if (document.querySelector(".skip-link")) return;
    const enlace = document.createElement("a");
    enlace.className = "skip-link";
    enlace.href = "#contenido";
    enlace.textContent = "Saltar al contenido";
    document.body.prepend(enlace);
  }

  function prepararContenidoPrincipal() {
    const main = document.querySelector("main");
    if (main) {
      main.id = main.id || "contenido";
      main.tabIndex = -1;
    }
  }

  function crearAyuda() {
    if (document.getElementById("ayudaNutriSmart")) return;

    const boton = document.createElement("button");
    boton.type = "button";
    boton.id = "botonAyuda";
    boton.className = "help-button";
    boton.setAttribute("aria-label", "Abrir ayuda de NutriSmart");
    boton.textContent = "?";

    const capa = document.createElement("div");
    capa.id = "ayudaNutriSmart";
    capa.className = "help-layer";
    capa.hidden = true;
    capa.innerHTML =
      '<div class="help-backdrop" data-close-help="true"></div>' +
      '<section class="help-dialog" role="dialog" aria-modal="true" aria-labelledby="helpTitle">' +
        '<div class="help-dialog-header"><div><p class="help-eyebrow">AYUDA CONSISTENTE</p><h2 id="helpTitle">¿Qué es NutriSmart?</h2></div>' +
        '<button type="button" class="help-close" aria-label="Cerrar ayuda">Cerrar <span aria-hidden="true">×</span></button></div>' +
        '<p>NutriSmart es una bitácora amable para registrar alimentos, observar tu hidratación y aprender con tranquilidad.</p>' +
        '<h3>¿Para qué sirve cada botón de esta página?</h3>' +
        '<p class="help-page-name"></p>' +
        '<ul class="help-page-list"></ul>' +
        '<div class="motion-setting">' +
          '<div><h3 id="motionTitle">Reducir animaciones</h3><p id="motionDescription">Reduce las transiciones y movimientos decorativos. También se respeta la configuración del sistema.</p></div>' +
          '<button type="button" class="motion-switch" id="motionSwitch" role="switch" aria-labelledby="motionTitle" aria-describedby="motionDescription" aria-checked="false">Desactivado</button>' +
        '</div>' +
        '<button type="button" class="help-reopen-guide">Ver guía rápida de esta página</button>' +
      '</section>';
    document.body.append(boton, capa);

    boton.addEventListener("click", abrirAyuda);
    capa.querySelector(".help-close").addEventListener("click", cerrarAyuda);
    capa.querySelector(".help-backdrop").addEventListener("click", cerrarAyuda);
    capa.querySelector(".help-reopen-guide").addEventListener("click", () => {
      cerrarAyuda(false);
      mostrarGuia(true);
    });
    const interruptor = capa.querySelector("#motionSwitch");
    const actualizarInterruptor = reducir => {
      interruptor.setAttribute("aria-checked", String(reducir));
      interruptor.textContent = reducir ? "Activado" : "Desactivado";
      interruptor.classList.toggle("is-on", reducir);
    };
    interruptor.addEventListener("click", () => {
      const reducir = interruptor.getAttribute("aria-checked") !== "true";
      if (storage) storage.guardarPreferencias({ reducirAnimaciones: reducir });
      aplicarPreferenciaAnimaciones(reducir);
      actualizarInterruptor(reducir);
    });
    actualizarInterruptor(Boolean(preferencias.reducirAnimaciones));
  }

  function obtenerFocoDialogo() {
    return Array.from(document.querySelectorAll("#ayudaNutriSmart button:not([disabled]), #ayudaNutriSmart [href], #ayudaNutriSmart [tabindex]:not([tabindex='-1'])"))
      .filter(elemento => !elemento.hidden);
  }

  function abrirAyuda() {
    ultimoFoco = document.activeElement;
    const capa = document.getElementById("ayudaNutriSmart");
    capa.querySelector(".help-page-name").textContent = nombresPagina[pagina] || "Página actual";
    capa.querySelector(".help-page-list").innerHTML = ayudaPagina[pagina].map(texto => `<li>${texto}</li>`).join("");
    capa.hidden = false;
    document.body.classList.add("help-open");
    const cerrar = capa.querySelector(".help-close");
    cerrar.focus();
  }

  function cerrarAyuda(restaurarFoco = true) {
    const capa = document.getElementById("ayudaNutriSmart");
    capa.hidden = true;
    document.body.classList.remove("help-open");
    if (restaurarFoco) (ultimoFoco || document.getElementById("botonAyuda")).focus();
  }

  function crearGuia(forzada) {
    const guideKey = "guide." + pagina;
    if (!forzada && storage.get(guideKey, false)) return;
    mostrarGuia(forzada, guideKey);
  }

  function mostrarGuia(forzada = false, guideKey = "guide." + pagina) {
    const anterior = document.getElementById("quickGuide");
    if (anterior) anterior.remove();

    const section = document.querySelector("main");
    if (!section) return;

    const guia = document.createElement("section");
    guia.id = "quickGuide";
    guia.className = "quick-guide";
    guia.setAttribute("aria-labelledby", "quickGuideTitle");
    guia.innerHTML =
      '<div class="quick-guide-icon" aria-hidden="true">🌱</div>' +
      '<div class="quick-guide-copy"><p class="quick-guide-eyebrow">GUÍA RÁPIDA · ' + nombresPagina[pagina] + '</p>' +
      '<h2 id="quickGuideTitle">¿Cómo empezar aquí?</h2>' +
      '<ol>' + guiaPagina[pagina].map(punto => `<li>${punto}</li>`).join("") + '</ol></div>' +
      '<button type="button" class="quick-guide-close">Entendido <span aria-hidden="true">✓</span></button>';

    section.insertBefore(guia, section.firstElementChild);
    const cerrar = guia.querySelector(".quick-guide-close");
    cerrar.addEventListener("click", () => {
      storage.set(guideKey, true);
      guia.classList.add("quick-guide-leaving");
      window.setTimeout(() => guia.remove(), 180);
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const capa = document.getElementById("ayudaNutriSmart");
      if (capa && !capa.hidden) {
        event.preventDefault();
        cerrarAyuda();
      }
    }
    if (event.key === "Tab") {
      const capa = document.getElementById("ayudaNutriSmart");
      if (!capa || capa.hidden) return;
      const elementos = obtenerFocoDialogo();
      if (!elementos.length) return;
      const primero = elementos[0];
      const ultimo = elementos[elementos.length - 1];
      if (event.shiftKey && document.activeElement === primero) {
        event.preventDefault();
        ultimo.focus();
      } else if (!event.shiftKey && document.activeElement === ultimo) {
        event.preventDefault();
        primero.focus();
      }
    }
  });

  crearSaltarContenido();
  prepararContenidoPrincipal();
  aplicarPreferenciaAnimaciones(Boolean(preferencias.reducirAnimaciones));
  crearAyuda();
  crearGuia(false);
})();
