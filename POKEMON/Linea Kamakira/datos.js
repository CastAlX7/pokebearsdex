registrarFamilia({
    nombre: "Línea de Kamakira",
    banner: "banner-gojirashin.webp",
    bannerTitulo: "El Reactor Viviente del Abismo",
    bannerDescripcion: "Nacido directamente de la radiación sin descendencia ni manada, sufre una agonía constante desde su primera etapa que solo logra calmar arrasando todo a su paso.",
    concepto: "La línea de Kamakira es una abominación mutante sin género que no nace por reproducción ni forma clanes: surge espontáneamente de la radiación concentrada en las fosas abisales. Debido a que su cuerpo jamás logra soportar la energía que alberga, vive en un sufrimiento constante y cada evolución es una mutación desgarradora que alimenta un instinto violento de destruir todo a su alrededor para aliviar su dolor.",
    shiny: "En toda la línea, el variocolor sustituye el fulgor rojizo y violeta de su energía interna por un resplandor azul cian eléctrico, alcanzando el blanco incandescente con bordes dorado ámbar en su forma Gigamax.",
    pokemon: [
        {
            id: "kamakira", dex: 13, nombre: "Kamakira",
            generos: [],
            tipos: ["agua", "veneno"],
            categoria: "Pokémon Mutación", altura: "0,9 m", peso: "34,0 kg",
            habilidad: { nombre: "Resquicio", texto: "Daña al agresor que le asesta el golpe de gracia." },
            intro: "Kamakira es un Pokémon de tipo Agua / Veneno, primera etapa de su línea evolutiva. Surge de la radiación profunda en completa soledad y sufre un dolor continuo desde que nace, evolucionando a [[shinagira]] al nivel 30.",
            biologia: [
                {
                    titulo: "Nacimiento radiactivo y agonía constante", parrafos: [
                        "Kamakira no nace de un huevo ni tiene progenitores: se origina directamente a partir de acumulaciones extremas de radiación en el fondo oceánico. Vaga completamente solo y rechaza la compañía de cualquier otro ser vivo.",
                        "Desde su primera etapa, su organismo es incapaz de contener la radiación que lo mantiene con vida. Cada respiración le provoca un ardor insoportable que expulsa en forma de vapor venenoso por sus branquias, y evolucionar a [[shinagira]] implica una mutación violenta en la que sus propios tejidos se desgarran."
                    ]
                }
            ],
            genero: {
                texto: "Kamakira es una entidad mutante sin género ni descendencia.",
                macho: "Sin diferencia de género.",
                hembra: "Sin diferencia de género."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Nace directamente de la radiación sin padres ni manada. Su cuerpo no soporta la energía que contiene y sufre un dolor constante desde que emerge del mar." },
                { version: "Uku Pacha", texto: "Vaga en absoluta soledad arrastrando su cuerpo inestable. Cuando el dolor de su mutación aumenta, ataca con furia ciega todo lo que encuentra." }
            ],
            stats: { ps: 65, ataque: 70, defensa: 60, atEsp: 75, defEsp: 60, velocidad: 40 },
            rol: "Etapa inicial lenta y frágil, pero capaz de desgastar al rival gracias a su combinación de tipos Agua / Veneno, sus estados alterados y su habilidad Resquicio.",
            shiny: "Kamakira variocolor presenta una piel gris ceniza fría con branquias y espinas dorsales iluminadas en azul nuclear.",
            movimientos: [
                ["Nv. 1", "Ácido", "veneno", "Especial", 40, 100, 30],
                ["Nv. 1", "Pistola Agua", "agua", "Especial", 40, 100, 25],
                ["Nv. 10", "Tóxico", "veneno", "Estado", null, 90, 10],
                ["Nv. 18", "Agua Lodosa", "agua", "Especial", 90, 85, 10],
                ["Nv. 25", "Bomba Lodo", "veneno", "Especial", 90, 100, 10]
            ]
        },
        {
            id: "shinagira", dex: 14, nombre: "Shinagira",
            generos: [],
            tipos: ["fuego", "veneno"],
            categoria: "Pokémon Fisión", altura: "1,8 m", peso: "115,0 kg",
            habilidad: { nombre: "Cuerpo Llama", texto: "Puede quemar al mínimo contacto." },
            evolucionaDe: { id: "kamakira", metodo: "Nivel 30", detalle: "" },
            intro: "Shinagira es un Pokémon de tipo Fuego / Veneno, evolución de [[kamakira]]. El tormento de su segunda mutación eleva su temperatura interna hasta volver su piel de un rojo carmesí ardiente, evolucionando a [[gojirashin]] al nivel 52.",
            biologia: [
                {
                    titulo: "Mutación dolorosa e instinto destructivo", parrafos: [
                        "Al evolucionar, sus huesos y músculos se reconfiguran violentamente para erguirse sobre dos patas. La radiación concentrada en su interior se multiplica, evaporando el agua de su cuerpo y tiñendo su piel de rojo vivo.",
                        "Incapaz de soportar la presión térmica que lo consume por dentro, desarrolla un temperamento feroz y solitario: descubre que descargar su energía arrasando el entorno es lo único que alivia temporalmente su agonía."
                    ]
                }
            ],
            genero: {
                texto: "Shinagira carece de género y jamás busca compañeros de su especie.",
                macho: "Sin diferencia de género.",
                hembra: "Sin diferencia de género."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Cada evolución le provoca un sufrimiento atroz. Ruge de furia mientras incinera todo a su paso para liberar la radiación que quema sus entrañas." },
                { version: "Uku Pacha", texto: "No tolera la presencia de ningún ser vivo. Su piel roja se agrieta por la presión térmica mientras avanza destruyendo cuanto halla en su camino." }
            ],
            stats: { ps: 85, ataque: 90, defensa: 75, atEsp: 105, defEsp: 80, velocidad: 60 },
            rol: "Atacante especial de tipo Fuego / Veneno con gran potencia ofensiva, capaz de quemar y envenenar al equipo rival.",
            shiny: "Shinagira variocolor cambia su piel roja por un tono carbón volcánico oscuro con branquias y espinas de color azul eléctrico.",
            movimientos: [
                ["Evolución", "Pirotecnia", "fuego", "Especial", 70, 100, 15],
                ["Nv. 35", "Onda Tóxica", "veneno", "Especial", 95, 100, 10],
                ["Nv. 41", "Lanzallamas", "fuego", "Especial", 90, 100, 15],
                ["Nv. 47", "Contoneo", "normal", "Estado", null, 85, 15],
                ["Nv. 51", "Llamarada", "fuego", "Especial", 110, 85, 5]
            ]
        },
        {
            id: "gojirashin", dex: 15, nombre: "Gojirashin",
            generos: [],
            tipos: ["fuego", "dragón"],
            categoria: "Pokémon Cataclismo", altura: "3,4 m", peso: "380,0 kg",
            habilidad: { nombre: "Megadisparador", texto: "Aumenta la potencia de los movimientos de pulsos y auras." },
            evolucionaDe: { id: "shinagira", metodo: "Nivel 52", detalle: "" },
            intro: "Gojirashin es un Pokémon de tipo Fuego / Dragón, evolución final de [[shinagira]]. Su cuerpo se ha carbonizado en una gruesa coraza negra para intentar contener la radiación extrema que lo atormenta.",
            biologia: [
                {
                    titulo: "El reactor solitario", parrafos: [
                        "Su última evolución es la más traumática de todas: su epidermis se carboniza hasta volverse una coraza volcánica negra agrietada, a través de la cual brilla el reactor nuclear viviente de su interior.",
                        "Vaga siempre en solitario movido por un único propósito: calmar el tormento interminable de su propio cuerpo mediante la destrucción absoluta, liberando haces de energía por la boca y la cola."
                    ]
                }
            ],
            genero: {
                texto: "Gojirashin es una entidad única sin género ni capacidad de dejar descendencia.",
                macho: "Sin diferencia de género.",
                hembra: "Sin diferencia de género."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Su cuerpo es un reactor andante cuyo dolor nunca cesa. Avanza completamente solo arrasando todo a su alrededor para descargar su energía." },
                { version: "Uku Pacha", texto: "Ni siquiera su coraza carbonizada logra contener la radiación de su interior. Cada paso suyo deja un rastro de ceniza y desolación." }
            ],
            stats: { ps: 110, ataque: 105, defensa: 100, atEsp: 135, defEsp: 95, velocidad: 55 },
            rol: "Coloso pseudolegendario de tipo Fuego / Dragón con un Ataque Especial abrumador potenciado por Megadisparador y gran resistencia.",
            shiny: "Gojirashin variocolor tiene una coraza negra con todas las grietas, espinas dorsales y emisiones de la cola brillando en azul cian eléctrico.",
            firma: {
                nombre: "Pulso Atómico", tipo: "dragón", categoria: "Especial", potencia: 100, precision: 95, pp: 10,
                texto: "Concentra la radiación de su núcleo interno y dispara un haz devastador. Recibe la bonificación de Megadisparador."
            },
            movimientos: [
                ["Evolución", "Pulso Atómico", "dragón", "Especial", 100, 95, 10],
                ["Nv. 56", "Pulso Dragón", "dragón", "Especial", 85, 100, 10],
                ["Nv. 62", "Onda Ígnea", "fuego", "Especial", 95, 90, 10],
                ["Nv. 68", "Pulso Umbrío", "siniestro", "Especial", 80, 100, 15],
                ["Nv. 75", "Cometa Draco", "dragón", "Especial", 130, 90, 5]
            ]
        },
        {
            id: "gojirashin-gigamax", dex: 15, nombre: "Gojirashin Gigamax", gigamax: true,
            generos: [],
            tipos: ["fuego", "dragón"],
            categoria: "Pokémon Cataclismo", altura: "32,0+ m", peso: "???,? kg",
            habilidad: { nombre: "Megadisparador", texto: "Aumenta la potencia de los movimientos de pulsos y auras." },
            evolucionaDe: { id: "gojirashin", metodo: "Factor Gigamax", detalle: "durante el fenómeno Dinamax" },
            intro: "Gojirashin Gigamax es la forma Gigamax de [[gojirashin]], de tipo Fuego / Dragón. La energía Dinamax lleva su sufrimiento y radiación a masa crítica, dividiendo su mandíbula en tres partes para arrasar el horizonte con un haz violeta.",
            biologia: [
                {
                    titulo: "Desbordamiento y aniquilación", parrafos: [
                        "Al gigamaxizarse, la radiación contenida en su interior desborda por completo su cuerpo en llamaradas violetas. Su mandíbula inferior se divide en dos mitades laterales —formando tres secciones junto con la superior— para enfocar su movimiento exclusivo, Gigaradiación.",
                        "En este estado solo busca vaciar el dolor de su núcleo descargando su rayo de plasma hasta reducir a escombros todo lo que lo rodea."
                    ]
                }
            ],
            genero: {
                texto: "Gojirashin Gigamax no posee género conocido.",
                macho: "Sin diferencia de género.",
                hembra: "Sin diferencia de género."
            },
            entradas: [
                { version: "Kay Pacha", texto: "La energía Dinamax lleva su reactor interno al límite del dolor. Dispara un haz violeta desde su mandíbula dividida hasta arrasar todo el horizonte." },
                { version: "Uku Pacha", texto: "Una figura solitaria envuelta en nubes carmesí que desata su radiación sin descanso para calmar la agonía que lo consume." }
            ],
            stats: { ps: 110, ataque: 105, defensa: 100, atEsp: 135, defEsp: 95, velocidad: 55 },
            rol: "Forma colosal enfocada en arrasar equipos rivales mediante su movimiento Gigamax exclusivo, capaz de ignorar habilidades, perforar protecciones y dejar el campo rival irradiado.",
            shiny: "Gojirashin Gigamax variocolor alcanza una temperatura crítica superior al azul de sus etapas previas, cambiando el resplandor violeta de sus placas y haz de plasma por un blanco incandescente con bordes dorado ámbar, y tiñendo sus nubes Dinamax de azul eléctrico.",
            firma: {
                nombre: "Gigaradiación", tipo: "dragón", categoria: "Especial", potencia: 140, precision: 100, pp: 5,
                texto: "Movimiento Gigamax exclusivo de Gojirashin. Concentra toda su radiación en un rayo de plasma que ignora habilidades, atraviesa protecciones y deja el campo rival irradiado."
            },
            movimientos: [
                ["Gigamax", "Gigaradiación", "dragón", "Especial", 140, 100, 5],
                ["Heredado", "Pulso Atómico", "dragón", "Especial", 100, 95, 10],
                ["Heredado", "Llamarada", "fuego", "Especial", 110, 85, 5],
                ["Heredado", "Pulso Umbrío", "siniestro", "Especial", 80, 100, 15]
            ]
        }
    ]
});
