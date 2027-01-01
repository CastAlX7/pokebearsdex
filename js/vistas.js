"use strict";
/* =====================================================================
   VISTAS
   ===================================================================== */
/* ---------- Carrusel de la portada ----------
   Al cargar la página se barajan las familias con banner y se muestran las
   primeras (CONFIG.carrusel.maximo). Si un banner no se puede cargar, su
   familia se descarta y entra la siguiente. */
const carrusel = { cola: null, actual: 0, reloj: 0 };

function barajar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function pintarCarrusel() {
  const caja = $("#carrusel");
  if (!caja) return;
  clearTimeout(carrusel.reloj);
  carrusel.cola ||= barajar(familiasConBanner());
  const lineas = carrusel.cola.slice(0, CONFIG.carrusel.maximo), n = lineas.length;
  if (!n) { caja.innerHTML = ""; return; }
  carrusel.actual %= n;
  const flecha = (dir, texto, d) => `<button class="car-flecha ${dir}" aria-label="${texto}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
  caja.innerHTML = `<section class="carrusel${n > 1 ? "" : " unico"}" aria-roledescription="carrusel" aria-label="Líneas destacadas">
    <div class="car-visor">${lineas.map((l, i) => {
      const etapas = familia(POKEMON_DATABASE.find(p => p.linea === l.carpeta));
      return `<div class="diapo" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${n}: ${attr(l.nombre)}">
        <div class="diapo-texto"><h2>${l.bannerTitulo || l.nombre}</h2>
          <p class="lema">${l.bannerDescripcion || l.concepto || enlacesPlano(etapas[0].intro || "")}</p>
          <div class="etapas">${etapas.map(p => `<a class="boton" href="#/pokemon/${p.id}">${p.nombre}</a>`).join("")}</div></div>
        <img class="diapo-arte" data-src="${codificar(l.carpeta + "/IMAGENES/" + l.banner)}" alt="${attr("Ilustración de la " + l.nombre.replace(/^Línea/, "línea"))}" width="1600" height="800" draggable="false" decoding="async">
      </div>`; }).join("")}</div>
    ${n > 1 ? `${flecha("ant", "Línea anterior", "M15 4l-8 8 8 8")}${flecha("sig", "Línea siguiente", "M9 4l8 8-8 8")}
    <div class="car-puntos">${lineas.map(l => `<button aria-label="Mostrar ${attr(l.nombre)}"></button>`).join("")}</div>` : ""}
  </section>`;
  iniciarCarrusel($(".carrusel", caja), lineas);
}

function iniciarCarrusel(raiz, lineas) {
  const visor = $(".car-visor", raiz), diapos = $$(".diapo", raiz), puntos = $$(".car-puntos button", raiz), n = diapos.length;
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const indice = i => (i + n) % n;
  let animaciones = [], encima = false, foco = false, arrastre = null;

  const cargar = i => { const im = $("img", diapos[indice(i)]); if (!im.src) im.src = im.dataset.src; };
  $$("img", raiz).forEach((im, i) => im.addEventListener("error", () => {
    if (!raiz.isConnected) return;
    console.error(`[${lineas[i].carpeta}] No se encontró IMAGENES/${lineas[i].banner}`);
    carrusel.cola = carrusel.cola.filter(l => l !== lineas[i]);
    if (i < carrusel.actual) carrusel.actual--;
    pintarCarrusel();
  }));

  // Deja visible solo la diapositiva actual
  function reposo() {
    animaciones.forEach(a => a.cancel()); animaciones = [];
    diapos.forEach((d, i) => { d.style.transform = ""; d.classList.toggle("activa", i === carrusel.actual); d.inert = i !== carrusel.actual; });
    puntos.forEach((b, i) => b.toggleAttribute("aria-current", i === carrusel.actual));
    [0, 1, -1].forEach(d => cargar(carrusel.actual + d));
  }
  function programar() {
    clearTimeout(carrusel.reloj);
    if (n < 2 || encima || foco || arrastre || document.hidden || sinMovimiento.matches) return;
    carrusel.reloj = setTimeout(() => { if (raiz.isConnected) mover(1); }, CONFIG.carrusel.segundos * 1000);
  }
  function animar(el, desde, hasta) {
    const a = el.animate([{ transform: `translateX(${desde}px)` }, { transform: `translateX(${hasta}px)` }],
      { duration: sinMovimiento.matches ? 0 : 650, easing: "cubic-bezier(.22,.7,.2,1)", fill: "both" });
    animaciones.push(a); return a;
  }
  // sentido 1: la nueva entra por la derecha y todo se desliza a la izquierda
  function mover(sentido, destino = indice(carrusel.actual + sentido), dx = 0) {
    if (n < 2 || destino === carrusel.actual) return;
    reposo();
    const ancho = visor.clientWidth, sale = diapos[carrusel.actual], entra = diapos[destino];
    cargar(destino);
    entra.classList.add("activa");
    animar(sale, dx, -sentido * ancho);
    animar(entra, dx + sentido * ancho, 0).onfinish = reposo;
    carrusel.actual = destino;
    puntos.forEach((b, i) => b.toggleAttribute("aria-current", i === destino));
    programar();
  }

  if (n > 1) {
    $(".ant", raiz).addEventListener("click", () => mover(-1));
    $(".sig", raiz).addEventListener("click", () => mover(1));
    puntos.forEach((b, i) => b.addEventListener("click", () => mover(i > carrusel.actual ? 1 : -1, i)));

    raiz.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { encima = true; programar(); } });
    raiz.addEventListener("pointerleave", () => { encima = false; programar(); });
    raiz.addEventListener("focusin", e => { foco = e.target.matches(":focus-visible"); programar(); });
    raiz.addEventListener("focusout", () => { foco = false; programar(); });
    document.addEventListener("visibilitychange", function alCambiar() {
      raiz.isConnected ? programar() : document.removeEventListener("visibilitychange", alCambiar);
    });

    // Deslizamiento táctil: la diapositiva sigue al dedo
    visor.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse" || !e.isPrimary) return;
      arrastre = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, activo: false };
      programar();
    });
    visor.addEventListener("pointermove", e => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const dx = e.clientX - arrastre.x;
      if (!arrastre.activo) {
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - arrastre.y)) return;
        arrastre.activo = true; visor.setPointerCapture(e.pointerId); reposo();
      }
      arrastre.dx = dx;
      const s = dx < 0 ? 1 : -1, vecina = diapos[indice(carrusel.actual + s)];
      diapos.forEach((d, i) => d.classList.toggle("activa", i === carrusel.actual || d === vecina));
      diapos[carrusel.actual].style.transform = `translateX(${dx}px)`;
      vecina.style.transform = `translateX(${dx + s * visor.clientWidth}px)`;
    });
    const soltar = e => {
      if (!arrastre || e.pointerId !== arrastre.id) return;
      const { dx, activo, t } = arrastre, s = dx < 0 ? 1 : -1;
      arrastre = null;
      if (activo) {
        const rapido = Math.abs(dx) / Math.max(1, e.timeStamp - t) > .45;
        if (e.type === "pointerup" && (rapido || Math.abs(dx) > visor.clientWidth * .2)) mover(s, undefined, dx);
        else {
          animar(diapos[indice(carrusel.actual + s)], dx + s * visor.clientWidth, s * visor.clientWidth);
          animar(diapos[carrusel.actual], dx, 0).onfinish = reposo;
        }
      }
      programar();
    };
    visor.addEventListener("pointerup", soltar);
    visor.addEventListener("pointercancel", soltar);

    // Desplazamiento horizontal con panel táctil o rueda: un gesto, un avance
    let ultimaRueda = 0;
    visor.addEventListener("wheel", e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const nuevoGesto = e.timeStamp - ultimaRueda > 180;
      ultimaRueda = e.timeStamp;
      if (nuevoGesto) mover(e.deltaX > 0 ? 1 : -1);
    }, { passive: false });
  }
  reposo();
  programar();
}

function vistaPortada() {
  const presentes = Object.keys(TIPOS).filter(t => POKEMON_DATABASE.some(p => p.tipos.includes(t)));
  if (estado.tipo && !presentes.includes(estado.tipo)) presentes.push(estado.tipo);
  document.title = CONFIG.nombreWiki + ", la enciclopedia de la Pokédex regional";
  main.innerHTML = `
  <h1 class="oculto-visual">${CONFIG.nombreWiki}, Pokédex regional</h1>
  <div id="carrusel"></div>
  <div class="greca" aria-hidden="true"></div>
  <div class="indice-cab" id="indice">
    <h2>Pokédex regional</h2><p id="cuenta" aria-live="polite"></p>
    <label class="oculto-visual" for="buscaIndice">Buscar por nombre, tipo o número</label>
    <input class="buscador" id="buscaIndice" data-buscar type="search" placeholder="Nombre, tipo o número" autocomplete="off" value="${attr(estado.consulta)}">
  </div>
  <div class="filtros" role="group" aria-label="Filtrar por tipo">
    <a class="tipo" style="--t:#3d424f" href="#/pokedex" ${estado.tipo ? "" : 'aria-current="true"'}>Todos</a>
    ${presentes.map(t => chip(t).replace("<a ", `<a ${estado.tipo === t ? 'aria-current="true"' : ""} `)).join("")}
  </div>
  <div class="rejilla" id="rejilla"></div>`;
  pintarCarrusel();
  pintarRejilla();
}

function vistaTipos() {
  const ks = Object.keys(TIPOS);
  document.title = "Tabla de tipos | " + CONFIG.nombreWiki;
  main.innerHTML = `<div class="art-titulo"><h1>Tabla de tipos</h1></div>
  <p>Cada fila es el tipo del ataque y cada columna, el tipo del Pokémon que lo recibe. Las casillas vacías indican daño normal.</p>
  <div class="tabla-caja" tabindex="0" role="region" aria-label="Tabla de tipos"><table class="matriz"><thead><tr><th scope="col">Ataque</th>${ks.map(t => `<th scope="col">${chipFijo(t)}</th>`).join("")}</tr></thead>
  <tbody>${ks.map(a => `<tr><th scope="row">${chipFijo(a)}</th>${ks.map(d => { const m = multiplicador(a, [d]); return m === 1 ? "<td></td>" : `<td class="${m === 2 ? "x2" : m ? "x05" : "x0"}">${mult(m)}</td>`; }).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function vistaNoEncontrada() {
  document.title = "Página no encontrada | " + CONFIG.nombreWiki;
  main.innerHTML = `<div class="art-titulo"><h1>Esta ficha no existe</h1></div><p>Puede que el Pokémon aún no esté registrado. <a href="#/pokedex">Vuelve a la Pokédex</a> para ver los disponibles.</p>`;
}

/* ---------- Secciones del artículo: [id, título, contenido] ---------- */
const parrafos = a => a.map(t => `<p>${enlaces(t)}</p>`).join("");

function secciones(p) {
  const fam = familia(p), linea = LINEAS[p.linea], s = [];
  if (p.intro) s.push(["introduccion", "Introducción", `<p class="lema">${enlaces(p.intro)}</p>${linea && linea.concepto ? `<p>${linea.concepto}</p>` : ""}`]);
  if (p.biologia) s.push(["biologia", "Biología y comportamiento", p.biologia.map(b => `<h3>${b.titulo}</h3>${parrafos(b.parrafos)}`).join("")]);
  if (p.genero) s.push(["genero", "Diferencias de género", `<p>${enlaces(p.genero.texto)}</p>
    <div class="generos">${generosDe(p).map(g => `<figure><div class="losa">${img(p, g, false, `${p.nombre} ${g}`)}</div><figcaption><b class="${g[0]}">${g === "macho" ? "♂ Macho" : "♀ Hembra"}</b>${p.genero[g] || ""}</figcaption></figure>`).join("")}</div>`]);
  if (fam.length > 1) s.push(["evolucion", "Línea evolutiva", evolucion(p, fam)]);
  if (p.entradas) s.push(["entradas", "Entradas de Pokédex", `<dl class="entradas">${p.entradas.map(e => `<div><dt>${e.version}</dt><dd>${e.texto}</dd></div>`).join("")}</dl>`]);
  s.push(["eficacia", "Eficacia de tipos", eficacia(p)]);
  if (p.stats) s.push(["estadisticas", "Estadísticas base", estadisticas(p)]);
  if (p.firma || p.movimientos) s.push(["movimientos", "Movimientos característicos", movimientos(p)]);
  s.push(["galeria", "Galería", galeria(p, fam, linea)]);
  return s;
}

function evolucion(p, fam) {
  const cols = [];
  fam.forEach(q => (cols[profundidad(q)] ||= []).push(q));
  return `<div class="conmutador evo-color" role="group" aria-label="Color de la línea evolutiva"><button data-shiny="0">Normal</button><button data-shiny="1">Shiny ✨</button></div>
  <div class="evo-caja"><div class="evo">${cols.filter(Boolean).map(col => `<div class="evo-col">${col.map(q => `<div class="evo-paso">
    ${q.evolucionaDe ? `<div class="requisito"><svg viewBox="0 0 26 16" aria-hidden="true"><path d="M1 8h22M16 2l7 6-7 6"/></svg><b>${q.evolucionaDe.metodo}</b>${q.evolucionaDe.detalle || ""}</div>` : ""}
    <a class="evo-tarjeta" href="#/pokemon/${q.id}" ${q.id === p.id ? 'aria-current="page"' : ""}><div class="losa">${img(q, primerGenero(q), estado.shiny, "", `loading="lazy" data-evo="${q.id}"`)}</div><div class="pie"><strong>${q.nombre}</strong><div class="tipos">${q.tipos.map(chipFijo).join("")}</div></div></a></div>`).join("")}</div>`).join("")}</div></div>`;
}

function eficacia(p) {
  const grupos = {};
  Object.keys(TIPOS).forEach(t => (grupos[multiplicador(t, p.tipos)] ||= []).push(t));
  const info = [[4, "Muy débil", "#ff7d6b"], [2, "Débil", "#f59a76"], [1, "Daño normal", "#e8e5de"], [.5, "Resistente", "#86cf9a"], [.25, "Muy resistente", "#6fdcb4"], [0, "Inmune", "#a3b8c6"]];
  return `<p>Daño que recibe ${p.nombre} según el tipo del ataque, sin contar habilidades ni objetos.</p><div class="eficacia">${info.filter(([m]) => grupos[m]).map(([m, n, c]) =>
    `<div><span><b class="mult" style="--c:${c}">×${mult(m)}</b> ${n}</span><div class="tipos">${grupos[m].map(chip).join("")}</div></div>`).join("")}</div>`;
}

function estadisticas(p) {
  const base = p.mega && p.evolucionaDe && porId(p.evolucionaDe.id), suma = o => STATS.reduce((t, [k]) => t + o[k], 0);
  const color = v => v < 60 ? "#d9705f" : v < 80 ? "#d99a4e" : v < 100 ? "#cdbb58" : v < 130 ? "#74b884" : "#8f8bf0";
  const dif = d => `<td class="n ${d > 0 ? "sube" : d < 0 ? "baja" : ""}">${d > 0 ? "+" + d : d < 0 ? "−" + -d : "="}</td>`;
  const rango = (k, v) => k === "ps" ? [2 * v + 110, 2 * v + 204] : [Math.floor((2 * v + 5) * .9), Math.floor((2 * v + 99) * 1.1)];
  const hay = base && base.stats;
  return `${p.rol ? `<p>${enlaces(p.rol)}</p>` : ""}<div class="tabla-caja"><table class="stats espera">
  <thead><tr><th scope="col">Estadística</th><th scope="col" class="n">Base</th>${hay ? `<th scope="col" class="n">Cambio</th>` : ""}<th scope="col"><span class="oculto-visual">Barra</span></th><th scope="col" class="n rango">Rango a nivel 100</th></tr></thead>
  <tbody>${STATS.map(([k, n]) => { const v = p.stats[k], [a, b] = rango(k, v); return `<tr><th scope="row">${n}</th><td class="n"><b>${v}</b></td>${hay ? dif(v - base.stats[k]) : ""}<td class="barra-celda"><div class="barra"><i style="--w:${Math.min(100, v / 1.8)}%;--c:${color(v)}"></i></div></td><td class="n rango">${a} a ${b}</td></tr>`; }).join("")}</tbody>
  <tfoot><tr><th scope="row">Total</th><td class="n">${suma(p.stats)}</td>${hay ? dif(suma(p.stats) - suma(base.stats)) : ""}<td></td><td class="rango"></td></tr></tfoot></table></div>`;
}

function movimientos(p) {
  const f = p.firma, v = x => x ?? "—";
  return (f ? `<div class="firma"><div class="firma-cab"><h3>${f.nombre}</h3>${chip(f.tipo)}${f.corte ? '<span class="corte">Corte</span>' : ""}</div><p>${f.texto}</p>
    <dl><div><dt>Categoría</dt><dd>${f.categoria}</dd></div><div><dt>Potencia</dt><dd>${v(f.potencia)}</dd></div><div><dt>Precisión</dt><dd>${v(f.precision)}</dd></div><div><dt>PP</dt><dd>${v(f.pp)}</dd></div></dl></div>` : "")
  + (p.movimientos ? `<div class="tabla-caja" tabindex="0" role="region" aria-label="Movimientos de ${attr(p.nombre)}"><table><thead><tr><th scope="col">Se aprende</th><th scope="col">Movimiento</th><th scope="col">Tipo</th><th scope="col">Categoría</th><th scope="col" class="n">Potencia</th><th scope="col" class="n">Precisión</th><th scope="col" class="n">PP</th></tr></thead>
    <tbody>${p.movimientos.map(([nv, n, t, c, po, pr, pp, corte]) => `<tr><td>${nv}</td><td><b>${n}</b>${corte ? '<span class="corte">Corte</span>' : ""}</td><td>${chip(t)}</td><td>${c}</td><td class="n">${v(po)}</td><td class="n">${v(pr)}</td><td class="n">${v(pp)}</td></tr>`).join("")}</tbody></table></div>` : "");
}

const rotulo = (g, s) => [g === "macho" ? "♂ Macho" : g === "hembra" ? "♀ Hembra" : "", s ? "Shiny ✨" : g ? "" : "Normal"].filter(Boolean).join(", ");
function galeria(p, fam, linea) {
  const vars = q => (generosDe(q).length ? generosDe(q) : [""]).flatMap(g => [[g, false], [g, true]]);
  return `${linea && linea.shiny ? `<p>${linea.shiny}</p>` : ""}${p.shiny ? `<p>${p.shiny}</p>` : ""}` + fam.map(q => `<h3>${q.nombre}</h3><div class="galeria">${vars(q).map(([g, s]) =>
    `<button data-ampliar="${attr(archivo(q, g, s))}" data-texto="${attr(q.nombre + ", " + rotulo(g, s))}"><span class="losa">${img(q, g, s, `${q.nombre} ${g}${s ? " variocolor" : ""}`)}</span><span class="rotulo">${rotulo(g, s)}</span></button>`).join("")}</div>`).join("");
}

function infobox(p, fam) {
  const gs = generosDe(p), hijos = POKEMON_DATABASE.filter(q => q.evolucionaDe && q.evolucionaDe.id === p.id);
  const enl = q => `<a href="#/pokemon/${q.id}">${q.nombre}</a>`;
  const previo = p.evolucionaDe && porId(p.evolucionaDe.id);
  const filas = [
    ["Categoría", p.categoria], [p.tipos.length > 1 ? "Tipos" : "Tipo", `<div class="tipos">${p.tipos.map(chip).join("")}</div>`],
    ["Habilidad", p.habilidad && `<b>${p.habilidad.nombre}</b><br>${p.habilidad.texto}`],
    ["Altura", p.altura], ["Peso", p.peso],
    [p.mega || p.gigamax ? "Forma base" : "Evoluciona de", previo && enl(previo)],
    ["Evoluciona a", hijos.filter(q => !q.mega && !q.gigamax).map(enl).join(", ")],
    ["Megaevolución", hijos.filter(q => q.mega).map(enl).join(", ")],
    ["Forma Gigamax", hijos.filter(q => q.gigamax).map(enl).join(", ")],
    ["Movimiento característico", p.firma && p.firma.nombre]
  ].filter(f => f[1]);
  return `<aside class="infobox ${estado.shiny ? "shiny" : ""}" id="infobox" aria-label="Ficha de ${attr(p.nombre)}">
    ${fam.length > 1 ? `<nav class="ib-tabs" aria-label="Etapas en la ficha">${pestanas(p, fam)}</nav>` : ""}
    <div class="ib-cab"><strong>${p.nombre}</strong><span>${num(p)}</span></div>
    <button class="losa ib-arte" id="arte" aria-label="Ampliar imagen">${img(p, estado.genero, estado.shiny, "", 'id="arteImg" class="cargando"')}</button>
    <p class="ib-leyenda" id="leyenda" aria-live="polite"></p>
    <div class="conmutadores">
      <div class="conmutador" role="group" aria-label="Color"><button data-shiny="0">Normal</button><button data-shiny="1">Shiny ✨</button></div>
      ${gs.length > 1 ? `<div class="conmutador" role="group" aria-label="Género"><button data-genero="macho">♂ Macho</button><button data-genero="hembra">♀ Hembra</button></div>` : ""}
    </div>
    <div class="grito" id="grito"><button id="botonGrito" aria-label="Reproducir el grito de ${attr(p.nombre)}"><svg class="play" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2l13 8-13 8z"/></svg><svg class="pausa" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 3h4v14H4zM12 3h4v14h-4z"/></svg></button><div class="onda" id="onda" aria-hidden="true"></div><span class="tiempo" id="tiempo">Grito</span></div>
    <dl class="ficha">${filas.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>
  </aside>`;
}
const pestanas = (p, fam) => fam.map(q => `<a href="#/pokemon/${q.id}" ${q.id === p.id ? 'aria-current="page"' : ""}>${q.nombre}</a>`).join("");

function vistaPokemon(p) {
  const fam = familia(p), gs = generosDe(p);
  if (!gs.includes(estado.genero)) estado.genero = gs[0] || "";
  const secs = secciones(p);
  document.title = `${p.nombre} | ${CONFIG.nombreWiki}`;
  main.innerHTML = `<article class="articulo">
    <div class="migas"><a href="#/pokedex">Pokédex regional</a> › ${LINEAS[p.linea] ? LINEAS[p.linea].nombre + " › " : ""}${p.nombre}</div>
    <div class="art-titulo"><h1>${p.nombre}</h1><span>${num(p)}${p.categoria ? ", " + p.categoria : ""}</span></div>
    ${fam.length > 1 ? `<nav class="etapas-barra" aria-label="Etapas de la línea evolutiva">${pestanas(p, fam)}</nav>` : ""}
    ${infobox(p, fam)}
    ${secs.map(([id, t, h], i) => `<section id="${id}"><h2>${t}</h2>${h}</section>${i === 0 ? `<nav class="contenido" aria-label="Contenido"><h2>Contenido</h2><ol>${secs.map(([a, b]) => `<li><a href="#/pokemon/${p.id}/${a}">${b}</a></li>`).join("")}</ol></nav>` : ""}`).join("")}
  </article>`;
  actualizarArte(p, true);
  prepararGrito(p);
  // Precarga las variantes para que el cambio sea instantáneo
  setTimeout(() => { if (estado.actual === p.id) gs.forEach(g => [false, true].forEach(s => { new Image().src = rutaImg(archivo(p, g, s), extBuena); })); }, 900);
  const tabla = $(".stats");
  if (tabla) {
    const ob = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { tabla.classList.remove("espera"); ob.disconnect(); } }, { threshold: .25 });
    ob.observe(tabla);
  }
}

function actualizarArte(p, inicial) {
  const el = $("#arteImg"), base = archivo(p, estado.genero, estado.shiny);
  if (!inicial && el.dataset.base !== base) { el.classList.add("cargando"); ponerImagen(el, base); }
  // La línea evolutiva sigue el mismo selector Normal / Shiny que la ficha
  if (!inicial) $$("[data-evo]").forEach(i => {
    const q = porId(i.dataset.evo), b = archivo(q, primerGenero(q), estado.shiny);
    if (i.dataset.base !== b) { i.classList.add("cargando"); ponerImagen(i, b); }
  });
  el.alt = `${p.nombre} ${estado.genero}${estado.shiny ? " variocolor" : ""}`;
  $("#leyenda").textContent = `${p.nombre}${estado.genero ? " " + estado.genero : ""}, ${estado.shiny ? "variocolor" : "color normal"}`;
  $("#infobox").classList.toggle("shiny", estado.shiny);
  $$("[data-shiny]").forEach(b => b.setAttribute("aria-pressed", (b.dataset.shiny === "1") === estado.shiny));
  $$("[data-genero]").forEach(b => b.setAttribute("aria-pressed", b.dataset.genero === estado.genero));
}
