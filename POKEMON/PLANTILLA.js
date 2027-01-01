// Copia este archivo como POKEMON/<tu carpeta>/datos.js y rellénalo.
// De cada Pokémon solo son obligatorios id, dex, nombre y tipos: si falta otro
// campo, su sección no aparece. Este archivo no se carga en la web.
registrarFamilia({
  nombre: "Línea de Nuevo",
  // banner: "banner-nuevo.webp",     // opcional: IMAGENES/banner-nuevo.webp (apaisada, de 16:9 a 21:9, con bordes oscuros). Sin él no sale en el carrusel
  // bannerTitulo: "...",             // opcional: título del carrusel; si falta se usa el nombre
  // bannerDescripcion: "...",        // opcional: texto del carrusel; si falta se usa el concepto
  concepto: "...",                    // opcional: texto común a toda la familia
  shiny: "...",                       // opcional: cómo cambia el variocolor en la familia
  pokemon: [
    {
      id: "nuevo",                    // único, en minúsculas y sin espacios
      dex: 4,                         // número de Pokédex
      // mega: true,                  // opcional: es una megaevolución (usa el número de su forma base)
      // gigamax: true,               // opcional: es una forma Gigamax (usa el número de su forma base)
      nombre: "Nuevo",                // debe coincidir con los archivos:
                                      //   IMAGENES/Nuevo macho.webp, Nuevo macho Shiny.webp,
                                      //   Nuevo hembra.webp, Nuevo hembra Shiny.webp
                                      //   AUDIOS/Nuevo.mp3
      generos: ["macho", "hembra"],   // [] si no tiene género: usa "Nuevo.webp" y "Nuevo Shiny.webp"
      tipos: ["planta", "dragon"],    // uno o dos tipos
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
