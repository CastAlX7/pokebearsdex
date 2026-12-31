"use strict";
/* =====================================================================
   TIPOS: color y eficacia ofensiva (x2, x0,5 y x0)
   ===================================================================== */
const TIPOS = {
  normal:   { n:"Normal",    c:"#6b6b5b", x2:"", x05:"roca acero", x0:"fantasma" },
  fuego:    { n:"Fuego",     c:"#b84a16", x2:"planta hielo bicho acero", x05:"fuego agua roca dragon", x0:"" },
  agua:     { n:"Agua",      c:"#2c66b8", x2:"fuego tierra roca", x05:"agua planta dragon", x0:"" },
  electrico:{ n:"Eléctrico", c:"#866600", x2:"agua volador", x05:"electrico planta dragon", x0:"tierra" },
  planta:   { n:"Planta",    c:"#38752b", x2:"agua tierra roca", x05:"fuego planta veneno volador bicho dragon acero", x0:"" },
  hielo:    { n:"Hielo",     c:"#26757d", x2:"planta tierra volador dragon", x05:"fuego agua hielo acero", x0:"" },
  lucha:    { n:"Lucha",     c:"#a32b27", x2:"normal hielo roca siniestro acero", x05:"veneno volador psiquico bicho hada", x0:"fantasma" },
  veneno:   { n:"Veneno",    c:"#8b3a8e", x2:"planta hada", x05:"veneno tierra roca fantasma", x0:"acero" },
  tierra:   { n:"Tierra",    c:"#855f24", x2:"fuego electrico veneno roca acero", x05:"planta bicho", x0:"volador" },
  volador:  { n:"Volador",   c:"#566aad", x2:"planta lucha bicho", x05:"electrico roca acero", x0:"" },
  psiquico: { n:"Psíquico",  c:"#bf325d", x2:"lucha veneno", x05:"psiquico acero", x0:"siniestro" },
  bicho:    { n:"Bicho",     c:"#5f6e11", x2:"planta psiquico siniestro", x05:"fuego lucha veneno volador fantasma acero hada", x0:"" },
  roca:     { n:"Roca",      c:"#75652b", x2:"fuego hielo volador bicho", x05:"lucha tierra acero", x0:"" },
  fantasma: { n:"Fantasma",  c:"#6b4a94", x2:"psiquico fantasma", x05:"siniestro", x0:"normal" },
  dragon:   { n:"Dragón",    c:"#5436c9", x2:"dragon", x05:"acero", x0:"hada" },
  siniestro:{ n:"Siniestro", c:"#57463a", x2:"psiquico fantasma", x05:"lucha siniestro hada", x0:"" },
  acero:    { n:"Acero",     c:"#4a6d80", x2:"hielo roca hada", x05:"fuego agua electrico acero", x0:"" },
  hada:     { n:"Hada",      c:"#b03e78", x2:"lucha dragon siniestro", x05:"fuego veneno acero", x0:"" }
};
for (const t of Object.values(TIPOS)) for (const k of ["x2","x05","x0"]) t[k] = t[k].split(" ").filter(Boolean);

const STATS = [["ps","PS"],["ataque","Ataque"],["defensa","Defensa"],["atEsp","At. Esp."],["defEsp","Def. Esp."],["velocidad","Velocidad"]];
