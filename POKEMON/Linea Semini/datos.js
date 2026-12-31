registrarFamilia({
    nombre: "Línea de Semini",
    banner: "banner-semini.webp",
    bannerTitulo: "La Maldición Nocturna de las Chacras",
    bannerDescripcion: "Ocultos como inocentes mazorcas durante el día, los Semini trepan los cultivos al caer la noche mientras los Cobby sobrevuelan los maizales para vengar a su especie.",
    concepto: "La línea de Semini es una especie de tipo Bicho / Fantasma nativa de los campos de cultivo andinos, inspirada en el choclo y el maíz morado peruano. Engañan a los agricultores camuflándose como mazorcas reales para alimentarse de noche; debido a su apetito voraz, los machos acaparan la mayor parte del alimento y son los únicos capaces de alcanzar su forma adulta.",
    shiny: "En toda la línea, el variocolor adopta los colores del maíz morado peruano: los granos se vuelven de un púrpura intenso y brillante, las hojas de panca adquieren un tono dorado seco y los fuegos fatuos brillan en color turquesa espectral.",
    pokemon: [
        {
            id: "semini", dex: 8, nombre: "Semini",
            generos: ["macho", "hembra"],
            tipos: ["bicho", "fantasma"],
            categoria: "Pokémon Grano", altura: "0,3 m", peso: "2,4 kg",
            habilidad: { nombre: "Enjambre", texto: "Potencia los movimientos de tipo Bicho en un apuro." },
            intro: "Semini es un Pokémon de tipo Bicho / Fantasma, primera etapa de su línea evolutiva. Se camufla entre los maizales haciéndose pasar por una mazorca tierna, y únicamente los machos evolucionan a [[cobby]] al ser expuestos a una Piedra Noche.",
            biologia: [
                {
                    titulo: "Camuflaje y escalada en las chacras", parrafos: [
                        "Durante el día permanece inmóvil entre las plantas de maíz, envuelto en sus propias hojas verdes para engañar a los sembradores. Al caer la noche despierta y utiliza las hojas de su base como pequeñas patas para trepar por los tallos y devorar las mazorcas más tiernas.",
                        "Los machos son mucho más glotones y se sacian acaparando la mayor parte de la cosecha, dejando menos alimento para las hembras. Por esa razón, solo los machos acumulan la energía necesaria para evolucionar."
                    ]
                },
                {
                    titulo: "El ciclo subterráneo de los granos", parrafos: [
                        "Al completar su ciclo vital, los granos que conforman el cuerpo de un [[cobby]] adulto se desprenden y caen sobre la tierra removida de las cosechas. Los agricultores los confunden con semillas de maíz reales, pero en realidad son huevos que absorben el calor del suelo hasta eclosionar en nuevos Semini."
                    ]
                }
            ],
            genero: {
                texto: "Machos y hembras se distinguen por los filamentos de su cabeza, pero solo los machos pueden evolucionar a [[cobby]].",
                macho: "Posee tres filamentos largos y ondulados en la cabeza; es el único sexo capaz de evolucionar.",
                hembra: "Presenta dos filamentos cortos y curvados hacia los lados; permanece en esta etapa toda su vida."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Se hace pasar por un choclo tierno para engañar a los sembradores. Por la noche usa sus hojas como patas para trepar las plantas y devorar mazorcas." },
                { version: "Uku Pacha", texto: "Los machos comen sin descanso y dejan sin alimento a las hembras. Solo ellos reúnen la fuerza espectral para evolucionar con una Piedra Noche." }
            ],
            stats: { ps: 45, ataque: 55, defensa: 50, atEsp: 45, defEsp: 50, velocidad: 35 },
            rol: "Larva resistente de inicio con buena cobertura defensiva gracias a su combinación Bicho / Fantasma, aunque lenta.",
            shiny: "Semini variocolor cambia sus granos amarillos por un tono púrpura intenso como el maíz morado, vuelve doradas sus hojas de panca y tiñe sus llamas espectrales de turquesa.",
            movimientos: [
                ["Nv. 1", "Disparo Demora", "bicho", "Estado", null, 95, 40],
                ["Nv. 1", "Impresionar", "fantasma", "Físico", 30, 100, 15],
                ["Nv. 7", "Picadura", "bicho", "Físico", 60, 100, 20],
                ["Nv. 12", "Tinieblas", "fantasma", "Especial", null, 100, 15],
                ["Nv. 18", "Estoicismo", "bicho", "Especial", 50, 100, 20]
            ]
        },
        {
            id: "cobby", dex: 9, nombre: "Cobby",
            generos: ["macho"],
            tipos: ["bicho", "fantasma"],
            categoria: "Pokémon Mazorca", altura: "1,1 m", peso: "18,5 kg",
            habilidad: { nombre: "Cuerpo Maldito", texto: "Puede anular el movimiento usado en su contra." },
            evolucionaDe: { id: "semini", metodo: "Piedra Noche", detalle: "solo machos" },
            intro: "Cobby es un Pokémon de tipo Bicho / Fantasma, forma adulta y evolución exclusiva de los [[semini]] machos mediante una Piedra Noche. Utiliza sus largas hojas marchitas como alas para volar sobre los cultivos.",
            biologia: [
                {
                    titulo: "Vuelo y venganza nocturna", parrafos: [
                        "Aunque conserva la apariencia de una mazorca envejecida, Cobby puede volar con agilidad batiendo las cuatro largas hojas secas que brotan de su base como si fueran alas.",
                        "Guarda un profundo rencor hacia los agricultores que intentan erradicar a los [[semini]] de las chacras. Por las noches sobrevuela los campos en silencio y desciende de golpe para espantar a los sembradores en venganza."
                    ]
                },
                {
                    titulo: "Múltiples ojos y dispersión", parrafos: [
                        "Cada uno de los ojos que asoman entre sus granos oscuros corresponde a una futura cría en gestación. Cuando un Cobby llega al final de su vida, su cuerpo se desmembra y sus granos caen sobre los surcos de cultivo, reiniciando el ciclo de [[semini]] bajo tierra."
                    ]
                }
            ],
            genero: {
                texto: "Cobby es una especie exclusivamente masculina, ya que solo los [[semini]] machos logran evolucionar.",
                macho: "Cuerpo segmentado oscuro con múltiples ojos entre los granos y cuatro hojas largas que usa para volar.",
                hembra: "No existen ejemplares hembra de Cobby."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Usa sus cuatro hojas marchitas como alas para planear sobre las chacras. Espanta sin piedad a los agricultores que dañan a los Semini." },
                { version: "Uku Pacha", texto: "Al morir, sus granos se desprenden y caen en los surcos arados. Los campesinos los siembran creyendo que son maíz, sin saber que son huevos." }
            ],
            stats: { ps: 75, ataque: 95, defensa: 85, atEsp: 80, defEsp: 85, velocidad: 75 },
            rol: "Atacante mixto versátil capaz de volar pese a su aspecto de planta, con gran capacidad para interrumpir al rival gracias a Cuerpo Maldito y sus movimientos de estado.",
            shiny: "Cobby variocolor presenta granos de color púrpura índigo brillante, hojas-alas de tono bronce dorado seco y ojos iluminados en turquesa fantasmal.",
            firma: {
                nombre: "Siembra Espectral", tipo: "fantasma", categoria: "Físico", potencia: 85, precision: 100, pp: 10,
                texto: "Lanza una ráfaga de granos malditos que drenan energía al impactar y dejan sembrado un aura espectral."
            },
            movimientos: [
                ["Evolución", "Siembra Espectral", "fantasma", "Físico", 85, 100, 10],
                ["Nv. 24", "Viento Plata", "bicho", "Especial", 60, 100, 5],
                ["Nv. 30", "Garra Umbría", "fantasma", "Físico", 70, 100, 15],
                ["Nv. 36", "Chupavidas", "bicho", "Físico", 80, 100, 10],
                ["Nv. 42", "Fuego Fatuo", "fuego", "Estado", null, 85, 15],
                ["Nv. 48", "Tijera X", "bicho", "Físico", 80, 100, 15]
            ]
        }
    ]
});
