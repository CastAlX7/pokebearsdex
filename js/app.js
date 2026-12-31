"use strict";
/* =====================================================================
   NAVEGACIÓN, EVENTOS Y ARRANQUE
   ===================================================================== */
const irASeccion = id => { const s = document.getElementById(id); if (s) s.scrollIntoView(); };
const subir = y => window.scrollTo({ top: y || 0, behavior: "instant" });

function seccionVisible() {
  let r = null;
  $$(".articulo section").forEach(s => { if (s.getBoundingClientRect().top < 180) r = s.id; });
  return r;
}
function navegar(primera) {
  const [ruta = "", id, sec] = location.hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
  const antes = porId(estado.actual);
  cerrarMenu();
  if (ruta === "pokemon") {
    const p = porId(id);
    if (p && estado.actual === id) { sec ? irASeccion(sec) : window.scrollTo({ top: 0 }); return; }
    pararGrito();
    if (!p) { estado.actual = null; vistaNoEncontrada(); subir(); }
    else {
      // Al cambiar de etapa se conserva la sección que se estaba leyendo
      const mantener = antes && antes.linea && antes.linea === p.linea && !sec ? seccionVisible() : null;
      const y = window.scrollY;
      estado.actual = id; vistaPokemon(p);
      const destino = sec || (mantener && mantener !== "introduccion" ? mantener : null);
      const el = destino && document.getElementById(destino);
      el ? el.scrollIntoView({ behavior: "instant" }) : subir(mantener ? y : 0);
    }
  } else {
    pararGrito();
    estado.actual = null;
    if (ruta === "tipos") { vistaTipos(); subir(); }
    else if (ruta === "" || ruta === "pokedex" || (ruta === "tipo" && TIPOS[id])) {
      estado.tipo = ruta === "tipo" ? id : null;
      vistaPortada();
      ruta ? $("#indice").scrollIntoView({ behavior: "instant" }) : subir();
    } else { vistaNoEncontrada(); subir(); }
  }
  $$("[data-nav]").forEach(a => a.toggleAttribute("aria-current", a.dataset.nav === "tipos" ? ruta === "tipos" : ruta !== "tipos" && ruta !== ""));
  pintarLista();
  if (!primera) main.focus({ preventScroll: true });
}
function cerrarMenu() { $("#lateral").classList.remove("abierto"); $("#abreMenu").setAttribute("aria-expanded", "false"); }
function ampliar(base, texto) {
  const v = $("#visorImg"); v.removeAttribute("src"); ponerImagen(v, base); v.alt = texto;
  $("#visorTexto").textContent = texto; $("#visor").showModal();
}

document.addEventListener("click", e => {
  const t = e.target, p = porId(estado.actual), b = t.closest("button"), a = t.closest("a");
  if (a) {
    if (a.classList.contains("saltar")) { e.preventDefault(); main.focus(); return; }
    if (a.hasAttribute("data-limpiar")) { estado.consulta = ""; $$("[data-buscar]").forEach(i => i.value = ""); pintarLista(); pintarRejilla(); }
    if (a.getAttribute("href") === location.hash) { e.preventDefault(); navegar(); }
    return;
  }
  if (b) {
    if (b.id === "abreMenu") { const ab = $("#lateral").classList.toggle("abierto"); b.setAttribute("aria-expanded", ab); return; }
    if (b.id === "azar") { const o = POKEMON_DATABASE.filter(q => q.id !== estado.actual); if (o.length) location.hash = "#/pokemon/" + o[Math.floor(Math.random() * o.length)].id; return; }
    if (b.dataset.shiny) { estado.shiny = b.dataset.shiny === "1"; actualizarArte(p); }
    else if (b.dataset.genero) { estado.genero = b.dataset.genero; actualizarArte(p); }
    else if (b.id === "arte") ampliar(archivo(p, estado.genero, estado.shiny), $("#leyenda").textContent);
    else if (b.dataset.ampliar) ampliar(b.dataset.ampliar, b.dataset.texto);
    else if (b.id === "botonGrito" && audio) audio.paused ? audio.play().catch(() => {}) : audio.pause();
    return;
  }
  if (t.id === "visor") t.close();
  if (!t.closest("#lateral")) cerrarMenu();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarMenu(); });
window.addEventListener("hashchange", () => navegar());

$("#marca").textContent = CONFIG.nombreWiki;
cargarFamilias(FAMILIAS).then(() => navegar(true));
