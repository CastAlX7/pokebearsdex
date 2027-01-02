registrarFamilia({
    nombre: "Línea de Pakô",
    banner: "banner-pako.webp",
    bannerTitulo: "Tres Pañuelos, Tres Destinos de Honor",
    bannerDescripcion: "De cachorros juguetones sin rumbo a guerreros juramentados bajo tres pañuelos históricos: descubre el linaje pug cuyos clanes disputan la supremacía de la región.",
    concepto: "La línea de Pakô es una estirpe exclusivamente masculina de Pokémon caninos inspirada en el perro pug y las tres grandes eras históricas del Perú. Mientras los Pakô solo piensan en jugar, al evolucionar a Pakarius comienzan a forjar sus ideales para elegir una de tres facciones —Incaica, Conquistadora o Virreinal— al equiparse con el pañuelo correspondiente. Sus contrapartes femeninas pertenecen a una línea distinta (Tukîs y Tukiruls), cuyas evoluciones actúan como líderes o complementos dentro de cada clan. Cada manada reúne únicamente a miembros de una misma facción y suele enfrentarse en feroces disputas territoriales contra clanes rivales.",
    shiny: "En toda la línea, el variocolor transforma el pelaje claro (beige dorado en Pakô y Pakarius, o marrón rojizo en Inti-pakarius) en negro carbón con máscara plateada, o invierte el pelaje oscuro de Viceroy-pakarius a gris platino, mientras cada facción adopta una indumentaria real alternativa.",
    pokemon: [
        {
            id: "pako", dex: 16, nombre: "Pakô",
            generos: ["macho"],
            tipos: ["normal"],
            categoria: "Pokémon Cachorro Pug", altura: "0,4 m", peso: "6,5 kg",
            habilidad: { nombre: "Recogida", texto: "Puede encontrar objetos tras ganar un combate." },
            intro: "Pakô es un Pokémon de tipo Normal, primera etapa de su línea evolutiva. Es un cachorro juguetón y despreocupado que aún no define su camino, evolucionando a [[pakarius]] al alcanzar el nivel 18.",
            biologia: [
                {
                    titulo: "Inocencia antes del estandarte", parrafos: [
                        "En esta etapa inicial, los Pakô carecen de la madurez necesaria para preocuparse por las facciones o las guerras de clanes: pasan el día jugando entre ellos sin distinción, luciendo un pañuelo crema limpio y una pequeña marca en forma de rombo en la frente.",
                        "Los estudiosos debaten si cada Pakô nace ya con una naturaleza inquebrantable destinada a una facción o si es el entorno y el trato de su entrenador lo que moldea su futuro."
                    ]
                },
                {
                    titulo: "Linaje exclusivamente masculino", parrafos: [
                        "Todos los ejemplares de Pakô son machos. Las hembras de esta especie pertenecen a una línea evolutiva separada conocida como Tukîs, con la que conviven en armonía antes de que ambos linajes despierten su instinto de clan."
                    ]
                }
            ],
            genero: {
                texto: "Pakô es una especie exclusivamente masculina; las hembras corresponden a la línea de Tukîs.",
                macho: "Pelaje beige dorado con máscara facial gris pardo, marca de rombo en la frente y pañuelo crema limpio.",
                hembra: "No existen ejemplares hembra de Pakô."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Aún no comprende las rivalidades de los adultos y solo busca jugar. Muchos entrenadores creen que el trato que recibe en esta etapa define su futura facción." },
                { version: "Uku Pacha", texto: "La pequeña marca de rombo en su frente y el pañuelo de su cuello cambian de forma conforme madura y empieza a forjar sus propios ideales." }
            ],
            stats: { ps: 50, ataque: 55, defensa: 45, atEsp: 35, defEsp: 40, velocidad: 65 },
            rol: "Cachorro equilibrado de tipo Normal pensado para las primeras rutas, muy útil fuera de combate gracias a Recogida.",
            shiny: "Pakô variocolor cambia su pelaje beige por un tono negro carbón intenso, invierte su máscara y orejas a gris plateado y tiñe su pañuelo de azul celeste pálido.",
            movimientos: [
                ["Nv. 1", "Placaje", "normal", "Físico", 40, 100, 35],
                ["Nv. 1", "Malicioso", "normal", "Estado", null, 100, 30],
                ["Nv. 6", "Ataque Rápido", "normal", "Físico", 40, 100, 30],
                ["Nv. 11", "Mordisco", "siniestro", "Físico", 60, 100, 25],
                ["Nv. 15", "Golpe Roca", "lucha", "Físico", 40, 100, 15]
            ]
        },
        {
            id: "pakarius", dex: 17, nombre: "Pakarius",
            generos: ["macho"],
            tipos: ["normal", "lucha"],
            categoria: "Pokémon Escudero", altura: "0,8 m", peso: "21,0 kg",
            habilidad: { nombre: "Agallas", texto: "Sube su Ataque si sufre un problema de estado." },
            evolucionaDe: { id: "pako", metodo: "Nivel 18", detalle: "" },
            intro: "Pakarius es un Pokémon de tipo Normal / Lucha, evolución de [[pako]]. Desarrolla una musculatura atlética y comienza a reflexionar sobre su futuro, pudiendo evolucionar a partir del nivel 35 a [[inti-pakarius]], [[conquis-pakarius]] o [[viceroy-pakarius]] según el pañuelo que porte en combate.",
            biologia: [
                {
                    titulo: "La encrucijada de los ideales", parrafos: [
                        "Al dejar atrás su etapa de cachorro, Pakarius estira sus extremidades, define su musculatura y adquiere ojos de color gris neutro que reflejan un destino aún abierto. Su pañuelo se desgasta por los duros entrenamientos y la marca de su frente se divide en tres puntas.",
                        "En esta etapa empieza a meditar sobre qué facción quiere representar, entrenando su carácter y aguardando el pañuelo de facción que sellará su evolución definitiva."
                    ]
                }
            ],
            genero: {
                texto: "Pakarius es exclusivamente macho; sus contrapartes femeninas evolucionan a Tukiruls.",
                macho: "Complexión atlética y musculosa, ojos gris neutro, marca frontal de tres puntas y pañuelo desgastado.",
                hembra: "No existen ejemplares hembra de Pakarius."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Entrena sin descanso mientras decide qué camino seguir. El pañuelo deshilachado de su cuello da fe de los combates que ha librado." },
                { version: "Uku Pacha", texto: "Sus ojos grises aún no muestran el color de ninguna facción. Al alcanzar el nivel 35 y ganar un combate portando un pañuelo especial, su destino queda sellado." }
            ],
            stats: { ps: 65, ataque: 85, defensa: 65, atEsp: 45, defEsp: 60, velocidad: 75 },
            rol: "Atacante físico ágil de tipo Normal / Lucha capaz de golpear con gran fuerza gracias a Agallas antes de elegir su especialización final.",
            shiny: "Pakarius variocolor luce pelaje negro carbón con máscara y orejas plateadas, pañuelo blanco ceniza y vendas de color carmesí oscuro en las patas.",
            movimientos: [
                ["Evolución", "Doble Patada", "lucha", "Físico", 30, 100, 30],
                ["Nv. 22", "Demolición", "lucha", "Físico", 75, 100, 15],
                ["Nv. 26", "Avivar", "normal", "Estado", null, null, 30],
                ["Nv. 30", "Derribo", "normal", "Físico", 90, 85, 20],
                ["Nv. 34", "Contoneo", "normal", "Estado", null, 85, 15]
            ]
        },
        {
            id: "inti-pakarius", dex: 18, nombre: "Inti-pakarius",
            generos: ["macho"],
            tipos: ["psíquico", "lucha"],
            categoria: "Pokémon Guerrero Astral", altura: "1,6 m", peso: "72,0 kg",
            habilidad: { nombre: "Justiciero", texto: "Sube su Ataque al recibir un movimiento de tipo Siniestro." },
            evolucionaDe: { id: "pakarius", metodo: "Pañuelo Incaico", detalle: "Nivel 35 + ganar combate" },
            intro: "Inti-pakarius es un Pokémon de tipo Psíquico / Lucha, evolución de [[pakarius]] al ganar un combate equipado con el Pañuelo Incaico a partir del nivel 35. Posee una musculatura colosal y domina los secretos de las estrellas mediante su hacha ceremonial.",
            biologia: [
                {
                    titulo: "Fuerza colosal y sabiduría de las constelaciones", parrafos: [
                        "Únicamente los Pakarius nobles de corazón que anhelan la justicia y la fuerza propia son dignos del Pañuelo Incaico. Al evolucionar, reciben el don de una musculatura colosal combinada con profundos conocimientos de astronomía y magia estelar.",
                        "Se dice que canalizan su hacha de guerra dorada para contactar con los espíritus ancestrales que habitan en las constelaciones. Descendientes de guerreros de un antiguo imperio, viven en guerra constante contra los [[viceroy-pakarius]], quienes intentan saquear las riquezas sagradas que los Inti custodian."
                    ]
                }
            ],
            genero: {
                texto: "Inti-pakarius es exclusivamente masculino y custodia los clanes solares junto a su contraparte femenina.",
                macho: "Musculatura bípeda colosal, corona dorada con plumas rojas y turquesas, pañuelo celeste solar y hacha de guerra dorada.",
                hembra: "No existen ejemplares hembra de Inti-pakarius."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Combina una fuerza física colosal con el dominio mágico de los astros. Canaliza su hacha dorada para invocar la guía de los espíritus ancestrales en las constelaciones." },
                { version: "Uku Pacha", texto: "Antiguos guerreros de un imperio olvidado que custodian tesoros sagrados. Mantienen una guerra eterna contra los Viceroy-pakarius para impedir que saqueen sus reliquias." }
            ],
            stats: { ps: 85, ataque: 105, defensa: 75, atEsp: 100, defEsp: 75, velocidad: 60 },
            rol: "Coloso ofensivo mixto de tipo Psíquico / Lucha que une fuerza bruta y poder astral, ideal para castigar ataques Siniestros con Justiciero.",
            shiny: "Inti-pakarius variocolor oscurece su pelaje a tono carbón, cambia los adornos de oro por platino, tiñe su capa y plumas de verde jade y vuelve violeta su pañuelo.",
            firma: {
                nombre: "Hacha Astral", tipo: "psíquico", categoria: "Físico", potencia: 95, precision: 100, pp: 10,
                texto: "Canaliza el poder de las constelaciones en su hacha dorada y descarga un tajo devastador. Usa el Ataque o Ataque Especial según cuál sea mayor."
            },
            movimientos: [
                ["Evolución", "Hacha Astral", "psíquico", "Físico", 95, 100, 10],
                ["Nv. 38", "Esfera Aural", "lucha", "Especial", 80, null, 20],
                ["Nv. 43", "Psicocorte", "psíquico", "Físico", 70, 100, 20],
                ["Nv. 48", "A Bocajarro", "lucha", "Físico", 120, 100, 5],
                ["Nv. 54", "Paz Mental", "psíquico", "Estado", null, null, 20]
            ]
        },
        {
            id: "conquis-pakarius", dex: 19, nombre: "Conquis-pakarius",
            generos: ["macho"],
            tipos: ["acero", "lucha"],
            categoria: "Pokémon Armadura Viva", altura: "1,5 m", peso: "92,0 kg",
            habilidad: { nombre: "Indefenso", texto: "Todos sus movimientos y los del rival aciertan siempre." },
            evolucionaDe: { id: "pakarius", metodo: "Pañuelo Conquistador", detalle: "Nivel 35 + ganar combate" },
            intro: "Conquis-pakarius es un Pokémon de tipo Acero / Lucha, evolución de [[pakarius]] al ganar un combate equipado con el Pañuelo Conquistador a partir del nivel 35. Renace forjado en el metal de la batalla como una armadura viviente obsesionada con el combate honorable.",
            biologia: [
                {
                    titulo: "El alma atrapada en el acero", parrafos: [
                        "Solo los Pakarius más valientes tras incontables combates logran evolucionar con el Pañuelo Conquistador, renaciendo forjados en el propio metal de la batalla hasta convertirse en una armadura viviente con cuchillas en los brazos y una maza en la cola.",
                        "Existen únicamente para la guerra y dominan el arte de las espadas con destreza y agilidad obsesivas. Se cuenta que solo ante un oponente que logra vencerlo o llevarlo al límite absoluto se quita el yelmo como muestra de respeto, permitiendo ver el alma que habita dentro de su cuerpo metálico."
                    ]
                }
            ],
            genero: {
                texto: "Conquis-pakarius es exclusivamente masculino y combate en los clanes de hierro.",
                macho: "Armadura viviente de acero con yelmo, cuchillas en los antebrazos, cola con maza de púas y pañuelo azul con torre.",
                hembra: "No existen ejemplares hembra de Conquis-pakarius."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Una armadura viviente forjada en el fragor de incontables batallas. Su agilidad y maestría con las hojas de sus brazos lo vuelven un duelista implacable." },
                { version: "Uku Pacha", texto: "Solo si un rival logra llevarlo al límite absoluto se retira el casco en señal de honor, revelando brevemente el alma atrapada en su interior metálico." }
            ],
            stats: { ps: 80, ataque: 115, defensa: 105, atEsp: 45, defEsp: 75, velocidad: 80 },
            rol: "Duelista físico ágil y resistente de tipo Acero / Lucha: Indefenso hace que sus golpes acierten siempre y Duelo de Acero le da más opciones de golpe crítico.",
            shiny: "Conquis-pakarius variocolor oscurece su armadura a acero obsidiana con ribetes dorados, tiñe su pañuelo de rojo carmesí y cambia su capa a verde oscuro.",
            firma: {
                nombre: "Duelo de Acero", tipo: "acero", categoria: "Físico", potencia: 95, precision: 100, pp: 10,
                texto: "Desata una combinación veloz con las hojas de sus brazos. Tiene alta probabilidad de golpe crítico."
            },
            movimientos: [
                ["Evolución", "Duelo de Acero", "acero", "Físico", 95, 100, 10],
                ["Nv. 38", "Espada Santa", "lucha", "Físico", 90, 100, 15],
                ["Nv. 43", "Cabeza de Hierro", "acero", "Físico", 80, 100, 15],
                ["Nv. 48", "A Bocajarro", "lucha", "Físico", 120, 100, 5],
                ["Nv. 54", "Danza Espada", "normal", "Estado", null, null, 20]
            ]
        },
        {
            id: "viceroy-pakarius", dex: 20, nombre: "Viceroy-pakarius",
            generos: ["macho"],
            tipos: ["siniestro", "lucha"],
            categoria: "Pokémon Sombra Blanca", altura: "1,2 m", peso: "46,0 kg",
            habilidad: { nombre: "Competitivo", texto: "Sube mucho su Ataque si le bajan alguna característica." },
            evolucionaDe: { id: "pakarius", metodo: "Pañuelo Virrey", detalle: "Nivel 35 + ganar combate" },
            intro: "Viceroy-pakarius es un Pokémon de tipo Siniestro / Lucha, evolución de [[pakarius]] al ganar un combate equipado con el Pañuelo Virrey a partir del nivel 35. Sacrificó su vista y oído a cambio de dominar el arte maldito de las sombras blancas.",
            biologia: [
                {
                    titulo: "El precio de la codicia y las sombras blancas", parrafos: [
                        "Únicamente aquellos consumidos por el hambre de poder y codicia son capaces de mancharse con el Pañuelo Virrey. Su evolución los sumerge en una energía maldita que pocos sobreviven, arrebatándoles por completo la visión y la audición.",
                        "A cambio, dominan las sombras blancas: una energía espectral luminosa con la que perciben el entorno, reemplazan sus sentidos perdidos y materializan estoques flotantes para atacar. La protuberancia en forma de sombrero sobre su cabeza es en realidad una cicatriz permanente que les recuerda todo lo que sacrificaron."
                    ]
                },
                {
                    titulo: "Conflicto ancestral contra los Inti", parrafos: [
                        "Desde tiempos remotos mantienen una enemistad irreconciliable con los [[inti-pakarius]], pues los Viceroy saqueaban las riquezas del antiguo imperio que aquellos custodiaban."
                    ]
                }
            ],
            genero: {
                texto: "Viceroy-pakarius es exclusivamente masculino y dirige las incursiones sombrías de los clanes virreinales.",
                macho: "Pelaje oscuro con manto de armiño, cicatriz superior con forma de sombrero, ojos de sombra blanca y floretes espectrales flotantes.",
                hembra: "No existen ejemplares hembra de Viceroy-pakarius."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Perdió la vista y el oído al aceptar el poder maldito del Pañuelo Virrey. Usa las sombras blancas para percibir a sus rivales y materializar espadas flotantes." },
                { version: "Uku Pacha", texto: "Lo que parece un sombrero sobre su cabeza es en realidad una cicatriz de su evolución. Vive en guerra constante contra los Inti-pakarius por el saqueo de antiguas riquezas." }
            ],
            stats: { ps: 75, ataque: 110, defensa: 70, atEsp: 75, defEsp: 75, velocidad: 95 },
            rol: "Atacante físico veloz de tipo Siniestro / Lucha que castiga reducciones de estadísticas con Competitivo y ataca a distancia mediante armas de sombra blanca.",
            shiny: "Viceroy-pakarius variocolor invierte su paleta: aclara su pelaje oscuro a un tono gris platino plateado, vuelve su manto y protuberancia de color blanco marfil con oro y tiñe su pañuelo de azul zafiro.",
            firma: {
                nombre: "Filos de Sombra Blanca", tipo: "siniestro", categoria: "Físico", potencia: 90, precision: 100, pp: 10,
                texto: "Materializa estoques de energía blanca y los lanza contra el rival sin hacer contacto directo. Roba mejoras de características."
            },
            movimientos: [
                ["Evolución", "Filos de Sombra Blanca", "siniestro", "Físico", 90, 100, 10],
                ["Nv. 38", "Tajo Umbrío", "siniestro", "Físico", 70, 100, 15],
                ["Nv. 43", "Patada Salto Alta", "lucha", "Físico", 130, 90, 10],
                ["Nv. 48", "Golpe Bajo", "siniestro", "Físico", 70, 100, 5],
                ["Nv. 54", "Danza Espada", "normal", "Estado", null, null, 20]
            ]
        }
    ]
});
