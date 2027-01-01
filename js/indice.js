"use strict";
/* =====================================================================
   ESTADO, ÍNDICE Y BUSCADOR
   ===================================================================== */
const estado = { consulta: "", tipo: null, actual: null, genero: "macho", shiny: false };
const main = $("#contenido");

function filtrar(conTipo) {
  const palabras = limpio(estado.consulta).split(/[\s/]+/).filter(Boolean);
  return POKEMON_DATABASE.filter(p => {
    if (conTipo && estado.tipo && !p.tipos.includes(estado.tipo)) return false;
    const texto = limpio([p.nombre, String(p.dex).padStart(3, "0"), p.categoria || "", p.mega ? "mega" : "", p.gigamax ? "gigamax" : "", ...p.tipos.map(t => TIPOS[t].n)].join(" "));
    return palabras.every(w => texto.includes(w));
  }).sort((a, b) => a.dex - b.dex);
}
const numerosBloqueados = n => {
  const ultimo = Math.max(0, ...POKEMON_DATABASE.map(p => p.dex));
  return Array.from({ length: n }, (_, i) => num({ dex: ultimo + 1 + i }));
};
const primerGenero = p => generosDe(p)[0];

function pintarLista() {
  const r = filtrar(false);
  $("#lista").innerHTML = r.map(p => `<li><a href="#/pokemon/${p.id}" ${estado.actual === p.id ? 'aria-current="page"' : ""}>
    <span class="mini">${img(p, primerGenero(p), false, "")}</span>
    <span>${p.nombre}<span class="puntos">${p.tipos.map(t => TIPOS[t].n).join(" / ")}</span></span>
    <span class="num">${String(p.dex).padStart(3, "0")}</span></a></li>`).join("")
    + (estado.consulta
      ? (r.length ? "" : `<li class="puntos">Ningún Pokémon coincide con la búsqueda.</li>`)
      : numerosBloqueados(Math.min(4, CONFIG.espaciosBloqueados)).map(n => `<li class="bloq"><span class="mini"></span><span>Próximamente</span><span class="num">${n.slice(4)}</span></li>`).join(""));
}
function pintarRejilla() {
  const caja = $("#rejilla"); if (!caja) return;
  const r = filtrar(true), filtrando = estado.consulta || estado.tipo;
  $("#cuenta").textContent = r.length + (r.length === 1 ? " ficha" : " fichas");
  caja.innerHTML = r.map(p => `<a class="tarjeta" href="#/pokemon/${p.id}">
      <div class="losa">${img(p, primerGenero(p), false, "")}</div>
      <div class="pie"><span class="num">${num(p)}${p.mega ? ", megaevolución" : p.gigamax ? ", forma Gigamax" : ""}</span><h3>${p.nombre}</h3><div class="tipos">${p.tipos.map(chipFijo).join("")}</div></div></a>`).join("")
    + (filtrando
      ? (r.length ? "" : `<div class="vacio">Ningún Pokémon coincide con la búsqueda. Prueba con otro nombre o <a href="#/pokedex" data-limpiar>muestra todos</a>.</div>`)
      : numerosBloqueados(CONFIG.espaciosBloqueados).map(n => `<div class="tarjeta bloq"><div class="hueco"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 1h6v4h4v4h4v6h-4v4h-4v4H9v-4H5v-4H1V9h4V5h4z"/></svg></div><div class="pie"><span class="num">${n}, próximamente</span><h3>Registro bloqueado</h3></div></div>`).join(""));
}
document.addEventListener("input", e => {
  if (!e.target.matches("[data-buscar]")) return;
  estado.consulta = e.target.value;
  $$("[data-buscar]").forEach(i => { if (i !== e.target) i.value = estado.consulta; });
  pintarLista(); pintarRejilla();
});
