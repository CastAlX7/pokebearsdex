"use strict";
/* =====================================================================
   CONFIGURACIÓN GENERAL
   ===================================================================== */
const CONFIG = {
  nombreWiki: "PokeBearsDex",            // Nombre de la web: cámbialo cuando quieras
  // Los archivos de cada familia van en su propia carpeta:
  //   ./POKEMON/<carpeta de la familia>/datos.js, IMAGENES/ y AUDIOS/
  carpetaPokemon: "./POKEMON/",
  // Se prueban en este orden. La primera es la que usan tus archivos.
  extImagen: ["webp", "jpeg", "png", "jpg"],
  extAudio: ["mp3", "wav", "ogg"],
  espaciosBloqueados: 8,            // Casillas "Próximamente" tras el último registro
  carrusel: {                       // Banners de la portada
    maximo: 5,                      // cuántas familias se eligen al azar en cada carga
    segundos: 7                     // tiempo entre avances automáticos
  }
};
