"use strict";
/* =====================================================================
   REGISTRO DE FAMILIAS
   Carga POKEMON/<carpeta>/datos.js de cada carpeta de POKEMON/familias.js
   y reúne todos los Pokémon en POKEMON_DATABASE. No hace falta editarlo.
   ===================================================================== */
const LINEAS = {};             // carpeta -> { nombre, carpeta, concepto, shiny, banner, bannerTitulo, bannerDescripcion }
const POKEMON_DATABASE = [];   // todos los Pokémon de todas las familias

// Acepta los tipos con tildes o mayúsculas: "Eléctrico" se guarda como "electrico"
function normalizarTipos(p) {
  const q = { ...p }, tipo = t => limpio(String(t));
  if (Array.isArray(p.tipos)) q.tipos = p.tipos.map(tipo);
  if (p.firma) q.firma = { ...p.firma, tipo: tipo(p.firma.tipo) };
  if (p.movimientos) q.movimientos = p.movimientos.map(([nivel, nombre, t, ...resto]) => [nivel, nombre, tipo(t), ...resto]);
  return q;
}
const tiposUsados = p => [...new Set([...(p.tipos || []), ...(p.firma ? [p.firma.tipo] : []), ...(p.movimientos || []).map(m => m[2])])];

// Solo cuentan como banner los archivos "banner-*.webp" de la carpeta IMAGENES
const esBanner = nombre => typeof nombre === "string" && /^banner-[^\/\\]+\.webp$/.test(nombre);
const familiasConBanner = () => Object.values(LINEAS).filter(l => esBanner(l.banner) && POKEMON_DATABASE.some(p => p.linea === l.carpeta));

function registrarFamilia({ pokemon = [], ...familia }) {
  const carpeta = document.currentScript.dataset.carpeta;
  LINEAS[carpeta] = { nombre: carpeta, ...familia, carpeta };
  if (familia.banner && !esBanner(familia.banner)) console.error(`[${carpeta}] Banner ignorado: "${familia.banner}" debe empezar por "banner-" y terminar en ".webp"`);
  for (const original of pokemon) {
    const p = normalizarTipos(original), fallos = [];
    if (!p.id) fallos.push("falta id");
    else if (POKEMON_DATABASE.some(q => q.id === p.id)) fallos.push(`el id "${p.id}" ya existe`);
    if (!p.nombre) fallos.push("falta nombre");
    if (!Number.isInteger(p.dex)) fallos.push("dex debe ser un número");
    if (!Array.isArray(p.tipos) || !p.tipos.length) fallos.push("falta tipos");
    tiposUsados(p).filter(t => !TIPOS[t]).forEach(t => fallos.push(`el tipo "${t}" no existe`));
    if (fallos.length) console.error(`[${carpeta}] No se registró ${p.nombre || p.id || "un Pokémon"}: ${fallos.join("; ")}`);
    else POKEMON_DATABASE.push({ ...p, linea: carpeta });
  }
}

// Una familia con errores no impide que se carguen las demás
function cargarFamilias(carpetas) {
  return Promise.all(carpetas.map(carpeta => new Promise(listo => {
    const s = document.createElement("script");
    s.src = CONFIG.carpetaPokemon + encodeURIComponent(carpeta) + "/datos.js";
    s.dataset.carpeta = carpeta;
    s.async = false;           // conserva el orden de familias.js
    s.onload = listo;
    s.onerror = () => { console.error(`No se encontró POKEMON/${carpeta}/datos.js`); listo(); };
    document.head.append(s);
  })));
}
