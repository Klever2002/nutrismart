const $ = s => document.querySelector(s);
const hoyStr = () => new Date().toISOString().slice(0, 10);
let S = window.NutriStorage ? NutriStorage.get("session", null) : JSON.parse(localStorage.getItem("nutrismart") || "null");
const guardar = () => window.NutriStorage ? NutriStorage.set("session", S) : localStorage.setItem("nutrismart", JSON.stringify(S));
const pagina = document.body.dataset.p;
let avisoTimer;
const formatoNumero = new Intl.NumberFormat("es", { maximumFractionDigits: 0 });
const formatoDecimal = new Intl.NumberFormat("es", { maximumFractionDigits: 1 });

function notificar(mensaje, accionTexto, accion) {
  let aviso = $("#aviso");
  if (!aviso) {
    aviso = document.createElement("div");
    aviso.id = "aviso";
    aviso.className = "app-toast";
    aviso.setAttribute("role", "status");
    aviso.setAttribute("aria-live", "polite");
    document.body.append(aviso);
  }
  aviso.innerHTML = `<span class="toast-message">${mensaje}</span>`;
  if (accionTexto && typeof accion === "function") {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "toast-action";
    boton.textContent = accionTexto;
    boton.addEventListener("click", () => {
      accion();
      aviso.classList.remove("visible");
      clearTimeout(avisoTimer);
    });
    aviso.append(boton);
  }
  aviso.classList.add("visible");
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => aviso.classList.remove("visible"), accionTexto ? 6000 : 3500);
}

if (pagina !== "login" && !S) location.href = "index.html";
if (S && !S.dia) {
  S.dia = hoyStr();
  if (Array.isArray(S.log)) {
    S.log = S.log.map(x => {
      if (!x || typeof x.d !== "string") return x;
      const fechaAntigua = new Date(x.d);
      return Number.isNaN(fechaAntigua.getTime())
        ? x
        : { ...x, d: fechaAntigua.toISOString().slice(0, 10) };
    });
  }
  guardar();
}
if (S && S.dia !== hoyStr()) {
  S.dia = hoyStr();
  S.log = [];
  S.agua = { d: hoyStr(), n: 0 };
  guardar();
}

const delDia = () => S.log.filter(x => x.d === hoyStr());
const calculoKcal = () => {
  const u = S.user;
  const coeficienteSexo = u.sexo === "femenino" ? -161 : 5;
  const basal = 10 * u.peso + 6.25 * u.talla - 5 * u.edad + coeficienteSexo;
  const ajuste = u.meta === "bajar" ? -300 : u.meta === "subir" ? 300 : 0;
  return { basal, ajuste, referencia: Math.round(basal * 1.4 + ajuste), coeficienteSexo };
};

function menu() {
  const p = [["dashboard", "🏠 Inicio"], ["registro", "🍽️ Registrar"], ["informacion", "📚 Información"]];
  document.body.insertAdjacentHTML("afterbegin",
    '<div class="blob b1"></div><div class="blob b2"></div><nav aria-label="Navegación principal"><b>🥑 NutriSmart</b>' +
    p.map(x => `<a href="${x[0]}.html" class="${pagina === x[0] ? "on" : ""}"${pagina === x[0] ? ' aria-current="page"' : ""}>${x[1]}</a>`).join("") +
    '<a href="#" id="salir">Salir</a></nav>');
  $("#salir").onclick = e => {
    e.preventDefault();
    if (window.NutriStorage) NutriStorage.remove("session");
    localStorage.removeItem("nutrismart");
    location.href = "index.html";
  };
}

/* ---------- LOGIN ---------- */
if (pagina === "login") {
  document.body.insertAdjacentHTML("afterbegin", '<div class="blob b1"></div><div class="blob b2"></div>');
  const validarUsuario = () => {
    const valor = $("#user").value.trim();
    const esDemo = valor === USUARIO_DEMO.user;
    const esCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(valor);
    const valido = esDemo || esCorreo;
    $("#user").toggleAttribute("aria-invalid", valor.length > 0 && !valido);
    $("#userStatus").textContent = !valor
      ? "Escribe demo o tu correo."
      : valido
        ? "✓ Identificador listo."
        : "Falta un formato válido. Prueba demo o nombre@correo.com.";
    $("#userStatus").className = "form-hint login-status " + (valido ? "valid" : valor ? "invalid" : "");
    return valido;
  };
  const validarClave = () => {
    const valor = $("#clave").value;
    const valida = valor.length >= 4;
    $("#clave").toggleAttribute("aria-invalid", valor.length > 0 && !valida);
    $("#claveStatus").textContent = !valor
      ? "Usa al menos 4 caracteres."
      : valida
        ? "✓ Clave con longitud suficiente."
        : "La clave parece corta. Agrega caracteres hasta tener al menos 4.";
    $("#claveStatus").className = "form-hint login-status " + (valida ? "valid" : valor ? "invalid" : "");
    return valida;
  };
  $("#mostrarClave").addEventListener("click", () => {
    const clave = $("#clave");
    const mostrando = clave.type === "text";
    clave.type = mostrando ? "password" : "text";
    $("#mostrarClave").textContent = mostrando ? "Mostrar" : "Ocultar";
    $("#mostrarClave").setAttribute("aria-label", mostrando ? "Mostrar clave" : "Ocultar clave");
    $("#mostrarClave").setAttribute("aria-pressed", String(!mostrando));
  });
  $("#form").onsubmit = e => {
    e.preventDefault();
    const usuarioValido = validarUsuario();
    const claveValida = validarClave();
    if (!usuarioValido || !claveValida || $("#clave").value !== USUARIO_DEMO.clave) {
      $("#error").textContent = "No pudimos entrar todavía. Prueba demo con 1234 o corrige los campos indicados.";
      const campo = !usuarioValido ? $("#user") : !claveValida || $("#clave").value !== USUARIO_DEMO.clave ? $("#clave") : $("#nombre");
      campo.focus();
      return;
    }
    $("#error").textContent = "";
    $("#clave").removeAttribute("aria-invalid");
    S = {
      user: { nombre: $("#nombre").value.trim(), edad: +$("#edad").value, peso: +$("#peso").value, talla: +$("#talla").value, sexo: $("#sexo").value, meta: $("#meta").value },
      log: [],
      dia: hoyStr(),
      agua: { d: hoyStr(), n: 0 }
    };
    guardar(); location.href = "dashboard.html";
  };
  ["#user", "#clave"].forEach(selector => {
    $(selector).addEventListener("input", () => {
      $(selector).removeAttribute("aria-invalid");
      $("#error").textContent = "";
      if (selector === "#user") validarUsuario();
      if (selector === "#clave") validarClave();
    });
  });
  validarUsuario();
  validarClave();
}

/* ---------- DASHBOARD ---------- */
if (pagina === "dashboard") {
  menu();
  const dia = delDia(), tot = dia.reduce((a, x) => a + x.k, 0), calculo = calculoKcal(), meta = calculo.referencia, pct = tot / meta;
  const cls = pct <= 0.9 ? "verde" : pct <= 1.1 ? "amarillo" : "rojo";
  const msg = dia.length === 0 ? "Empieza a tu ritmo" : { verde: "Buen ritmo", amarillo: "Cerca de la referencia", rojo: "Sobre la referencia" }[cls];
  const hora = new Date().getHours();
  const saludo = hora < 12 ? "Buenos días" : hora < 19 ? "Buenas tardes" : "Buenas noches";
  $("#saludo").textContent = `${saludo}, ${S.user.nombre}. 👋`;
  $("#fecha").textContent = new Intl.DateTimeFormat("es", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  $("#kcal").textContent = `${formatoNumero.format(tot)} / ${formatoNumero.format(meta)} kcal`;
  $("#sexoCalculo").textContent = S.user.sexo
    ? `La ecuación usa el coeficiente de la opción ${S.user.sexo}: ${calculo.coeficienteSexo} (${S.user.sexo === "femenino" ? "femenino" : "masculino"}).`
    : "Este perfil anterior no tiene sexo elegido; se conserva el coeficiente +5 del cálculo previo. Puedes actualizarlo en Información.";
  $("#calorieEquation").textContent = `Ecuación Mifflin–St Jeor: 10 × ${formatoDecimal.format(S.user.peso)} kg + 6,25 × ${formatoDecimal.format(S.user.talla)} cm − 5 × ${S.user.edad} años ${calculo.coeficienteSexo < 0 ? "−" : "+"} ${Math.abs(calculo.coeficienteSexo)} ≈ ${formatoDecimal.format(calculo.basal)} kcal/día de metabolismo basal estimado.`;
  $("#calorieReference").textContent = `Referencia: ${formatoDecimal.format(calculo.basal)} × 1,4 ${calculo.ajuste < 0 ? "−" : "+"} ${formatoNumero.format(Math.abs(calculo.ajuste))} kcal por objetivo ≈ ${formatoNumero.format(meta)} kcal/día.`;
  $("#sem").className = "sem " + cls; $("#sem").textContent = msg;
  const progreso = Math.min(Math.round(pct * 100), 100);
  $(".calorie-bar").setAttribute("aria-valuenow", progreso);
  $(".calorie-bar").setAttribute("aria-valuetext", `${formatoNumero.format(tot)} de ${formatoNumero.format(meta)} kilocalorías registradas`);
  setTimeout(() => { $("#barra").style.width = progreso + "%"; $("#barra").className = cls; }, 200);

  const m = { Carbohidratos: 0, Proteínas: 0, Grasas: 0 };
  dia.forEach(x => { m.Carbohidratos += x.c; m["Proteínas"] += x.p; m.Grasas += x.g; });
  const sum = m.Carbohidratos + m["Proteínas"] + m.Grasas || 1;
  const col = ["verde", "amarillo", "rojo"];
  const detalleMacro = {
    Carbohidratos: "Aportan energía para tus actividades.",
    "Proteínas": "Ayudan a formar y mantener tejidos.",
    Grasas: "También cumplen funciones importantes en el cuerpo."
  };
  $("#macros").innerHTML = Object.entries(m).map(([k, v], i) =>
    `<div class="macro-item"><div class="macro-label"><span>${k}</span><strong>${v} g</strong></div><p>${detalleMacro[k]}</p><div class="barra macro-bar" role="progressbar" aria-label="${k} dentro de los macros registrados" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${(v / sum * 100).toFixed(0)}"><i class="${col[i]}" data-w="${(v / sum * 100).toFixed(0)}"></i></div></div>`).join("");
  setTimeout(() => document.querySelectorAll("#macros i").forEach(i => i.style.width = i.dataset.w + "%"), 300);

  const rapidas = dia.filter(x => x.f).length;
  $("#consejo").textContent = rapidas >= 2 || cls === "rojo"
    ? "💡 Mucha comida rápida hoy. Cambia la próxima por una ensalada mixta, un jugo natural o fruta."
    : dia.length === 0 ? "💡 Aún no registras nada hoy. ¡Empieza en 'Registrar'!"
    : "💡 Excelente variedad. Sigue sumando vegetales e hidratación.";

  const pintaAgua = () => {
    $("#vasos").innerHTML = Array.from({ length: 8 }, (_, i) => `<span class="vaso ${i < S.agua.n ? "on" : ""}" aria-hidden="true">💧</span>`).join("");
    $("#aguaTxt").textContent = `${S.agua.n} de 8 vasos`;
    $("#masAgua").disabled = S.agua.n >= 8;
    $("#menosAgua").disabled = S.agua.n <= 0;
  };
  $("#masAgua").onclick = () => {
    if (S.agua.n < 8) {
      const anterior = S.agua.n;
      S.agua.n++;
      guardar();
      pintaAgua();
      const mensaje = S.agua.n === 8
        ? "¡Bien hecho! 💧 8 de 8 vasos. Completaste la meta visual."
        : `¡Bien hecho! 💧 ${S.agua.n} de 8 vasos`;
      notificar(mensaje, "Deshacer", () => {
        S.agua.n = anterior;
        guardar();
        pintaAgua();
        notificar("Se deshizo el vaso agregado.");
      });
    }
  };
  $("#menosAgua").onclick = () => {
    if (S.agua.n > 0) {
      const anterior = S.agua.n;
      S.agua.n--;
      guardar();
      pintaAgua();
      notificar("Vaso corregido.", "Deshacer", () => {
        S.agua.n = anterior;
        guardar();
        pintaAgua();
        notificar("Se recuperó el vaso corregido.");
      });
    }
  };
  pintaAgua();
}

/* ---------- REGISTRO ---------- */
if (pagina === "registro") {
  menu();
  const categoriaSeleccionada = { valor: "Todos" };
  const categorias = ["Todos", ...new Set(ALIMENTOS.map(a => a.cat))];
  const etiquetasCategorias = {
    Todos: "Todas las opciones",
    "Frutas y verduras": "Frutas, verduras y ensaladas",
    "Platos caseros": "Comidas preparadas y platos caseros",
    Proteínas: "Opciones con proteína",
    Desayunos: "Ideas para empezar el día",
    "Comida rápida": "Opciones de comida rápida",
    Bebidas: "Bebidas y opciones para tomar"
  };
  const pintaCategorias = () => {
    $("#categorias").innerHTML = categorias.map(cat =>
      `<button class="category-chip ${categoriaSeleccionada.valor === cat ? "active" : ""}" type="button" data-category="${cat}" aria-pressed="${categoriaSeleccionada.valor === cat}">${cat}</button>`).join("");
    $("#categoryHint").textContent = etiquetasCategorias[categoriaSeleccionada.valor];
  };
  const pintaLista = () => {
    const q = $("#buscar").value.trim().toLocaleLowerCase("es");
    const coincidencias = ALIMENTOS.map((a, i) => ({ alimento: a, indice: i })).filter(({ alimento: a }) =>
      (categoriaSeleccionada.valor === "Todos" || a.cat === categoriaSeleccionada.valor) &&
      a.n.toLocaleLowerCase("es").includes(q));
    $("#foodCount").textContent = `${coincidencias.length} ${coincidencias.length === 1 ? "opción" : "opciones"}`;
    $("#lista").innerHTML = coincidencias.length ? coincidencias.map(({ alimento: a, indice }) =>
      `<article class="food-item ${a.f ? "fast" : ""}"><div class="food-item-top"><span class="food-emoji" aria-hidden="true">${a.e}</span><span class="food-category">${a.cat}</span></div><h3>${a.n}</h3><p class="food-energy">${a.k} <span>kcal aprox.</span></p><div class="food-macros"><span>Carbohidratos <b>${a.c} g</b></span><span>Proteínas <b>${a.p} g</b></span><span>Grasas <b>${a.g} g</b></span></div>${a.f ? '<p class="food-note">Puedes incluirlo en tu registro; la idea es observar tu día completo.</p>' : ""}<button class="add-food" type="button" data-food="${indice}" aria-label="Agregar ${a.n} al registro">+ Agregar</button></article>`).join("")
      : '<div class="empty-state"><span aria-hidden="true">🔎</span><p>No encontramos opciones con esos filtros.</p><small>Prueba otra palabra o selecciona “Todas”.</small></div>';
  };
  const pintaDia = () => {
    const d = delDia();
    $("#todayCount").textContent = `${d.length} ${d.length === 1 ? "registro" : "registros"}`;
    $("#todaySummary").textContent = d.length
      ? `${d.reduce((total, x) => total + x.k, 0)} kcal aprox. en los alimentos registrados`
      : "Al agregar un alimento, aquí verás el resumen de tu día.";
    $("#hoy").innerHTML = d.length ? d.map(x => {
      const indice = S.log.indexOf(x);
      return `<article class="today-item"><span class="today-emoji" aria-hidden="true">${x.e}</span><div class="today-item-copy"><strong>${x.n}</strong><span>${x.comida} · ${x.k} kcal aprox.</span></div><button class="remove-food" type="button" data-remove="${indice}" aria-label="Quitar ${x.n} del registro">×</button></article>`;
    }).join("") : '<div class="empty-state today-empty"><span aria-hidden="true">🍽️</span><p>Aún no hay alimentos registrados.</p><small>Explora las opciones y agrega lo que comiste.</small></div>';
  };
  window.agregar = n => {
    const a = ALIMENTOS.find(x => x.n === n);
    if (!a) return;
    if (delDia().some(x => x.n === a.n)) {
      notificar(`${a.n} ya está en tu registro de hoy. No se agregó una copia.`);
      return;
    }
    const comida = $("#comida").value;
    const nuevo = { ...a, d: hoyStr(), comida };
    S.log.push(nuevo); guardar(); pintaDia();
    notificar(`${a.n} agregado a tu registro de ${comida.toLocaleLowerCase("es")}.`, "Deshacer", () => {
      const indice = S.log.indexOf(nuevo);
      if (indice >= 0) S.log.splice(indice, 1);
      guardar();
      pintaDia();
      notificar("Se deshizo el alimento agregado.");
    });
  };
  window.quitar = i => {
    const item = document.querySelector(`[data-remove="${i}"]`)?.closest(".today-item");
    if (item) item.classList.add("today-item-removing");
    setTimeout(() => {
      const alimento = S.log[i];
      if (!alimento) return;
      S.log.splice(i, 1);
      guardar(); pintaDia();
      notificar(`${alimento.n} quitado de tu registro.`, "Deshacer", () => {
        S.log.splice(i, 0, alimento);
        guardar();
        pintaDia();
        notificar("Se recuperó el alimento.");
      });
    }, 180);
  };
  $("#categorias").addEventListener("click", e => {
    const button = e.target.closest("[data-category]");
    if (!button) return;
    categoriaSeleccionada.valor = button.dataset.category;
    pintaCategorias(); pintaLista();
  });
  $("#lista").addEventListener("click", e => {
    const button = e.target.closest("[data-food]");
    if (button) window.agregar(ALIMENTOS[Number(button.dataset.food)].n);
  });
  $("#hoy").addEventListener("click", e => {
    const button = e.target.closest("[data-remove]");
    if (button) window.quitar(Number(button.dataset.remove));
  });
  $("#comida").addEventListener("change", () => {
    $("#mealHint").textContent = `Los alimentos que agregues ahora quedarán guardados como ${$("#comida").value.toLocaleLowerCase("es")}.`;
  });
  $("#buscar").oninput = pintaLista;
  $("#escanear").onclick = () => {
    const b = $("#escanear");
    b.disabled = true;
    b.setAttribute("aria-busy", "true");
    b.textContent = "🔍 Buscando una idea...";
    b.classList.add("scan");
    $("#resultado").textContent = "Preparando una sugerencia de ejemplo...";
    setTimeout(() => {
      const a = ALIMENTOS[Math.floor(Math.random() * ALIMENTOS.length)];
      b.disabled = false;
      b.removeAttribute("aria-busy");
      b.textContent = "📷 Sugerir al azar";
      b.classList.remove("scan");
      const indice = ALIMENTOS.indexOf(a);
      $("#resultado").innerHTML = `<div class="scan-result"><span aria-hidden="true">${a.e}</span><div><strong>Sugerencia de ejemplo: ${a.n}</strong><p>${a.k} kcal aprox. · Confirma que coincida con tu alimento.</p></div><button class="add-food" type="button" data-suggested-food="${indice}">Agregar</button></div>`;
    }, 1800);
  };
  $("#resultado").addEventListener("click", e => {
    const button = e.target.closest("[data-suggested-food]");
    if (button) {
      window.agregar(ALIMENTOS[Number(button.dataset.suggestedFood)].n);
      $("#resultado").textContent = "";
    }
  });
  pintaCategorias(); pintaLista(); pintaDia();
}

/* ---------- INFORMACIÓN ---------- */
if (pagina === "informacion") {
  menu();
  const temas = [
    { id: "equilibrio", icono: "🥗", nombre: "Plato variado", titulo: "Variedad que se adapta a ti", texto: "Combinar distintos alimentos a lo largo del día puede ayudarte a disfrutar de sabores y nutrientes variados. No hace falta que cada comida sea perfecta.", ideas: ["Incluye frutas o verduras cuando tengas disponibles.", "Combina diferentes grupos de alimentos según tus gustos y costumbres.", "Registra lo que comas sin juzgarte: el objetivo es observar, no calificar."] },
    { id: "hidratacion", icono: "💧", nombre: "Hidratación", titulo: "Escucha tus señales de sed", texto: "Las necesidades de líquidos varían según la persona, el clima y la actividad. El contador de vasos es una referencia flexible, no una meta médica universal.", ideas: ["Ten agua a mano y bebe a lo largo del día según tu sed.", "Frutas, sopas y otras bebidas también aportan líquidos.", "Si un profesional te indicó una pauta específica, sigue esa recomendación."] },
    { id: "porciones", icono: "🍽️", nombre: "Porciones", titulo: "Encuentra una cantidad que te siente bien", texto: "El apetito y las porciones pueden cambiar día a día. Come con calma y considera tus señales de hambre y saciedad, sin necesidad de medirlo todo.", ideas: ["Sirve una porción inicial y añade más si sigues con hambre.", "Ajusta las cantidades a tu rutina, preferencias y necesidades.", "Los valores de la aplicación son aproximados y dependen de la preparación."] },
    { id: "habitos", icono: "🌱", nombre: "Hábitos", titulo: "Los cambios pequeños también cuentan", texto: "Los hábitos sostenibles suelen construirse poco a poco. Elige acciones realistas que puedas repetir y adapta el plan cuando tu día cambie.", ideas: ["Piensa en una acción sencilla para hoy, no en cambiarlo todo.", "Organiza una colación o comida que disfrutes si te resulta útil.", "Descansar y disfrutar tus comidas también forman parte del bienestar."] }
  ];
  const pintaTema = id => {
    const tema = temas.find(x => x.id === id);
    $("#topicTabs").innerHTML = temas.map(x =>
      `<button class="topic-tab ${x.id === tema.id ? "active" : ""}" type="button" data-topic="${x.id}" aria-pressed="${x.id === tema.id}"><span aria-hidden="true">${x.icono}</span>${x.nombre}</button>`).join("");
    $("#topicContent").innerHTML = `<span class="topic-icon" aria-hidden="true">${tema.icono}</span><div><p class="page-eyebrow">${tema.nombre.toLocaleUpperCase("es")}</p><h3>${tema.titulo}</h3><p>${tema.texto}</p><ul>${tema.ideas.map(idea => `<li>${idea}</li>`).join("")}</ul></div>`;
  };
  const consejosMeta = {
    mantener: "Busca una rutina de comidas que te resulte cómoda y sostenible. Observa cómo te sientes y prioriza variedad, sin tomar el número de la aplicación como una obligación.",
    bajar: "Si este objetivo es adecuado para ti, enfócate en hábitos sostenibles y comidas que te satisfagan. Evita restricciones extremas; un profesional puede ayudarte a definir un plan seguro.",
    subir: "Si este objetivo es adecuado para ti, puedes conversar con un profesional sobre formas de cubrir tus necesidades y elegir comidas que disfrutes. El registro es solo una referencia."
  };
  const sexoInfo = $("#sexoInfo");
  sexoInfo.value = S.user.sexo || "";
  $("#sexoInfoHint").textContent = S.user.sexo
    ? "Esta selección cambia el coeficiente de la ecuación usada para estimar la referencia."
    : "Tu perfil aún no tiene esta selección; se conserva el cálculo anterior hasta que elijas una opción.";
  sexoInfo.addEventListener("change", () => {
    if (!sexoInfo.value) return;
    S.user.sexo = sexoInfo.value;
    guardar();
    $("#sexoInfoHint").textContent = "Esta selección cambia el coeficiente de la ecuación usada para estimar la referencia.";
    notificar("Selección guardada. La referencia se actualizará en el inicio.");
  });
  const metaInfo = $("#metaInfo");
  metaInfo.value = S.user.meta;
  $("#goalTip").textContent = consejosMeta[metaInfo.value];
  metaInfo.addEventListener("change", () => {
    S.user.meta = metaInfo.value;
    guardar();
    $("#goalTip").textContent = consejosMeta[metaInfo.value];
    notificar("Objetivo actualizado. Tu referencia diaria también se ajustará.");
  });
  $("#topicTabs").addEventListener("click", e => {
    const button = e.target.closest("[data-topic]");
    if (button) pintaTema(button.dataset.topic);
  });
  pintaTema(temas[0].id);
}