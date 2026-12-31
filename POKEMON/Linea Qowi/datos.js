registrarFamilia({
    nombre: "Línea de Qowi",
    banner: "banner-qowi.webp",
    bannerTitulo: "Guardianes Geotérmicos de los Andes",
    bannerDescripcion: "Desde la timidez de Qowi hasta la potencia sísmica de Apukuy: descubre al roedor eléctrico nativo que protege las cosechas y madrigueras de la sierra con el calor de su reactor abdominal.",
    concepto: "La línea de Qowi es el roedor regional nativo de los valles y montañas andinas, inspirado en el cuy peruano. Aunque nacen como criaturas tímidas y frioleras que solo acumulan electricidad estática en su lana, el vínculo con un entrenador despierta en ellos órganos bioeléctricos capaces de canalizar corrientes geotérmicas hacia el subsuelo.",
    shiny: "En toda la línea, el variocolor aclara el pelaje hacia tonos blanco crema y dorado miel andino, transforma los mechones de lana en color terracota cálido y vuelve sus mejillas o núcleo abdominal de color turquesa.",
    pokemon: [
        {
            id: "qowi", dex: 4, nombre: "Qowi",
            generos: ["macho", "hembra"],
            tipos: ["normal"],
            categoria: "Pokémon Cuy Tímido", altura: "0,3 m", peso: "1,8 kg",
            habilidad: { nombre: "Electricidad Estática", texto: "Puede paralizar al mínimo contacto." },
            intro: "Qowi es un Pokémon de tipo Normal, primera etapa de su línea evolutiva. Es una cría de cuy andino redonda, esponjosa y muy friolera, que evoluciona a [[chakuy]] al subir de nivel con un alto grado de amistad.",
            biologia: [
                {
                    titulo: "Hábitat y carácter friolero", parrafos: [
                        "Habita en madrigueras subterráneas cálidas de los valles altos, donde se refugia del frío viento nocturno. Cuando siente temor, esconde sus pequeñas patas dentro de su collar de lana blanca hasta quedar convertido en una esfera peluda.",
                        "Frotar su pelaje contra las rocas genera pequeñas chispas de electricidad estática, pero todavía no controla ese poder para lanzar ataques eléctricos por sí mismo."
                    ]
                },
                {
                    titulo: "Vínculo con los humanos", parrafos: [
                        "Es muy apreciado en los hogares andinos por su carácter dócil y sus chillidos agudos, con los que avisa cuando tiene hambre o siente afecto. Solo cuando desarrolla una confianza plena hacia su entrenador logra evolucionar a [[chakuy]]."
                    ]
                }
            ],
            genero: {
                texto: "Desde su primera etapa, machos y hembras de Qowi se distinguen por la forma de sus mejillas y el copete de lana de su cabeza.",
                macho: "Mejillas ovaladas y copete de lana blanca despeinado con puntas hacia arriba.",
                hembra: "Mejillas en forma de corazón y copete de lana redondeado con un rizo suave."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Cuando se asusta, mete las patitas en su collar de lana y rueda para esconderse. Si se siente querido, emite chillidos agudos y alegres." },
                { version: "Uku Pacha", texto: "Su lana esponjosa acumula estática al rozar las piedras de sus galerías subterráneas, dejando sus mejillas tibias al tacto." }
            ],
            stats: { ps: 50, ataque: 45, defensa: 45, atEsp: 50, defEsp: 45, velocidad: 55 },
            rol: "Es un Pokémon inicial de ruta con estadísticas equilibradas, pero bajas, pensado para fortalecerse mediante el afecto.",
            shiny: "Qowi variocolor tiene el pelaje principal de color blanco crema con reflejos dorados suaves, la lana en tono terracota, las mejillas de color turquesa andino y los ojos rojizos.",
            movimientos: [
                ["Nv. 1", "Placaje", "normal", "Físico", 40, 100, 35],
                ["Nv. 1", "Gruñido", "normal", "Estado", null, 100, 40],
                ["Nv. 6", "Rizo Defensa", "normal", "Estado", null, null, 40],
                ["Nv. 10", "Ataque Rápido", "normal", "Físico", 40, 100, 30],
                ["Nv. 14", "Moflete Estático", "eléctrico", "Físico", 20, 100, 20]
            ]
        },
        {
            id: "chakuy", dex: 5, nombre: "Chakuy",
            generos: ["macho", "hembra"],
            tipos: ["eléctrico"],
            categoria: "Pokémon Cuy Chispa", altura: "0,6 m", peso: "11,5 kg",
            habilidad: { nombre: "Carrillo", texto: "Recupera PS al comer cualquier baya, además de su efecto habitual." },
            evolucionaDe: { id: "qowi", metodo: "Amistad", detalle: "al subir de nivel" },
            intro: "Chakuy es un Pokémon de tipo Eléctrico, evolución de [[qowi]]. Al despertar los sacos bioeléctricos de sus mejillas pierde el tipo Normal, volviéndose enérgico y protector, y evoluciona a [[apukuy]] al alcanzar el nivel 32.",
            biologia: [
                {
                    titulo: "Despertar bioeléctrico", parrafos: [
                        "El vínculo afectivo con su entrenador activa por completo los órganos eléctricos de sus mejillas, que brillan con un intenso tono celeste. Al frotar las hombreras de lana esponjosa de sus brazos, carga energía suficiente para iluminar senderos oscuros en la sierra."
                    ]
                },
                {
                    titulo: "Recolector de las chacras", parrafos: [
                        "Pierde toda la timidez de su etapa anterior y se convierte en un compañero hiperactivo. Utiliza los espesos mechones de lana de sus hombros como alforjas naturales para guardar bayas, semillas y tubérculos que comparte con su grupo."
                    ]
                }
            ],
            genero: {
                texto: "Al evolucionar a Chakuy, el dimorfismo sexual se acentúa en las cejas y en la lana de la cabeza.",
                macho: "Cejas blancas gruesas con puntas afiladas y coronilla sin mechón de lana.",
                hembra: "Cejas blancas más finas y arqueadas, acompañadas de un pequeño mechón de lana en forma de corazón sobre la cabeza."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Frota la lana de sus hombros para generar electricidad y proteger a su grupo. Transporta bayas escondidas entre su pelaje esponjoso." },
                { version: "Uku Pacha", texto: "Sus mejillas brillan con luz celeste cuando está entusiasmado. Recorre sin descanso los campos andinos buscando alimento para los suyos." }
            ],
            stats: { ps: 70, ataque: 65, defensa: 60, atEsp: 80, defEsp: 65, velocidad: 80 },
            rol: "Adopta el tipo Eléctrico puro y mejora notablemente su Ataque Especial y Velocidad, convirtiéndose en un atacante ágil con buena supervivencia gracias a Carrillo.",
            shiny: "Chakuy variocolor presenta un pelaje dorado miel cálido, hombreras de lana en color terracota, mejillas brillantes de tono turquesa y ojos rojizos.",
            movimientos: [
                ["Evolución", "Chispa", "eléctrico", "Físico", 65, 100, 20],
                ["Nv. 19", "Onda Trueno", "eléctrico", "Estado", null, 90, 20],
                ["Nv. 23", "Excavar", "tierra", "Físico", 80, 100, 10],
                ["Nv. 27", "Chispazo", "eléctrico", "Especial", 80, 100, 15],
                ["Nv. 31", "Superdiente", "normal", "Físico", null, 90, 10]
            ]
        },
        {
            id: "apukuy", dex: 6, nombre: "Apukuy",
            generos: ["macho", "hembra"],
            tipos: ["eléctrico", "tierra"],
            categoria: "Pokémon Cuy Telúrico", altura: "1,4 m", peso: "68,0 kg",
            habilidad: { nombre: "Pararrayos", texto: "Atrae y neutraliza los movimientos de tipo Eléctrico para subir su Ataque Especial." },
            evolucionaDe: { id: "chakuy", metodo: "Nivel 32", detalle: "" },
            intro: "Apukuy es un Pokémon de tipo Eléctrico / Tierra, evolución de [[chakuy]] y etapa final de su línea evolutiva. Es un cuy gigante y corpulento que concentra toda su energía geotérmica en un núcleo luminoso en el centro de su abdomen.",
            biologia: [
                {
                    titulo: "El reactor abdominal", parrafos: [
                        "Al alcanzar su madurez, toda la carga eléctrica que antes almacenaba en las mejillas se concentra en el órgano circular de su vientre. Este núcleo irradia un calor constante capaz de templar las madrigueras subterráneas durante las heladas nocturnas de la puna."
                    ]
                },
                {
                    titulo: "Guardián de las cosechas y el subsuelo", parrafos: [
                        "Con sus patas cortas y robustas golpea el suelo para liberar pulsos electromagnéticos hacia la tierra, generando ondas sísmicas controladas que ablandan los terrenos áridos y protegen las galerías de su clan."
                    ]
                }
            ],
            genero: {
                texto: "La diferencia principal entre ambos sexos se observa en el mentón y en la forma de sus cejas.",
                macho: "Presenta una pequeña barba blanca puntiaguda en el mentón y cejas de bordes angulosos.",
                hembra: "Carece de barba en el mentón, mostrando un pelaje facial liso y cejas blancas suavemente redondeadas."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Considerado el guardián de las tierras de cultivo. Golpea el suelo con sus patas robustas para descargar energía eléctrica y ablandar la tierra." },
                { version: "Uku Pacha", texto: "El núcleo brillante de su abdomen funciona como una fuente de calor geotérmico con la que resguarda a los más pequeños de las heladas." }
            ],
            stats: { ps: 105, ataque: 85, defensa: 85, atEsp: 100, defEsp: 85, velocidad: 60 },
            rol: "Su combinación de tipos Eléctrico / Tierra le otorga inmunidad natural a Eléctrico y una gran resistencia general, destacando por su elevado aguante en PS y su potencia especial.",
            shiny: "Apukuy variocolor tiene el pelaje de color blanco crema y champán dorado, las bandas de lana en terracota cálido, el núcleo abdominal turquesa brillante y los ojos de color negro profundo, invirtiendo el tono rojizo de su forma normal.",
            firma: {
                nombre: "Pulso Telúrico", tipo: "tierra", categoria: "Especial", potencia: 90, precision: 100, pp: 10,
                texto: "Descarga una onda electromagnética subterránea desde su núcleo abdominal que sacude el terreno."
            },
            movimientos: [
                ["Evolución", "Pulso Telúrico", "tierra", "Especial", 90, 100, 10],
                ["Nv. 36", "Tierra Viva", "tierra", "Especial", 90, 100, 10],
                ["Nv. 41", "Rayo", "eléctrico", "Especial", 90, 100, 15],
                ["Nv. 47", "Relajo", "normal", "Estado", null, null, 5],
                ["Nv. 53", "Trueno", "eléctrico", "Especial", 110, 70, 10]
            ]
        }
    ]
});