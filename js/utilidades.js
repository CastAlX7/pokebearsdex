"use strict";
/* =====================================================================
   UTILIDADES E IMÁGENES
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const porId = id => POKEMON_DATABASE.find(p => p.id === id);
const num = p => "N.º " + String(p.dex).padStart(3, "0");
const limpio = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const enlaces = t => t.replace(/\[\[([^\]]+)\]\]/g, (m, id) => porId(id) ? `<a href="#/pokemon/${id}">${porId(id).nombre}</a>` : id);
const enlacesPlano = t => t.replace(/\[\[([^\]]+)\]\]/g, (m, id) => porId(id) ? porId(id).nombre : id);
const chip = t => `<a class="tipo" style="--t:${TIPOS[t].c}" href="#/tipo/${t}">${TIPOS[t].n}</a>`;
const chipFijo = t => `<span class="tipo" style="--t:${TIPOS[t].c}">${TIPOS[t].n}</span>`;
const generosDe = p => p.generos || ["macho", "hembra"];
const mult = v => ({ 0.5: "½", 0.25: "¼" }[v] || String(v));

function multiplicador(ataque, defensas) {
  const t = TIPOS[ataque];
  return defensas.reduce((m, d) => m * (t.x2.includes(d) ? 2 : t.x05.includes(d) ? .5 : t.x0.includes(d) ? 0 : 1), 1);
}
function familia(p) {
  if (!p.linea) return [p];
  return POKEMON_DATABASE.filter(q => q.linea === p.linea).sort((a, b) => profundidad(a) - profundidad(b));
}
function profundidad(p, vistos = 0) {
  const previo = p.evolucionaDe && porId(p.evolucionaDe.id);
  return previo && vistos < 9 ? 1 + profundidad(previo, vistos + 1) : 0;
}

/* ---------- Imágenes con extensión alternativa ---------- */
let extBuena = CONFIG.extImagen[0];
const carpetaDe = p => (LINEAS[p.linea] && LINEAS[p.linea].carpeta) || p.nombre;
const codificar = ruta => CONFIG.carpetaPokemon + ruta.split("/").map(encodeURIComponent).join("/");
const archivo = (p, genero, shiny) => carpetaDe(p) + "/IMAGENES/" + p.nombre + (genero ? " " + genero : "") + (shiny ? " Shiny" : "");
const rutaImg = (base, ext) => codificar(base) + "." + ext;
const SIN_IMAGEN = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><path fill="#a9a5b5" d="M125 110h50v35h35v35h35v50h-35v35h-35v35h-50v-35H90v-35H55v-50h35v-35h35z"/><text x="150" y="345" text-anchor="middle" font-family="sans-serif" font-size="19" fill="#4a4654">Imagen no disponible</text></svg>');
const img = (p, g, s, alt, extra = 'loading="lazy"') => {
  const base = archivo(p, g, s);
  return `<img src="${rutaImg(base, extBuena)}" data-base="${attr(base)}" alt="${attr(alt)}" decoding="async" ${extra}>`;
};
function ponerImagen(el, base) {
  el.dataset.base = base; delete el.dataset.probadas;
  el.src = rutaImg(base, extBuena);
}
// Si una imagen falla, prueba el resto de extensiones con el mismo nombre
document.addEventListener("error", e => {
  const el = e.target;
  if (!(el instanceof HTMLImageElement) || !el.dataset.base) return;
  const actual = el.src.split(".").pop();
  const probadas = new Set((el.dataset.probadas || "").split(" ").filter(Boolean)).add(actual);
  el.dataset.probadas = [...probadas].join(" ");
  const siguiente = CONFIG.extImagen.find(x => !probadas.has(x));
  if (siguiente) el.src = rutaImg(el.dataset.base, siguiente);
  else { delete el.dataset.base; el.src = SIN_IMAGEN; }
}, true);
document.addEventListener("load", e => {
  const el = e.target;
  if (!(el instanceof HTMLImageElement)) return;
  el.classList.remove("cargando");
  if (el.dataset.base) extBuena = el.src.split(".").pop();
}, true);
