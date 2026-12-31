registrarFamilia({
    nombre: "Línea de Churroof",
    banner: "banner-churroof.webp",
    bannerTitulo: "El Aroma Dulce de las Plazas",
    bannerDescripcion: "Nacido del calor de los hornos tradicionales y la magia feérica de las plazas históricas, Churroof alegra las calles con su aroma a canela y manjar.",
    concepto: "Churroof es un Pokémon único sin evolución nativa de las ciudades y plazas históricas de la región. Inspirado en los tradicionales churros rellenos de las antiguas pastelerías limeñas, su cuerpo crujiente y relleno de crema dulce irradia un aroma reconfortante capaz de calmar el ánimo de personas y Pokémon por igual.",
    pokemon: [
        {
            id: "churroof", dex: 7, nombre: "Churroof",
            generos: [],
            tipos: ["hada", "normal"],
            categoria: "Pokémon Churro", altura: "0,8 m", peso: "15,0 kg",
            habilidad: { nombre: "Velo Dulce", texto: "Evita que él y sus aliados se duerman." },
            intro: "Churroof es un Pokémon de tipo Hada / Normal que no posee evolución ni preevolución. Es muy querido en las plazas y pastelerías tradicionales por su cuerpo crujiente y su aroma a azúcar y canela.",
            biologia: [
                {
                    titulo: "Aroma de las plazas históricas", parrafos: [
                        "Suele merodear cerca de las panaderías y balcones antiguos del centro de las ciudades al caer la tarde, atraído por el calor de los hornos. Su cuerpo tiene la textura de una masa dorada estriada, recubierta en el vientre y las extremidades por una capa de crema dulce.",
                        "Cuando está contento, las puntas de sus orejas en forma de lazo desprenden un polvo brillante con olor a canela y vainilla que levanta el ánimo de quienes lo huelen."
                    ]
                },
                {
                    titulo: "Compañero de los maestros pasteleros", parrafos: [
                        "Aunque parece un postre delicioso, su corteza es sorprendentemente resistente en combate. Muchos pasteleros tradicionales consideran una bendición que un Churroof elija vivir en su local, ya que mantiene el ambiente cálido y aleja el cansancio de los trabajadores."
                    ]
                }
            ],
            genero: {
                texto: "Churroof es una especie sin género conocido, por lo que todos los ejemplares presentan exactamente el mismo aspecto.",
                macho: "Sin diferencia de género.",
                hembra: "Sin diferencia de género."
            },
            entradas: [
                { version: "Kay Pacha", texto: "Recorre las plazas al atardecer desprendiendo un dulce aroma a canela. Los pasteleros lo consideran un símbolo de buena fortuna." },
                { version: "Uku Pacha", texto: "La crema que recubre su vientre nunca se derrite, sin importar cuánto calor haga. Si percibe tristeza cerca, agita sus orejas para esparcir azúcar feérica." }
            ],
            stats: { ps: 85, ataque: 65, defensa: 80, atEsp: 95, defEsp: 90, velocidad: 70 },
            rol: "Pokémon equilibrado de apoyo y ataque especial, con buena resistencia mixta y una combinación de tipos Hada / Normal que le otorga inmunidad a Fantasma y Dragón.",
            shiny: "Churroof variocolor cambia su masa dorada por un tono cacao oscuro, tiñe toda su crema blanca de glaseado rosa fresa y vuelve sus ojos de color ámbar dorado.",
            firma: {
                nombre: "Espiral Glaseada", tipo: "hada", categoria: "Especial", potencia: 85, precision: 100, pp: 10,
                texto: "Envuelve al objetivo en una ráfaga de azúcar feérica y crema dulce que puede reducir su Velocidad."
            },
            movimientos: [
                ["Nv. 1", "Destello", "normal", "Estado", null, 100, 20],
                ["Nv. 1", "Viento Feérico", "hada", "Especial", 40, 100, 30],
                ["Nv. 8", "Beso Drenaje", "hada", "Especial", 50, 100, 10],
                ["Nv. 15", "Aromaterapia", "planta", "Estado", null, null, 5],
                ["Nv. 22", "Voz Cautivadora", "hada", "Especial", 40, null, 15],
                ["Nv. 29", "Espiral Glaseada", "hada", "Especial", 85, 100, 10],
                ["Nv. 35", "Vozarrón", "normal", "Especial", 90, 100, 10],
                ["Nv. 42", "Deseo", "normal", "Estado", null, null, 10],
                ["Nv. 48", "Fuerza Lunar", "hada", "Especial", 95, 100, 15]
            ]
        }
    ]
});
