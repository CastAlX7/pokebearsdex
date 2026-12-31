// Copia este archivo como POKEMON/<tu carpeta>/datos.js y rellénalo.
// De cada Pokémon solo son obligatorios id, dex, nombre y tipos: si falta otro
// campo, su sección no aparece. Este archivo no se carga en la web.
registrarFamilia({
  nombre: "Línea de Nuevo",
  concepto: "...",                    // opcional: texto común a toda la familia
  shiny: "...",                       // opcional: cómo cambia el variocolor en la familia
  pokemon: [
    {
      id: "nuevo",                    // único, en minúsculas y sin espacios
      dex: 4,                         // número de Pokédex
      nombre: "Nuevo",                // debe coincidir con los archivos:
                                      //   IMAGENES/Nuevo macho.webp, Nuevo macho Shiny.webp,
                                      //   Nuevo hembra.webp, Nuevo hembra Shiny.webp
                                      //   AUDIOS/Nuevo.mp3
      generos: ["macho", "hembra"],   // [] si no tiene género: usa "Nuevo.webp" y "Nuevo Shiny.webp"
      tipos: ["planta", "dragon"],    // claves de la lista TIPOS (sin tildes)
      categoria: "...", altura: "1,0 m", peso: "10,0 kg",
      habilidad: { nombre: "...", texto: "..." },
      evolucionaDe: { id: "anterior", metodo: "Nivel 16", detalle: "de día" },
      intro: "...",                   // [[id]] crea un enlace a otra ficha
      biologia: [{ titulo: "...", parrafos: ["...", "..."] }],
      genero: { texto: "...", macho: "...", hembra: "..." },
      entradas: [{ version: "...", texto: "..." }],
      stats: { ps: 50, ataque: 50, defensa: 50, atEsp: 50, defEsp: 50, velocidad: 50 },
      rol: "...", shiny: "...",
      firma: { nombre: "...", tipo: "planta", categoria: "Físico", potencia: 90, precision: 100, pp: 10, texto: "..." },
      movimientos: [["Nv. 1", "Placaje", "normal", "Físico", 40, 100, 35]]
    },
    // Añade aquí el resto de etapas, con otro bloque { ... },
  ]
});
