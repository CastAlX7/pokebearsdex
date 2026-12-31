"use strict";
// Lee archivos datos.js igual que la web y devuelve su contenido en JSON.
// Lo usa agregar_linea.py: node leer_familias.js <raíz del proyecto> <datos.js> [<datos.js> ...]
const fs = require("fs"), path = require("path"), vm = require("vm");
const [raiz, ...archivos] = process.argv.slice(2);
const leer = f => fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "");

const TIPOS = vm.runInNewContext(leer(path.join(raiz, "js", "tipos.js")) + "\n;TIPOS", {}, { timeout: 5000 });
const carpetas = vm.runInNewContext(leer(path.join(raiz, "POKEMON", "familias.js")) + "\n;FAMILIAS", {}, { timeout: 5000 });

const familias = archivos.map(archivo => {
  const bloques = [];
  try {
    vm.runInNewContext(leer(archivo), { registrarFamilia: f => bloques.push(f) }, { timeout: 5000 });
    if (bloques.length !== 1) throw new Error(`debe tener un solo registrarFamilia({...}) y tiene ${bloques.length}`);
    return { archivo, familia: bloques[0] };
  } catch (e) {
    const linea = String(e.stack).match(/evalmachine\.<anonymous>:(\d+)/);
    return { archivo, error: e.message + (linea ? ` (línea ${linea[1]})` : "") };
  }
});
process.stdout.write(JSON.stringify({ tipos: Object.keys(TIPOS), carpetas, familias }));
