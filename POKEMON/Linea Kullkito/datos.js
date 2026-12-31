registrarFamilia({
  nombre: "Línea de Kullkito",
  banner: "banner-kullkito.webp",
  bannerTitulo: "Vigías Ancestrales entre Dos Mundos",
  bannerDescripcion: "Cuervos místicos que custodian la frontera entre Kay Pacha y Uku Pacha, liderados por el colosal Mega-Apukuru y su cristal de resonancia ancestral.",
  concepto: "La línea de Kullkito es nativa de la región, no una forma regional, y está inspirada en los cuervos y en la cosmología andina de Kay Pacha, el mundo terrenal, y Uku Pacha, el inframundo. Sus miembros son orgullosos, de temperamento fuerte y fáciles de enfadar, pero profundamente leales, a su manera, hacia los entrenadores que demuestran respeto y valía.",
  shiny: "En toda la línea, el variocolor cambia el plumaje a blanco o tonos níveos y plateados, con los detalles y la energía en rojo sangre o carmesí y los ojos de color violeta eléctrico.",
  pokemon: [
    {
      id: "kullkito", dex: 1, nombre: "Kullkito",
      generos: ["macho", "hembra"],
      tipos: ["fantasma"],
      categoria: "Pokémon Cría Espectral", altura: "0,3 m", peso: "1,2 kg",
      habilidad: { nombre: "Insomnio", texto: "Impide que se quede dormido." },
      intro: "Kullkito es un Pokémon de tipo Fantasma, primera etapa de su línea evolutiva. Es una cría de cuervo espectral, pequeña, gruñona y de mirada penetrante, que evoluciona a [[qillqay]] al alcanzar el nivel 24 durante la noche.",
      biologia: [
        { titulo: "Hábitat y temperamento", parrafos: [
          "Habita en zonas altas y ruinas andinas envueltas en neblina, donde su cuerpo humeante se confunde con el paisaje. Aunque es pequeño, posee un orgullo feroz y no tolera que lo traten como a una cría indefensa.",
          "Cuando se molesta, exhala volutas de humo frío por el pico. Como se enfada con facilidad, ese vaho suele ser la primera señal de que hay un Kullkito cerca." ] },
        { titulo: "Folclore y clanes", parrafos: [
          "Kullkito todavía no ocupa un lugar en la jerarquía de los clanes. Esa búsqueda empieza cuando evoluciona a [[qillqay]] y culmina con el duelo que todo [[apukuru]] debe ganar para ser aceptado.",
          "Su carácter difícil esconde una lealtad profunda: acompaña, a su manera, al entrenador que le demuestra respeto y valía." ] }
      ],
      genero: {
        texto: "Machos y hembras de Kullkito tienen el mismo aspecto. El dimorfismo sexual marcado de la línea comienza al evolucionar a [[qillqay]].",
        macho: "Cuerpo redondo cubierto de humo violáceo, sin rasgos propios del sexo.",
        hembra: "Idéntica al macho en tamaño, color y forma."
      },
      entradas: [
        { version: "Kay Pacha", texto: "Vive entre ruinas cubiertas de neblina. Si alguien lo mira con lástima por su tamaño, responde con un bufido de humo helado." },
        { version: "Uku Pacha", texto: "Su mirada penetrante incomoda incluso a Pokémon mucho mayores. Nunca aparta los ojos primero: su orgullo se lo impide." }
      ],
      stats: { ps: 45, ataque: 55, defensa: 40, atEsp: 65, defEsp: 45, velocidad: 55 },
      rol: "Es frágil, como corresponde a una primera etapa, y destaca sobre todo en el Ataque Especial.",
      shiny: "Kullkito es la excepción de la línea: su forma variocolor es blanca y plateada, pero sus ojos son completamente negros.",
      movimientos: [
        ["Nv. 1", "Picotazo", "volador", "Físico", 35, 100, 35],
        ["Nv. 1", "Impresionar", "fantasma", "Físico", 30, 100, 15],
        ["Nv. 8", "Niebla", "hielo", "Estado", null, null, 30],
        ["Nv. 13", "Rayo Confuso", "fantasma", "Estado", null, 100, 10],
        ["Nv. 19", "Infortunio", "fantasma", "Especial", 65, 100, 10]
      ]
    },
    {
      id: "qillqay", dex: 2, nombre: "Qillqay",
      generos: ["macho", "hembra"],
      tipos: ["fantasma", "hada"],
      categoria: "Pokémon Runa Rebelde", altura: "0,9 m", peso: "9,5 kg",
      habilidad: { nombre: "Tenacidad", texto: "Aumenta mucho su Ataque Especial cuando un rival le baja alguna característica." },
      evolucionaDe: { id: "kullkito", metodo: "Nivel 24", detalle: "durante la noche" },
      intro: "Qillqay es un Pokémon de tipo Fantasma / Hada, evolución de [[kullkito]]. Es la etapa juvenil de la línea, rebelde y egocéntrica, y evoluciona a [[apukuru]] a partir del nivel 42.",
      biologia: [
        { titulo: "Una etapa de individualidad", parrafos: [
          "Al evolucionar desarrolla un fuerte sentido de individualidad y cada ejemplar elige su propio camino. Algunos prefieren la soledad para entrenar y aspirar a convertirse en futuros Líderes Ancestrales. Otros emprenden viajes para buscar pareja y formar linaje." ] },
        { titulo: "Folclore y clanes", parrafos: [
          "Canaliza una energía mística que mezcla el folclore oscuro con destellos feéricos. Esa energía se manifiesta en las chispas y los símbolos luminosos que flotan alrededor de sus alas.",
          "Todavía no pertenece a ningún clan por derecho propio. Tanto quien entrena a solas como quien viaja se prepara, a su manera, para el lugar que ocupará cuando sea un [[apukuru]]." ] }
      ],
      genero: {
        texto: "Qillqay es la primera etapa en la que machos y hembras se distinguen a simple vista.",
        macho: "Plumas de la cresta más largas y afiladas hacia atrás.",
        hembra: "Runas feéricas brillantes en el collar del pecho y plumas de la cola más curvadas."
      },
      entradas: [
        { version: "Kay Pacha", texto: "Convencido de que nadie está a su altura, algunos se aíslan durante largas temporadas para entrenar y llegar a ser Líderes Ancestrales." },
        { version: "Uku Pacha", texto: "Cuando bate las alas, su energía deja en el aire destellos feéricos. Muchos viajan muy lejos en busca de pareja con la que fundar un linaje." }
      ],
      stats: { ps: 62, ataque: 75, defensa: 55, atEsp: 90, defEsp: 63, velocidad: 75 },
      rol: "Gana el tipo Hada, y con él la inmunidad a los ataques de tipo Dragón, además de una mejora notable en Ataque Especial y Velocidad.",
      shiny: "Qillqay variocolor tiene el cuerpo blanco, las llamas y el collar en carmesí y los ojos de color violeta eléctrico.",
      movimientos: [
        ["Evolución", "Viento Feérico", "hada", "Especial", 40, 100, 30],
        ["Nv. 28", "Garra Umbría", "fantasma", "Físico", 70, 100, 15],
        ["Nv. 32", "Mal de Ojo", "normal", "Estado", null, null, 5],
        ["Nv. 36", "Bola Sombra", "fantasma", "Especial", 80, 100, 15],
        ["Nv. 40", "Brillo Mágico", "hada", "Especial", 80, 100, 10]
      ]
    },
    {
      id: "apukuru", dex: 3, nombre: "Apukuru",
      generos: ["macho", "hembra"],
      tipos: ["fantasma", "hada"],
      categoria: "Pokémon Oráculo", altura: "1,7 m", peso: "38,0 kg",
      habilidad: { nombre: "Presión", texto: "Hace que el rival gaste más PP al usar sus movimientos contra él." },
      evolucionaDe: { id: "qillqay", metodo: "Nivel 42", detalle: "en contacto con Obsidiana Espectral o tras superar un combate de extrema exigencia" },
      intro: "Apukuru es un Pokémon de tipo Fantasma / Hada, evolución de [[qillqay]] y etapa final de la línea. Es un cuervo místico de gran porte, seis ojos y presencia imponente, capaz de megaevolucionar a [[mega-apukuru]] mediante la megapiedra Apukurita o resonando con su cristal interno.",
      biologia: [
        { titulo: "El duelo del clan", parrafos: [
          "Para ser aceptado dentro de la jerarquía de un clan, todo Apukuru debe retar y vencer en duelo al guerrero o guerrera más fuerte del grupo. Nadie hereda su posición: se gana en combate." ] },
        { titulo: "Obsidiana Espectral", parrafos: [
          "Sus lágrimas o garras mudadas cristalizan en Obsidiana Espectral, un mineral sagrado utilizado por los chamanes andinos. El contacto con este mineral es también una de las formas en que [[qillqay]] alcanza su última etapa." ] },
        { titulo: "Entre dos mundos", parrafos: [
          "Tiene la capacidad de rasgar el espacio para abrir grietas entre el mundo terrenal, Kay Pacha, y el inframundo, Uku Pacha. De esas grietas extrae la energía ancestral de su movimiento característico, Fisura del Oráculo." ] }
      ],
      genero: {
        texto: "Las diferencias se concentran en el pecho y la cola.",
        macho: "Collar de plumas en el pecho muy erizado y puntiagudo, con aspecto guerrero.",
        hembra: "Plumaje pectoral más liso y plumas ceremoniales más largas y estilizadas en la cola."
      },
      entradas: [
        { version: "Kay Pacha", texto: "Para entrar en un clan debe derrotar en duelo a su miembro más fuerte. Sus garras mudadas se convierten en un cristal sagrado para los chamanes." },
        { version: "Uku Pacha", texto: "Rasga el espacio con sus alas y abre grietas hacia el inframundo. Se dice que sus seis ojos vigilan los dos mundos al mismo tiempo." }
      ],
      stats: { ps: 80, ataque: 95, defensa: 75, atEsp: 115, defEsp: 80, velocidad: 90 },
      rol: "Es un atacante especial rápido, con un Ataque suficiente para combinar ambas categorías.",
      shiny: "Apukuru variocolor tiene el plumaje níveo, las alas y el collar en rojo sangre y los seis ojos de color violeta eléctrico.",
      firma: { nombre: "Fisura del Oráculo", tipo: "fantasma", categoria: "Especial", potencia: 100, precision: 95, pp: 10,
        texto: "Canaliza energía ancestral desde una grieta dimensional para golpear al rival." },
      movimientos: [
        ["Evolución", "Fisura del Oráculo", "fantasma", "Especial", 100, 95, 10],
        ["Nv. 46", "Golpe Bajo", "siniestro", "Físico", 70, 100, 5],
        ["Nv. 51", "Tajo Umbrío", "siniestro", "Físico", 70, 100, 15, true],
        ["Nv. 57", "Fuerza Lunar", "hada", "Especial", 95, 100, 15],
        ["Nv. 63", "Danza Espada", "normal", "Estado", null, null, 20]
      ]
    },
    {
      id: "mega-apukuru", dex: 3, nombre: "Mega-Apukuru", mega: true,
      generos: ["macho", "hembra"],
      tipos: ["acero", "hada"],
      categoria: "Pokémon Oráculo", altura: "2,1 m", peso: "142,0 kg",
      habilidad: { nombre: "Cortante", texto: "Potencia los ataques basados en cortes y cuchillas." },
      evolucionaDe: { id: "apukuru", metodo: "Apukurita", detalle: "o resonando con su cristal interno" },
      intro: "Mega-Apukuru es la megaevolución de [[apukuru]], de tipo Acero / Hada. Pierde el tipo Fantasma al recubrirse de una armadura ancestral metálica, conserva los seis ojos y se alcanza mediante la megapiedra Apukurita o resonando con su cristal interno.",
      biologia: [
        { titulo: "Protector Supremo del Clan", parrafos: [
          "En lugar de actuar como un simple combatiente de primera línea, asume el rol sagrado de Protector Supremo del Clan y defiende el territorio ancestral con un poder colosal. Puede ser tanto macho como hembra." ] },
        { titulo: "Guardián Dimensional", parrafos: [
          "Donde [[apukuru]] abre grietas, Mega-Apukuru las cierra. Como Guardián Dimensional, sella las fisuras descontroladas entre planos para mantener separados Kay Pacha y Uku Pacha.",
          "Las plumas de sus alas se han convertido en cuchillas de metal con el filo iluminado, y de sus seis ojos brotan llamas." ] }
      ],
      genero: {
        texto: "La armadura cubre los rasgos de la etapa anterior, así que la diferencia más clara está en la cresta.",
        macho: "Cresta metálica central más alta y prominente.",
        hembra: "Cresta más corta y compacta."
      },
      entradas: [
        { version: "Kay Pacha", texto: "Una armadura ancestral recubre su cuerpo. Los clanes lo reconocen como su Protector Supremo y le confían la defensa del territorio." },
        { version: "Uku Pacha", texto: "Patrulla la frontera entre los planos y sella cada fisura fuera de control. Sus alas cortan incluso el espacio." }
      ],
      stats: { ps: 80, ataque: 165, defensa: 110, atEsp: 90, defEsp: 90, velocidad: 100 },
      rol: "Es un atacante físico devastador. Su habilidad Cortante potencia los ataques de corte y cuchilla, incluido Tajo Dimensional, y su tipo Acero / Hada le da inmunidad a Dragón y Veneno.",
      shiny: "Las llamas oculares de Mega-Apukuru variocolor invierten su degradado: pasan de violeta eléctrico en la base a rojo carmesí en las puntas. La armadura es plateada, con los filos en carmesí.",
      firma: { nombre: "Tajo Dimensional", tipo: "acero", categoria: "Físico", potencia: 95, precision: 100, pp: 10, corte: true,
        texto: "Un corte devastador que desgarra el espacio. Recibe la bonificación de la habilidad Cortante." },
      movimientos: [
        ["Mega", "Tajo Dimensional", "acero", "Físico", 95, 100, 10, true],
        ["Heredado", "Carantoña", "hada", "Físico", 90, 90, 10],
        ["Heredado", "Tajo Umbrío", "siniestro", "Físico", 70, 100, 15, true],
        ["Heredado", "Garra Umbría", "fantasma", "Físico", 70, 100, 15],
        ["Heredado", "Golpe Bajo", "siniestro", "Físico", 70, 100, 5],
        ["Heredado", "Danza Espada", "normal", "Estado", null, null, 20]
      ]
    }
  ]
});
