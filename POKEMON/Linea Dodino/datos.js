registrarFamilia({
    nombre: "Línea de Dodino",
    banner: "banner-dodino.webp",
    bannerTitulo: "Guardianes Ancestrales de las Islas Rocosas",
    bannerDescripcion: "De polluelos que no abandonan su cascarón a colosos blindados por los acantilados costeros: descubre a la parvada prehistórica que domina las islas del litoral.",
    concepto: "La línea de Dodino es una estirpe de aves no voladoras de origen prehistórico que habita en las islas rocosas y acantilados del litoral peruano. Aunque en el pasado estuvieron al borde de la extinción, sobrevivieron refugiándose en islotes aislados donde desarrollan un fuerte instinto de parvada, cuidando colectivamente de sus crías y endureciendo su plumaje con los minerales de las rocas costeras.",
    shiny: "En toda la línea, el variocolor transforma el plumaje azul pizarra en tonos terracota volcánico y óxido rojizo, mientras que las plumas crema adquieren un matiz dorado arena cálido.",
    pokemon: [
        {
            id: "dodino", dex: 10, nombre: "Dodino",
            generos: ["macho", "hembra"],
            tipos: ["normal", "tierra"],
            categoria: "Pokémon Polluelo Dodo", altura: "0,3 m", peso: "4,2 kg",
            habilidad: { nombre: "Cabeza Roca", texto: "Impide que el Pokémon se dañe con sus propios movimientos." },
            intro: "Dodino es un Pokémon de tipo Normal / Tierra, primera etapa de su línea evolutiva. Es una cría de ave no voladora muy unida a su cascarón, que evoluciona a [[dodoround]] al alcanzar el nivel 18.",
            biologia: [
                {
                    titulo: "Apego al cascarón", parrafos: [
                        "Al nacer, Dodino no abandona la mitad inferior de su grueso huevo calcáreo, sino que saca únicamente sus patitas por dos grietas para correr por la arena y las rocas. Ese cascarón actúa como su primer escudo contra los depredadores de la costa.",
                        "Pasa gran parte del día siguiendo en fila a los [[dodoround]] adultos y chapoteando en las pozas poco profundas que deja la marea baja."
                    ]
                },
                {
                    titulo: "Crianza en parvada", parrafos: [
                        "En las islas rocosas donde anidan, toda la parvada protege los nidos por turnos. Si un Dodino se aleja demasiado de la orilla, los [[dododread]] del grupo emiten un graznido grave que lo hace regresar de inmediato."
                    ]
                }
            ],
            genero: {
                texto: "Machos y hembras de Dodino presentan diferencias sutiles en el copete de su cabeza y en sus ojos.",
                macho: "Copete de tres plumitas puntiagudas en la coronilla y mirada despejada sin pestañas marcadas.",
                hembra: "Copete de dos plumitas suaves y curvadas hacia atrás, acompañado de pestañas visibles en los ojos."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Se niega a soltar la cáscara de su huevo incluso después de nacer. Abre agujeros para sacar las patas y corre torpemente por las playas rocosas." },
                { version: "Uku Pacha", texto: "Su grueso cascarón está enriquecido con minerales marinos que amortiguan los golpes cuando rueda por los acantilados." }
            ],
            stats: { ps: 50, ataque: 65, defensa: 60, atEsp: 35, defEsp: 45, velocidad: 50 },
            rol: "Cría resistente por el lado físico gracias a su combinación Normal / Tierra y su cascarón protector, capaz de golpear con fuerza desde niveles bajos.",
            shiny: "Dodino variocolor cambia su plumaje azul grisáceo por un tono terracota cálido, vuelve sus plumas crema de color dorado arena y presenta un cascarón de tono marfil tostado.",
            movimientos: [
                ["Nv. 1", "Picotazo", "volador", "Físico", 35, 100, 35],
                ["Nv. 1", "Rizo Defensa", "normal", "Estado", null, null, 40],
                ["Nv. 6", "Bofetón Lodo", "tierra", "Especial", 20, 100, 10],
                ["Nv. 11", "Picoteo", "volador", "Físico", 60, 100, 20],
                ["Nv. 15", "Terratemblor", "tierra", "Físico", 60, 100, 20]
            ]
        },
        {
            id: "dodoround", dex: 11, nombre: "Dodoround",
            generos: ["macho", "hembra"],
            tipos: ["normal", "tierra"],
            categoria: "Pokémon Ave Robusta", altura: "1,1 m", peso: "28,5 kg",
            habilidad: { nombre: "Cabeza Roca", texto: "Impide que el Pokémon se dañe con sus propios movimientos." },
            evolucionaDe: { id: "dodino", metodo: "Nivel 18", detalle: "" },
            intro: "Dodoround es un Pokémon de tipo Normal / Tierra, evolución de [[dodino]]. Al desprenderse de su cascarón desarrolla un cuerpo redondo y musculoso, evolucionando a [[dododread]] al alcanzar el nivel 36.",
            biologia: [
                {
                    titulo: "Vida en las caletas rocosas", parrafos: [
                        "Aunque sus alas son demasiado pequeñas para alzar el vuelo, Dodoround posee patas extraordinariamente fuertes con las que escala senderos escarpados y escarba en la tierra húmeda en busca de crustáceos y raíces.",
                        "Adora tomar largos baños en las pozas costeras y revolcarse después en la arena seca para mantener su denso plumaje limpio y libre de parásitos."
                    ]
                },
                {
                    titulo: "Preparación para la coraza", parrafos: [
                        "A medida que se acerca a su evolución final, comienza a ingerir pequeños guijarros ricos en calcio y sílice de las islas, los cuales se van mineralizando bajo las plumas de su lomo."
                    ]
                }
            ],
            genero: {
                texto: "El dimorfismo sexual se aprecia principalmente en el tamaño de su cresta y la forma de su cola.",
                macho: "Cresta de tres plumas puntiagudas y despeinadas en la cabeza, con plumas caudales más abiertas.",
                hembra: "Cresta más corta y redondeada en las puntas, junto con una cola de plumas más suaves y compactas."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Incapaz de volar, compensa esa carencia con unas patas musculosas capaces de recorrer kilómetros sobre rocas resbaladizas sin perder el equilibrio." },
                { version: "Uku Pacha", texto: "Disfruta bañándose en grupo en las caletas tranquilas. Traga piedras pequeñas de la costa para fortalecer sus huesos y preparar su futura coraza." }
            ],
            stats: { ps: 75, ataque: 90, defensa: 80, atEsp: 45, defEsp: 60, velocidad: 65 },
            rol: "Atacante físico sólido y equilibrado que aprovecha movimientos de contacto y de tipo Tierra antes de adquirir su blindaje definitivo.",
            shiny: "Dodoround variocolor sustituye su plumaje azul pizarra por un rojo terracota intenso y tiñe su pecho, alas y cola de dorado arena.",
            movimientos: [
                ["Evolución", "Golpe Cabeza", "normal", "Físico", 70, 100, 15],
                ["Nv. 22", "Excavar", "tierra", "Físico", 80, 100, 10],
                ["Nv. 27", "Pico Taladro", "volador", "Físico", 80, 100, 20],
                ["Nv. 31", "Avalancha", "roca", "Físico", 75, 90, 10],
                ["Nv. 35", "Derribo", "normal", "Físico", 90, 85, 20]
            ]
        },
        {
            id: "dododread", dex: 12, nombre: "Dododread",
            generos: ["macho", "hembra"],
            tipos: ["roca"],
            categoria: "Pokémon Ave Acorazada", altura: "1,9 m", peso: "112,0 kg",
            habilidad: { nombre: "Robustez", texto: "Evita que el Pokémon sea debilitado de un solo golpe." },
            evolucionaDe: { id: "dodoround", metodo: "Nivel 36", detalle: "" },
            intro: "Dododread es un Pokémon de tipo Roca, evolución de [[dodoround]] y etapa final de su línea evolutiva. Los minerales acumulados en su cuerpo emergen formando pesadas placas pétreas sobre su lomo y endurecen su pico como el granito.",
            biologia: [
                {
                    titulo: "Blindaje de los acantilados", parrafos: [
                        "Al evolucionar, Dododread pierde los tipos Normal y Tierra para convertirse en tipo Roca puro. Gruesas placas minerales emergen sobre su espalda y hombros como una coraza natural que resiste incluso el impacto de desprendimientos de rocas.",
                        "Su imponente pico ganchudo posee una densidad pétrea capaz de partir conchas marinas gigantes y pulverizar peñascos con un solo picotazo."
                    ]
                },
                {
                    titulo: "Guardián territorial de la isla", parrafos: [
                        "A pesar de su aspecto feroz y mirada intimidante, Dododread es un protector incansable de su parvada. Se apostan en los riscos más altos de la isla para vigilar el horizonte y ahuyentar a cualquier intruso con un chillido ensordecedor."
                    ]
                }
            ],
            genero: {
                texto: "Machos y hembras comparten el mismo porte colosal, diferenciándose por la cresta y las placas de su lomo.",
                macho: "Cresta cefálica más alta y erizada hacia atrás, cejas más gruesas y placas de roca con bordes más angulosos.",
                hembra: "Cresta cefálica más corta y estilizada, cejas más finas y placas dorsales ligeramente más redondeadas."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Su pico tiene la dureza de la piedra volcánica. Vigila desde lo alto de los acantilados para proteger a los Dodino y Dodoround de su parvada." },
                { version: "Uku Pacha", texto: "Las placas rocosas de su espalda lo vuelven casi invulnerable por detrás. Se dice que su especie dominaba las islas costeras hace miles de años." }
            ],
            stats: { ps: 95, ataque: 125, defensa: 115, atEsp: 55, defEsp: 75, velocidad: 60 },
            rol: "Coloso físico de tipo Roca puro con enorme Ataque y Defensa, ideal para resistir golpes directos gracias a Robustez y contraatacar con movimientos devastadores.",
            shiny: "Dododread variocolor luce un plumaje rojo volcánico intenso con detalles dorado arena, placas dorsales de obsidiana oscura y ojos de color verde esmeralda brillante.",
            firma: {
                nombre: "Pico Megalito", tipo: "roca", categoria: "Físico", potencia: 100, precision: 95, pp: 10,
                texto: "Embiste y golpea con todo el peso de su pico pétreo y su coraza dorsal. Tiene alta probabilidad de golpe crítico."
            },
            movimientos: [
                ["Evolución", "Pico Megalito", "roca", "Físico", 100, 95, 10],
                ["Nv. 40", "Testarazo", "roca", "Físico", 150, 80, 5],
                ["Nv. 45", "Terremoto", "tierra", "Físico", 100, 100, 10],
                ["Nv. 50", "Pájaro Osado", "volador", "Físico", 120, 100, 15],
                ["Nv. 56", "Trampa Rocas", "roca", "Estado", null, null, 20]
            ]
        }
    ]
});
