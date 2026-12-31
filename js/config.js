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
  destacado: "mega-apukuru"         // id del Pokémon que aparece en la portada
};
