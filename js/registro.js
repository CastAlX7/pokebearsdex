"use strict";
/* =====================================================================
   REGISTRO DE FAMILIAS
   Carga POKEMON/<carpeta>/datos.js de cada carpeta de POKEMON/familias.js
   y reúne todos los Pokémon en POKEMON_DATABASE. No hace falta editarlo.
   ===================================================================== */
const LINEAS = {};             // carpeta -> { nombre, carpeta, concepto, shiny }
const POKEMON_DATABASE = [];   // todos los Pokémon de todas las familias

function registrarFamilia({ pokemon = [], ...familia }) {
  const carpeta = document.currentScript.dataset.carpeta;
  LINEAS[carpeta] = { nombre: carpeta, ...familia, carpeta };
  for (const p of pokemon) {
    const fallos = [];
    if (!p.id) fallos.push("falta id");
    else if (POKEMON_DATABASE.some(q => q.id === p.id)) fallos.push(`el id "${p.id}" ya existe`);
    if (!p.nombre) fallos.push("falta nombre");
    if (!Number.isInteger(p.dex)) fallos.push("dex debe ser un número");
    if (!Array.isArray(p.tipos) || !p.tipos.length) fallos.push("falta tipos");
    else p.tipos.filter(t => !TIPOS[t]).forEach(t => fallos.push(`el tipo "${t}" no existe (escríbelo en minúsculas y sin tildes)`));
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
