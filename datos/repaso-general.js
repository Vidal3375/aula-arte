/* =====================================================================
   ACTIVIDAD: REPASO GENERAL (arte griego, romano, islámico y románico)
   ---------------------------------------------------------------------
   75 preguntas fijas. Todo el contenido sale de las otras cuatro
   actividades (y, por tanto, de los apuntes de clase):
   - 30 preguntas con la foto de una obra («¿Qué obra es esta?»),
     tema "obras", con opciones de obras parecidas de la misma unidad.
   - 45 preguntas de texto de nivel Extremo, copiadas tal cual de cada unidad
     ("unidad" indica de cuál), 3 de ellas con una imagen junto al enunciado.

   Esta actividad tiene "preguntasFijas: true": la app NO crea preguntas
   automáticas con las obras; solo usa las de la lista "preguntas".
   Con "partidaDirecta: true", al tocar la actividad empieza directamente
   una partida con las 75 preguntas, sin elegir juego; "nivelFijo" pone
   la partida en nivel Extremo (el nivel de cada pregunta no cambia).
   Las "obras" sirven para las fichas, los créditos y las fotos de las
   preguntas (campo "obra" de cada pregunta).
   ===================================================================== */

window.ACTIVIDADES = window.ACTIVIDADES || {};

window.ACTIVIDADES["repaso-general"] = {
  titulo: "Repaso general",
  subtitulo: "75 preguntas seguidas · nivel Extremo",
  carpetaImagenes: "img/",
  portada: "griego-partenon",
  preguntasFijas: true,
  partidaDirecta: true,
  nivelFijo: "extremo",

  descModos: {
    obras: "30 fotos de obras de las cuatro unidades",
    etapas: "Etapas de cada estilo",
    estilo: "Órdenes, bóvedas, arcos, escultura…",
    contexto: "Pericles, Roma, al-Ándalus, el Camino…"
  },

  periodos: [],
  periodosBasicos: [],
  autoresExtra: [],

  esquemas: {
    "pantocrator-leon": {"img":"img/repaso/pantocrator-leon.jpg","titulo":"Cristo en Majestad del Panteón Real de San Isidoro (León)","pie":"Bóveda central del Panteón Real de San Isidoro de León: Cristo en Majestad y el Tetramorfos.","credito":"Foto: José Luis Filpo Cabana · CC BY 3.0 · Wikimedia Commons.","url":"https://commons.wikimedia.org/wiki/File:Pante%C3%B3n_Real,_Bas%C3%ADlica_de_San_Isidoro_de_Le%C3%B3n._B%C3%B3veda.jpg"},
    "pantocrator-segovia": {"img":"img/repaso/pantocrator-segovia.jpg","titulo":"Pantocrátor de la iglesia de San Justo (Segovia)","pie":"Pintura mural de la iglesia de San Justo de Segovia.","credito":"Foto: Zarateman · CC0 · Wikimedia Commons.","url":"https://commons.wikimedia.org/wiki/File:Segovia_-_San_Justo_21.jpg"},
    "pantocrator-toledo": {"img":"img/repaso/pantocrator-toledo.jpg","titulo":"Pantocrátor del Cristo de la Luz (Toledo)","pie":"Fresco del Pantocrátor en el Cristo de la Luz de Toledo.","credito":"Foto: Ecelan · CC BY-SA 3.0 es · Wikimedia Commons.","url":"https://commons.wikimedia.org/wiki/File:Toledo_-_Cristo_de_la_Luz_-_Fresco_-_Pant%C3%B3crator.JPG"},
    "griego-postura": {"img":"img/esquemas/postura.jpg","pie":"Evolución de la postura: arcaico, contrapposto y curva praxiteliana."},
    "romano-estilos": {"img":"img/esquemas-romano/estilos.jpg","pie":"Los cuatro estilos de la pintura pompeyana."},
    "islamico-planta-alhambra": {"img":"img/esquemas-islamico/planta-alhambra.jpg","titulo":"Plano general de la Alhambra","pie":"La Alhambra. 1 Alcazaba · 2 Puerta de la Justicia · 3 Mexuar · 4 Palacio de Comares · 5 Palacio de los Leones · 6 Palacio de Carlos V · 7 Partal · 8 Iglesia de Santa María · 9 Generalife.","credito":"Plano: R Prazeres (Wikimedia Commons, CC BY-SA 4.0). Números añadidos.","url":"https://commons.wikimedia.org/wiki/File:Alhambra_general_plan_(blank).png"},
    "islamico-planta-cordoba": {"img":"img/esquemas-islamico/planta-cordoba.jpg","titulo":"Planta de la Mezquita de Córdoba","pie":"Mezquita de Córdoba, las cinco etapas en colores. 1 patio · 2 alminar · 3 sala de oración · 4 puerta de San Esteban · 5 capilla de Villaviciosa · 6 macsura · 7 mihrab · 8 muro de la quibla.","credito":"Esquema propio según el plano de Azahara22 y R Prazeres (Wikimedia Commons, CC BY-SA 4.0).","url":"https://commons.wikimedia.org/wiki/File:Plano_de_la_Mezquita_de_C%C3%B3rdoba_(revised_with_labels_and_dates).jpg"},
    "islamico-planta-nazaries": {"img":"img/esquemas-islamico/planta-nazaries.jpg","titulo":"Plano de los Palacios Nazaríes","pie":"Palacios Nazaríes. Verde: Mexuar · naranja: Palacio de Comares (4 Patio de los Arrayanes, 7 Salón de Embajadores) · azul: Palacio de los Leones (18 patio y fuente, 20 Sala de las Dos Hermanas, 23 Sala de los Abencerrajes).","credito":"Plano: Constantin Uhde (según R. Contreras), Wikimedia Commons, dominio público. Colores añadidos.","url":"https://commons.wikimedia.org/wiki/File:116_Tafel_6_Grenada_Alhambra_-_Plano_del_Palacio_Arabe.jpg"},
    "romanico-conques": {"img":"img/esquemas-romanico/conques.jpg","pie":"Conques: 1 la cruz · 2 Cristo juez · 3 elegidos · 4 condenados · 5 Paraíso · 6 Infierno · 7 pesaje de las almas · 8 boca de Leviatán."},
    "romanico-seccion": {"img":"img/esquemas-romanico/seccion.jpg","pie":"Sección: 1 bóveda de cañón · 2 arco fajón · 3 nave central · 4 bóveda de arista · 5 tribuna (cuarto de cañón) · 6 pilar · 7 contrafuerte · 8 muro."},
    "romanico-tetramorfo": {"img":"img/esquemas-romanico/tetramorfo.jpg","pie":"Tahull: 1 hombre o ángel (Mateo) · 2 león (Marcos) · 3 toro (Lucas) · 4 águila (Juan) · S serafines."}
  },

  obras: [
    {
      id: "griego-partenon",
      nombre: "Partenón",
      tipo: "arquitectura",
      autor: "Ictino y Calícrates (decoración de Fidias)",
      autorCorto: "Ictino y Calícrates",
      fecha: "447-432 a.C.",
      periodo: "Arte griego · Clásico (s. V a.C.)",
      lugar: "Acrópolis de Atenas",
      rasgo: "Templo dórico, octástilo y períptero, con correcciones ópticas",
      clave: "Cumbre del clasicismo: perfección matemática al servicio de Atenea y de la gloria de Atenas.",
      img: "griego/partenon.jpg",
      foto: {"autor":"Steve Swayne","licencia":"CC BY 2.0","url":"https://commons.wikimedia.org/wiki/File:The_Parthenon_in_Athens.jpg"}
    },
    {
      id: "griego-cariatides",
      nombre: "Tribuna de las Cariátides del Erecteion",
      tipo: "arquitectura",
      autor: "Desconocido",
      autorCorto: null,
      fecha: "421-406 a.C.",
      periodo: "Arte griego · Clásico (s. V a.C.)",
      lugar: "Acrópolis de Atenas",
      rasgo: "Figuras femeninas que sustituyen a las columnas y sostienen el entablamento",
      clave: "Arquitectura y escultura se funden: la columna se convierte en mujer.",
      img: "griego/cariatides.jpg",
      foto: {"autor":"Coolcaesar","licencia":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Porch_of_the_Caryatids,_Erechtheion,_Acropolis_of_Athens,_From_Southeast.jpg"}
    },
    {
      id: "griego-epidauro",
      nombre: "Teatro de Epidauro",
      tipo: "arquitectura",
      autor: "Atribuido a Policleto el Joven",
      autorCorto: null,
      fecha: "s. IV a.C.",
      periodo: "Arte griego · Clásico (s. IV a.C.)",
      lugar: "Epidauro (Peloponeso)",
      rasgo: "Graderío apoyado en la ladera, orchestra circular y acústica excepcional",
      clave: "Proporción y acústica perfecta al servicio del culto y de la educación del ciudadano.",
      img: "griego/epidauro.jpg",
      foto: {"autor":"Olecorre","licencia":"CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Theatre_of_Epidaurus_OLC.jpg"}
    },
    {
      id: "griego-kouros",
      nombre: "Kouros de Anavysos (Kroisos)",
      tipo: "escultura",
      autor: "Desconocido",
      autorCorto: null,
      fecha: "h. 530 a.C.",
      periodo: "Arte griego · Arcaico",
      lugar: "Museo Arqueológico Nacional de Atenas",
      rasgo: "Frontalidad, rigidez, pierna izquierda adelantada y sonrisa arcaica",
      clave: "Arcaico en la postura, pero con una anatomía cada vez más natural.",
      img: "griego/kouros-anavysos.jpg",
      foto: {"autor":"Jebulon","licencia":"CC0 (dominio público)","url":"https://commons.wikimedia.org/wiki/File:Kouros_NAMA_3851_Athens_Greece.jpg"}
    },
    {
      id: "griego-discobolo",
      nombre: "Discóbolo",
      tipo: "escultura",
      autor: "Mirón",
      autorCorto: "Mirón",
      fecha: "h. 450 a.C.",
      periodo: "Arte griego · Clásico (s. V a.C.)",
      lugar: "Copia romana · Museo Nacional Romano",
      rasgo: "Movimiento congelado en el instante de máxima tensión, con el rostro sereno",
      clave: "Movimiento congelado en un instante, con el rostro sereno del ideal clásico.",
      img: "griego/discobolo.jpg",
      foto: {"autor":"Livioandronico2013","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Discobolus_in_National_Roman_Museum_Palazzo_Massimo_alle_Terme.JPG"}
    },
    {
      id: "griego-doriforo",
      nombre: "Doríforo",
      tipo: "escultura",
      autor: "Policleto",
      autorCorto: "Policleto",
      fecha: "h. 450-440 a.C.",
      periodo: "Arte griego · Clásico (s. V a.C.)",
      lugar: "Copia romana · Museo Arqueológico de Nápoles",
      rasgo: "Canon de 7 cabezas y contrapposto",
      clave: "El canon hecho escultura: 7 cabezas, contrapposto y equilibrio perfecto.",
      img: "griego/doriforo.jpg",
      foto: {"autor":"Yair Haklai","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Doryphoros_from_Pompeii_(Naples).jpg"}
    },
    {
      id: "griego-hermes",
      nombre: "Hermes con Dioniso niño",
      tipo: "escultura",
      autor: "Praxíteles",
      autorCorto: "Praxíteles",
      fecha: "h. 340 a.C.",
      periodo: "Arte griego · Clásico (s. IV a.C.)",
      lugar: "Museo de Olimpia",
      rasgo: "Curva praxiteliana en S, piel muy pulida y un dios humanizado en escena familiar",
      clave: "Dioses humanizados: gracia, curva en S y suavidad de la piel.",
      img: "griego/hermes-praxiteles.jpg",
      foto: {"autor":"Carole Raddato","licencia":"CC BY-SA 2.0","url":"https://commons.wikimedia.org/wiki/File:Hermes_bearing_the_infant_Dionysus,_traditionally_attributed_to_Praxiteles_and_dated_to_the_4th_century_BC,_discovered_in_1877_in_the_ruins_of_the_Temple_of_Hera_at_Olympia,_Archaeological_Museum_of_Olympia_(16373294135).jpg"}
    },
    {
      id: "griego-victoria",
      nombre: "Victoria de Samotracia",
      tipo: "escultura",
      autor: "Atribuida a Pitócrito de Rodas",
      autorCorto: null,
      fecha: "h. 190 a.C.",
      periodo: "Arte griego · Helenístico",
      lugar: "Museo del Louvre (París)",
      rasgo: "Alas abiertas y túnica agitada por el viento sobre la proa de un barco",
      clave: "Movimiento y viento en mármol: la teatralidad del helenismo.",
      img: "griego/victoria-samotracia.jpg",
      foto: {"autor":"Wilfredor","licencia":"CC0 (dominio público)","url":"https://commons.wikimedia.org/wiki/File:Nike_of_Samothrace_from_Paris.jpg"}
    },
    {
      id: "griego-pergamo",
      nombre: "Friso del Altar de Pérgamo (Atenea y Gea)",
      tipo: "escultura",
      autor: "Desconocido (encargo de Eumenes II)",
      autorCorto: null,
      fecha: "h. 180-160 a.C.",
      periodo: "Arte griego · Helenístico",
      lugar: "Pergamonmuseum (Berlín)",
      rasgo: "Gigantomaquia en altorrelieve, con cuerpos retorcidos en diagonal y pathos",
      clave: "Pathos y propaganda: la lucha de los dioses como victoria de Pérgamo.",
      img: "griego/pergamo-atenea-gea.jpg",
      foto: {"autor":"Miia Ranta","licencia":"CC BY-SA 2.0","url":"https://commons.wikimedia.org/wiki/File:Athena_and_Nike_fight_Alkyoneus,_Gaia_rises_up_from_the_ground_(5336871341).jpg"}
    },
    {
      id: "romano-maison-carree",
      nombre: "Maison Carrée de Nîmes",
      tipo: "arquitectura",
      autor: "Desconocido",
      autorCorto: null,
      fecha: "h. 16 a.C. (fecha discutida)",
      periodo: "Arte romano · Época de Augusto",
      lugar: "Nîmes (Francia)",
      rasgo: "Templo sobre podio, hexástilo y pseudoperíptero, de orden corintio",
      clave: "El templo romano «de manual»: podio, una sola fachada y columnas adosadas.",
      img: "romano/maison-carree.jpg",
      foto: {"autor":"Krzysztof Golik","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Maison_Carree_in_Nimes_(16).jpg"}
    },
    {
      id: "romano-panteon",
      nombre: "Panteón de Roma",
      tipo: "arquitectura",
      autor: "Arquitecto no conocido con seguridad (encargo de Adriano)",
      autorCorto: null,
      fecha: "h. 118-125 d.C.",
      periodo: "Arte romano · Trajano y Adriano",
      lugar: "Campo de Marte, Roma",
      rasgo: "Rotonda cubierta por una cúpula de hormigón con casetones y óculo",
      clave: "Un cielo de hormigón: la mayor cúpula de la Antigüedad.",
      img: "romano/panteon.jpg",
      foto: {"autor":"Julian Lupyan","licencia":"CC0 (dominio público)","url":"https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_of_the_Pantheon,_Rome,_Italy.jpg"}
    },
    {
      id: "romano-teatro-merida",
      nombre: "Teatro de Mérida",
      tipo: "arquitectura",
      autor: "Desconocido (promovido por Agripa)",
      autorCorto: null,
      fecha: "h. 16-15 a.C.",
      periodo: "Arte romano · Época de Augusto",
      lugar: "Mérida (Badajoz)",
      rasgo: "Cávea y orchestra semicirculares, con scaenae frons de dos pisos de columnas",
      clave: "El teatro romano: semicircular y cerrado por un monumental frente escénico.",
      img: "romano/teatro-merida.jpg",
      foto: {"autor":"Lmbuga (Luis Miguel Bugallo Sánchez)","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Teatro_romano_de_M%C3%A9rida._Espa%C3%B1a.jpg"}
    },
    {
      id: "romano-coliseo",
      nombre: "Coliseo de Roma",
      tipo: "arquitectura",
      autor: "Desconocido (encargo de Vespasiano y Tito)",
      autorCorto: null,
      fecha: "70-80 d.C.",
      periodo: "Arte romano · Dinastía Flavia",
      lugar: "Junto al Foro Romano, Roma",
      rasgo: "Planta elíptica y fachada de cuatro pisos con superposición de órdenes",
      clave: "Arcos que sostienen, columnas que decoran: el gran escenario del «pan y circo».",
      img: "romano/coliseo.jpg",
      foto: {"autor":"Nicholas Hartmann","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Rome_Colosseum_exterior_2.jpg"}
    },
    {
      id: "romano-acueducto-segovia",
      nombre: "Acueducto de Segovia",
      tipo: "arquitectura",
      autor: "Desconocido",
      autorCorto: null,
      fecha: "Finales s. I - inicios s. II d.C.",
      periodo: "Arte romano · Trajano y Adriano",
      lugar: "Segovia",
      rasgo: "Arcos de sillares de granito sin argamasa, en dos pisos en su parte más alta",
      clave: "Granito sin argamasa: la ingeniería romana al servicio de la ciudad.",
      img: "romano/acueducto-segovia.jpg",
      foto: {"autor":"Bernard Gagnon","licencia":"CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:Aqueduct_of_Segovia_08.jpg"}
    },
    {
      id: "romano-arco-tito",
      nombre: "Arco de Tito",
      tipo: "arquitectura",
      autor: "Desconocido (encargo de Domiciano)",
      autorCorto: null,
      fecha: "h. 81 d.C.",
      periodo: "Arte romano · Dinastía Flavia",
      lugar: "Vía Sacra, Roma",
      rasgo: "Un solo vano, columnas adosadas de capitel compuesto y ático con inscripción",
      clave: "Un arco que convierte la victoria militar en gloria eterna.",
      img: "romano/arco-tito.jpg",
      foto: {"autor":"Jebulon","licencia":"CC0 (dominio público)","url":"https://commons.wikimedia.org/wiki/File:Arch_Titus,_Forum_Romanum,_Rome,_Italy.jpg"}
    },
    {
      id: "romano-columna-trajano",
      nombre: "Columna de Trajano",
      tipo: "arquitectura",
      autor: "Desconocido",
      autorCorto: null,
      fecha: "113 d.C.",
      periodo: "Arte romano · Trajano y Adriano",
      lugar: "Foro de Trajano, Roma",
      rasgo: "Columna historiada con un friso helicoidal que da 23 vueltas al fuste",
      clave: "Un cómic de piedra que enrolla las victorias de Trajano.",
      img: "romano/columna-trajano.jpg",
      foto: {"autor":"Carlos Teixidor Cadenas","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Columna_de_Trajano_(Colonna_Traiana)._Roma,_Italia.jpg"}
    },
    {
      id: "romano-augusto-prima-porta",
      nombre: "Augusto de Prima Porta",
      tipo: "escultura",
      autor: "Desconocido",
      autorCorto: null,
      fecha: "Inicios s. I d.C.",
      periodo: "Arte romano · Época de Augusto",
      lugar: "Museos Vaticanos",
      rasgo: "Retrato toracato con contrapposto y gesto de arenga, idealizado al modo clásico",
      clave: "El emperador ideal: cuerpo de atleta griego al servicio de la propaganda.",
      img: "romano/augusto-prima-porta.jpg",
      foto: {"autor":"Till Niermann","licencia":"Dominio público","url":"https://commons.wikimedia.org/wiki/File:Statue-Augustus.jpg"}
    },
    {
      id: "romano-marco-aurelio",
      nombre: "Estatua ecuestre de Marco Aurelio",
      tipo: "escultura",
      autor: "Desconocido",
      autorCorto: null,
      fecha: "h. 176 d.C.",
      periodo: "Arte romano · Época de Marco Aurelio",
      lugar: "Museos Capitolinos, Roma",
      rasgo: "Bronce ecuestre: emperador sin armas con el brazo extendido y caballo en movimiento",
      clave: "La única gran estatua ecuestre romana que se ha conservado: el modelo del Renacimiento.",
      img: "romano/marco-aurelio.jpg",
      foto: {"autor":"Nicholas Hartmann","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Rome_Capitoline_Marcus_Aurelius_statue_original.jpg"}
    },
    {
      id: "islamico-mezquita-cordoba",
      nombre: "Mezquita de Córdoba",
      tipo: "arquitectura",
      autor: "Desconocido (promotores: Abderramán I, Abderramán II, Abderramán III, Alhakén II y Almanzor)",
      autorCorto: null,
      fecha: "785-988",
      periodo: "Arte islámico · Emirato y califato omeya",
      lugar: "Córdoba",
      rasgo: "Sala hipóstila con doble arquería (herradura y medio punto) y dovelas bicolores",
      clave: "Un bosque de columnas que crece con cada emir.",
      img: "islamico/mezquita-cordoba.jpg",
      foto: {"autor":"PerryPlanet","licencia":"Dominio público","url":"https://commons.wikimedia.org/wiki/File:Mezquita_arches_cordoba.jpg"}
    },
    {
      id: "islamico-aljaferia",
      nombre: "Aljafería de Zaragoza",
      tipo: "arquitectura",
      autor: "Atribuida a Al-Halifa Zuhayr (no es seguro); promotor: Al-Muqtadir",
      autorCorto: null,
      fecha: "h. 1065-1081",
      periodo: "Arte islámico · Reinos de taifas",
      lugar: "Zaragoza",
      rasgo: "Arcos mixtilíneos, polilobulados y entrecruzados de yeso que forman celosías",
      clave: "Arcos que ya no sostienen: decoran.",
      img: "islamico/aljaferia.jpg",
      foto: {"autor":"José Luis Filpo Cabana","licencia":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Fachada_del_p%C3%B3rtico_sur,_Patio_de_Sta._Isabel_(Aljafer%C3%ADa).jpg"}
    },
    {
      id: "islamico-giralda",
      nombre: "Giralda de Sevilla",
      tipo: "arquitectura",
      autor: "Ahmad ibn Baso (inicio) y Alí de Gomara; campanario renacentista de Hernán Ruiz II",
      autorCorto: "Ahmad ibn Baso y Alí de Gomara",
      fecha: "1184-1198 (alminar)",
      periodo: "Arte islámico · Almohade",
      lugar: "Sevilla",
      rasgo: "Alminar de planta cuadrada y ladrillo, con rampas interiores y paños de sebka",
      clave: "La austeridad almohade hecha torre.",
      img: "islamico/giralda.jpg",
      foto: {"autor":"Diliff","licencia":"CC BY-SA 3.0","url":"https://commons.wikimedia.org/wiki/File:La_Giralda,_Seville,_Spain_-_Sep_2009.jpg"}
    },
    {
      id: "islamico-alhambra",
      nombre: "La Alhambra de Granada",
      tipo: "arquitectura",
      autor: "Desconocido (promotores: Muhammad I, Yusuf I y Muhammad V)",
      autorCorto: null,
      fecha: "Desde 1238; palacios del s. XIV",
      periodo: "Arte islámico · Nazarí",
      lugar: "Granada",
      rasgo: "Patios con agua, columnas muy finas, yeserías y cúpulas de mocárabes",
      clave: "La última y más rica palabra del arte andalusí.",
      img: "islamico/alhambra.jpg",
      foto: {"autor":"Jebulon","licencia":"CC0 (dominio público)","url":"https://commons.wikimedia.org/wiki/File:Fountain_patio_de_los_Leones_Alhambra_Granada_Spain.jpg"}
    },
    {
      id: "islamico-torre-san-martin",
      nombre: "Torre de San Martín (Teruel)",
      tipo: "arquitectura",
      autor: "Desconocido; reforma de Quinto Pierres Vedel (1549-1551)",
      autorCorto: null,
      fecha: "1315-1316",
      periodo: "Arte islámico · Mudéjar",
      lugar: "Teruel",
      rasgo: "Torre de ladrillo con cerámica vidriada y estructura de alminar almohade",
      clave: "Arte cristiano con técnicas islámicas: el ladrillo se convierte en ornamento.",
      nota: "Obra extra: no está en la selección de obras de la PAU. Sirve para entender el arte mudéjar.",
      img: "islamico/torre-san-martin.jpg",
      foto: {"autor":"Malopez 21","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Teruel,_Torre_de_San_Mart%C3%ADn,_desde_la_plaza_de_P%C3%A9rez_Prado.jpg"}
    },
    {
      id: "romanico-fromista",
      nombre: "San Martín de Frómista",
      tipo: "arquitectura",
      pau: true,
      autor: "Desconocido (la mandó construir doña Mayor)",
      autorCorto: null,
      fecha: "2.ª mitad del s. XI (en obras en 1066)",
      periodo: "Arte románico · Románico pleno",
      lugar: "Frómista (Palencia)",
      rasgo: "Tres naves y tres ábsides, cimborrio octogonal sobre trompas y dos torres cilíndricas",
      clave: "El románico pleno, limpio y proporcionado, a pie de Camino.",
      img: "romanico/fromista.jpg",
      foto: {"autor":"José Luis Filpo Cabana","licencia":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:San_Mart%C3%ADn_de_Tours._Fr%C3%B3mista.jpg"}
    },
    {
      id: "romanico-santiago",
      nombre: "Catedral de Santiago de Compostela",
      tipo: "arquitectura",
      pau: true,
      autor: "Bernardo el Viejo, maestro Esteban y Bernardo el Joven",
      autorCorto: "Bernardo el Viejo y el maestro Esteban",
      fecha: "1075-1128 (consagración definitiva en 1211)",
      periodo: "Arte románico · Románico pleno",
      lugar: "Santiago de Compostela",
      rasgo: "Cruz latina con transepto de tres naves, tribuna y girola con capillas radiales",
      clave: "Una iglesia pensada para caminar alrededor de un santo.",
      img: "romanico/santiago.jpg",
      foto: {"autor":"Fernando Pascullo","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Santiago_Compostela_Cathedral_2023_-_Central_Nave.jpg"}
    },
    {
      id: "romanico-silos-duda",
      nombre: "La duda de santo Tomás (claustro de Silos)",
      tipo: "escultura",
      pau: true,
      autor: "Anónimo (primer o segundo maestro de Silos: discutido)",
      autorCorto: null,
      fecha: "Finales s. XI o 1.er cuarto del s. XII (discutida)",
      periodo: "Arte románico · Románico pleno",
      lugar: "Claustro de Santo Domingo de Silos (Burgos)",
      rasgo: "Relieve adaptado al pilar: apóstoles en tres filas iguales y Cristo, más grande, mostrando la llaga",
      clave: "Doce figuras iguales y una que rompe la simetría: Cristo resucitado.",
      img: "romanico/silos-duda.jpg",
      foto: {"autor":"Jl FilpoC","licencia":"CC BY 4.0","url":"https://commons.wikimedia.org/wiki/File:Duda_de_Santo_Tom%C3%A1s,_claustro_del_Monasterio_de_Silos.jpg"}
    },
    {
      id: "romanico-conques",
      nombre: "Tímpano del Juicio Final de Conques",
      tipo: "escultura",
      pau: true,
      autor: "Maestro de Conques (anónimo)",
      autorCorto: "Maestro de Conques",
      fecha: "1.ª mitad del s. XII (fecha discutida)",
      periodo: "Arte románico · Románico pleno",
      lugar: "Abadía de Santa Fe de Conques (Francia)",
      rasgo: "Tres registros con Cristo juez en la mandorla: elegidos a su derecha y condenados a su izquierda",
      clave: "El Juicio Final como un gran teatro en piedra para el peregrino.",
      img: "romanico/conques.jpg",
      foto: {"autor":"Tournasol7","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:Saint_Faith_abbey_church_in_Conques_(17).jpg"}
    },
    {
      id: "romanico-portico-gloria",
      nombre: "Pórtico de la Gloria",
      tipo: "escultura",
      pau: false,
      autor: "Maestro Mateo y su taller",
      autorCorto: "Maestro Mateo",
      fecha: "1168-1188",
      periodo: "Arte románico · Tardorrománico",
      lugar: "Nártex occidental de la catedral de Santiago",
      rasgo: "Tres arcos con tímpano y parteluz; figuras de rostros individualizados que dialogan",
      clave: "Una portada románica que ya anuncia el gótico: naturalismo y expresión.",
      img: "romanico/portico-gloria.jpg",
      foto: {"autor":"Chris06","licencia":"CC BY-SA 4.0","url":"https://commons.wikimedia.org/wiki/File:2007_Cathedral_of_Santiago_de_Compostela_(interior)_(1)_Portico_da_Gloria.jpg"}
    },
    {
      id: "romanico-tahull",
      nombre: "Pantocrátor de San Clemente de Tahull",
      tipo: "pintura",
      pau: false,
      autor: "Maestro de Tahull",
      autorCorto: "Maestro de Tahull",
      fecha: "h. 1123",
      periodo: "Arte románico · Románico (pintura bizantinizante)",
      lugar: "MNAC, Barcelona (procede de Tahull, Lleida)",
      rasgo: "Pantocrátor en mandorla con colores planos, líneas negras gruesas y frontalidad",
      clave: "Dios presente sobre el altar: la cumbre de la pintura románica bizantinizante.",
      img: "romanico/tahull.jpg",
      foto: {"autor":"Master of Taüll (reproducción)","licencia":"Dominio público","url":"https://commons.wikimedia.org/wiki/File:Pantocr%C3%A0tor_de_Ta%C3%BCll.jpg"}
    },
    {
      id: "romanico-san-sernin",
      nombre: "San Sernín de Toulouse",
      tipo: "arquitectura",
      pau: false,
      autor: "Desconocido",
      autorCorto: null,
      fecha: "Desde h. 1080 (altar consagrado en 1096)",
      periodo: "Arte románico · Románico pleno",
      lugar: "Toulouse (Francia)",
      rasgo: "Iglesia de peregrinación de ladrillo y piedra, con tribunas y bóveda de cañón",
      clave: "La planta gemela de Santiago, en el Languedoc.",
      img: "romanico/san-sernin.jpg",
      foto: {"autor":"PierreSelim","licencia":"CC BY 3.0","url":"https://commons.wikimedia.org/wiki/File:North_transepts_-_Basilique_Saint-Sernin_-_fixed_perspective_(cropped).jpg"}
    }
  ],

  preguntas: [
    /* ---------- Identifica la obra (con foto) ---------- */
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-partenon",
      texto: "¿Qué obra es esta?",
      correcta: "Partenón",
      incorrectas: ["Templo de Atenea Niké","Teatro de Epidauro","Friso del Altar de Pérgamo (Atenea y Gea)"],
      explicacion: "Partenón (Ictino y Calícrates, 447-432 a.C.). Cumbre del clasicismo: perfección matemática al servicio de Atenea y de la gloria de Atenas."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-cariatides",
      texto: "¿Qué obra es esta?",
      correcta: "Tribuna de las Cariátides del Erecteion",
      incorrectas: ["Templo de Atenea Niké","Teatro de Epidauro","Hermes con Dioniso niño"],
      explicacion: "Tribuna de las Cariátides del Erecteion (Desconocido, 421-406 a.C.). Arquitectura y escultura se funden: la columna se convierte en mujer."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-epidauro",
      texto: "¿Qué obra es esta?",
      correcta: "Teatro de Epidauro",
      incorrectas: ["Templo de Atenea Niké","Partenón","Tribuna de las Cariátides del Erecteion"],
      explicacion: "Teatro de Epidauro (Atribuido a Policleto el Joven, s. IV a.C.). Proporción y acústica perfecta al servicio del culto y de la educación del ciudadano."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-kouros",
      texto: "¿Qué obra es esta?",
      correcta: "Kouros de Anavysos (Kroisos)",
      incorrectas: ["Doríforo","Venus de Milo","Apoxiómeno"],
      explicacion: "Kouros de Anavysos (Kroisos) (Desconocido, h. 530 a.C.). Arcaico en la postura, pero con una anatomía cada vez más natural."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-discobolo",
      texto: "¿Qué obra es esta?",
      correcta: "Discóbolo",
      incorrectas: ["Metopa del Partenón (lapita y centauro)","Doríforo","Friso del Altar de Pérgamo (Atenea y Gea)"],
      explicacion: "Discóbolo (Mirón, h. 450 a.C.). Movimiento congelado en un instante, con el rostro sereno del ideal clásico."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-doriforo",
      texto: "¿Qué obra es esta?",
      correcta: "Doríforo",
      incorrectas: ["Discóbolo","Metopa del Partenón (lapita y centauro)","Kouros de Anavysos (Kroisos)"],
      explicacion: "Doríforo (Policleto, h. 450-440 a.C.). El canon hecho escultura: 7 cabezas, contrapposto y equilibrio perfecto."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-hermes",
      texto: "¿Qué obra es esta?",
      correcta: "Hermes con Dioniso niño",
      incorrectas: ["Apoxiómeno","Discóbolo","Auriga de Delfos"],
      explicacion: "Hermes con Dioniso niño (Praxíteles, h. 340 a.C.). Dioses humanizados: gracia, curva en S y suavidad de la piel."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-victoria",
      texto: "¿Qué obra es esta?",
      correcta: "Victoria de Samotracia",
      incorrectas: ["Venus de Milo","Friso del Altar de Pérgamo (Atenea y Gea)","Hermes con Dioniso niño"],
      explicacion: "Victoria de Samotracia (Atribuida a Pitócrito de Rodas, h. 190 a.C.). Movimiento y viento en mármol: la teatralidad del helenismo."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-pergamo",
      texto: "¿Qué obra es esta?",
      correcta: "Friso del Altar de Pérgamo (Atenea y Gea)",
      incorrectas: ["Victoria de Samotracia","Venus de Milo","Apoxiómeno"],
      explicacion: "Friso del Altar de Pérgamo (Atenea y Gea) (Desconocido (encargo de Eumenes II), h. 180-160 a.C.). Pathos y propaganda: la lucha de los dioses como victoria de Pérgamo."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-maison-carree",
      texto: "¿Qué obra es esta?",
      correcta: "Maison Carrée de Nîmes",
      incorrectas: ["Teatro de Mérida","Basílica de Majencio y Constantino","Puente de Alcántara"],
      explicacion: "Maison Carrée de Nîmes (Desconocido, h. 16 a.C. (fecha discutida)). El templo romano «de manual»: podio, una sola fachada y columnas adosadas."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-panteon",
      texto: "¿Qué obra es esta?",
      correcta: "Panteón de Roma",
      incorrectas: ["Acueducto de Segovia","Puente de Alcántara","Columna de Trajano"],
      explicacion: "Panteón de Roma (Arquitecto no conocido con seguridad (encargo de Adriano), h. 118-125 d.C.). Un cielo de hormigón: la mayor cúpula de la Antigüedad."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-teatro-merida",
      texto: "¿Qué obra es esta?",
      correcta: "Teatro de Mérida",
      incorrectas: ["Maison Carrée de Nîmes","Panteón de Roma","Columna de Trajano"],
      explicacion: "Teatro de Mérida (Desconocido (promovido por Agripa), h. 16-15 a.C.). El teatro romano: semicircular y cerrado por un monumental frente escénico."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-coliseo",
      texto: "¿Qué obra es esta?",
      correcta: "Coliseo de Roma",
      incorrectas: ["Arco de Tito","Columna de Trajano","Maison Carrée de Nîmes"],
      explicacion: "Coliseo de Roma (Desconocido (encargo de Vespasiano y Tito), 70-80 d.C.). Arcos que sostienen, columnas que decoran: el gran escenario del «pan y circo»."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-acueducto-segovia",
      texto: "¿Qué obra es esta?",
      correcta: "Acueducto de Segovia",
      incorrectas: ["Columna de Trajano","Panteón de Roma","Puente de Alcántara"],
      explicacion: "Acueducto de Segovia (Desconocido, Finales s. I - inicios s. II d.C.). Granito sin argamasa: la ingeniería romana al servicio de la ciudad."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-arco-tito",
      texto: "¿Qué obra es esta?",
      correcta: "Arco de Tito",
      incorrectas: ["Coliseo de Roma","Puente de Alcántara","Teatro de Mérida"],
      explicacion: "Arco de Tito (Desconocido (encargo de Domiciano), h. 81 d.C.). Un arco que convierte la victoria militar en gloria eterna."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-columna-trajano",
      texto: "¿Qué obra es esta?",
      correcta: "Columna de Trajano",
      incorrectas: ["Panteón de Roma","Acueducto de Segovia","Puente de Alcántara"],
      explicacion: "Columna de Trajano (Desconocido, 113 d.C.). Un cómic de piedra que enrolla las victorias de Trajano."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-augusto-prima-porta",
      texto: "¿Qué obra es esta?",
      correcta: "Augusto de Prima Porta",
      incorrectas: ["Relieve de la Columna de Trajano","Relieve del Arco de Tito: el botín de Jerusalén","Estatua ecuestre de Marco Aurelio"],
      explicacion: "Augusto de Prima Porta (Desconocido, Inicios s. I d.C.). El emperador ideal: cuerpo de atleta griego al servicio de la propaganda."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-marco-aurelio",
      texto: "¿Qué obra es esta?",
      correcta: "Estatua ecuestre de Marco Aurelio",
      incorrectas: ["Relieve del Arco de Tito: el botín de Jerusalén","Relieve de la Columna de Trajano","Augusto de Prima Porta"],
      explicacion: "Estatua ecuestre de Marco Aurelio (Desconocido, h. 176 d.C.). La única gran estatua ecuestre romana que se ha conservado: el modelo del Renacimiento."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "islamico-mezquita-cordoba",
      texto: "¿Qué obra es esta?",
      correcta: "Mezquita de Córdoba",
      incorrectas: ["Santa Sofía de Constantinopla","Aljafería de Zaragoza","Giralda de Sevilla"],
      explicacion: "Mezquita de Córdoba (Desconocido (promotores: Abderramán I, Abderramán II, Abderramán III, Alhakén II y Almanzor), 785-988). Un bosque de columnas que crece con cada emir."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "islamico-aljaferia",
      texto: "¿Qué obra es esta?",
      correcta: "Aljafería de Zaragoza",
      incorrectas: ["Mezquita de Córdoba","Torre de San Martín (Teruel)","La Alhambra de Granada"],
      explicacion: "Aljafería de Zaragoza (Atribuida a Al-Halifa Zuhayr (no es seguro); promotor: Al-Muqtadir, h. 1065-1081). Arcos que ya no sostienen: decoran."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "islamico-giralda",
      texto: "¿Qué obra es esta?",
      correcta: "Giralda de Sevilla",
      incorrectas: ["Mezquita de Córdoba","La Alhambra de Granada","Aljafería de Zaragoza"],
      explicacion: "Giralda de Sevilla (Ahmad ibn Baso y Alí de Gomara, 1184-1198 (alminar)). La austeridad almohade hecha torre."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "islamico-alhambra",
      texto: "¿Qué obra es esta?",
      correcta: "La Alhambra de Granada",
      incorrectas: ["Aljafería de Zaragoza","Mezquita de Córdoba","Santa Sofía de Constantinopla"],
      explicacion: "La Alhambra de Granada (Desconocido (promotores: Muhammad I, Yusuf I y Muhammad V), Desde 1238; palacios del s. XIV). La última y más rica palabra del arte andalusí."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "islamico-torre-san-martin",
      texto: "¿Qué obra es esta?",
      correcta: "Torre de San Martín (Teruel)",
      incorrectas: ["Giralda de Sevilla","La Alhambra de Granada","Mezquita de Córdoba"],
      explicacion: "Torre de San Martín (Teruel) (Desconocido; reforma de Quinto Pierres Vedel (1549-1551), 1315-1316). Arte cristiano con técnicas islámicas: el ladrillo se convierte en ornamento."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romanico-fromista",
      texto: "¿Qué obra es esta?",
      correcta: "San Martín de Frómista",
      incorrectas: ["Catedral de Santiago de Compostela","San Sernín de Toulouse","Catedral de Durham"],
      explicacion: "San Martín de Frómista (Desconocido (la mandó construir doña Mayor), 2.ª mitad del s. XI (en obras en 1066)). El románico pleno, limpio y proporcionado, a pie de Camino."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romanico-santiago",
      texto: "¿Qué obra es esta?",
      correcta: "Catedral de Santiago de Compostela",
      incorrectas: ["San Martín de Frómista","San Sernín de Toulouse","Catedral de Durham"],
      explicacion: "Catedral de Santiago de Compostela (Bernardo el Viejo y el maestro Esteban, 1075-1128 (consagración definitiva en 1211)). Una iglesia pensada para caminar alrededor de un santo."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romanico-silos-duda",
      texto: "¿Qué obra es esta?",
      correcta: "La duda de santo Tomás (claustro de Silos)",
      incorrectas: ["Tímpano del Juicio Final de Conques","Pórtico de la Gloria","Catedral de Santiago de Compostela"],
      explicacion: "La duda de santo Tomás (claustro de Silos) (Anónimo (primer o segundo maestro de Silos: discutido), Finales s. XI o 1.er cuarto del s. XII (discutida)). Doce figuras iguales y una que rompe la simetría: Cristo resucitado."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romanico-conques",
      texto: "¿Qué obra es esta?",
      correcta: "Tímpano del Juicio Final de Conques",
      incorrectas: ["La duda de santo Tomás (claustro de Silos)","Pórtico de la Gloria","San Sernín de Toulouse"],
      explicacion: "Tímpano del Juicio Final de Conques (Maestro de Conques, 1.ª mitad del s. XII (fecha discutida)). El Juicio Final como un gran teatro en piedra para el peregrino."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romanico-portico-gloria",
      texto: "¿Qué obra es esta?",
      correcta: "Pórtico de la Gloria",
      incorrectas: ["Tímpano del Juicio Final de Conques","La duda de santo Tomás (claustro de Silos)","Conjunto de Pisa"],
      explicacion: "Pórtico de la Gloria (Maestro Mateo, 1168-1188). Una portada románica que ya anuncia el gótico: naturalismo y expresión."
    },
    {
      tema: "obras",
      nivel: "extremo",
      texto: "¿Cuál de estas imágenes es el Pantocrátor de San Clemente de Tahull?",
      correcta: "Pantocrátor de San Clemente de Tahull",
      incorrectas: ["Cristo en Majestad del Panteón Real de San Isidoro (León)","Pantocrátor de la iglesia de San Justo (Segovia)","Pantocrátor del Cristo de la Luz (Toledo)"],
      imagenes: ["romanico-tahull","pantocrator-leon","pantocrator-segovia","pantocrator-toledo"],
      explicacion: "Pantocrátor de San Clemente de Tahull (Maestro de Tahull, h. 1123). Pantocrátor en mandorla con colores planos, líneas negras gruesas y frontalidad. Dios presente sobre el altar: la cumbre de la pintura románica bizantinizante."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romanico-san-sernin",
      texto: "¿Qué obra es esta?",
      correcta: "San Sernín de Toulouse",
      incorrectas: ["San Martín de Frómista","Catedral de Santiago de Compostela","Catedral de Espira"],
      explicacion: "San Sernín de Toulouse (Desconocido, Desde h. 1080 (altar consagrado en 1096)). La planta gemela de Santiago, en el Languedoc."
    },

    /* ---------- Arte griego ---------- */
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿Cuáles fueron los nuevos centros culturales de la época helenística?",
      correcta: "Pérgamo, Alejandría y Rodas",
      incorrectas: ["Atenas, Esparta y Corinto","Roma, Cartago y Mérida","Cnosos, Micenas y Tirinto"],
      explicacion: "Tras la muerte de Alejandro surgen reinos con nuevas capitales culturales: Pérgamo, Alejandría y Rodas."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿Qué victoria política simboliza la gigantomaquia del Altar de Pérgamo?",
      correcta: "La de los reyes de Pérgamo sobre los gálatas",
      incorrectas: ["La de Atenas sobre los persas","La de Roma sobre Cartago","La de Esparta sobre Atenas"],
      explicacion: "El friso es propaganda: los dioses (el orden) vencen a los gigantes (el caos), como Pérgamo vence a los gálatas."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿Por qué el Erecteion tiene una planta irregular?",
      correcta: "Reunía varios cultos y se adaptó al desnivel del terreno",
      incorrectas: ["Porque quedó sin terminar","Porque lo reformaron los romanos","Porque es de época arcaica"],
      explicacion: "Reunía cultos a Atenea, Poseidón y el rey Erecteo, en el lugar del mito fundacional de Atenas."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿Qué rey de Pérgamo encargó el Altar de Zeus?",
      correcta: "Eumenes II",
      incorrectas: ["Filipo II","Pericles","Alejandro Magno"],
      explicacion: "Su friso, de unos 113 m de largo, rodeaba el altar. Hoy está en el Pergamonmuseum de Berlín."
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿Cuál fue el primer gran desnudo femenino de la escultura griega?",
      correcta: "La Afrodita de Cnido, de Praxíteles",
      incorrectas: ["La Venus de Milo","La Victoria de Samotracia","La Dama de Auxerre"],
      explicacion: "Praxíteles, en el s. IV a.C., realizó la Afrodita de Cnido."
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿A qué escuela helenística pertenece el Laocoonte y sus hijos?",
      correcta: "Rodas",
      incorrectas: ["Pérgamo","Alejandría","Atenas"],
      explicacion: "La escuela de Rodas hace grupos grandiosos y teatrales: Laocoonte y la Victoria de Samotracia."
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿Qué obra helenística pertenece a la tendencia clasicista, que recupera la serenidad?",
      correcta: "Venus de Milo",
      incorrectas: ["Laocoonte y sus hijos","Gálata moribundo","Friso del Altar de Pérgamo"],
      explicacion: "En el helenismo conviven obras dramáticas con otras que recuperan el ideal clásico, como la Venus de Milo."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿Cómo se unían los sillares de mármol de un templo griego?",
      correcta: "Sin argamasa, con grapas de metal",
      incorrectas: ["Con cemento romano","Con barro y paja","Con clavos de madera"],
      explicacion: "Los bloques se colocan sin argamasa y se unen con grapas metálicas."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "griego",
      texto: "Un templo con columnas solo en la fachada delantera y en la trasera es…",
      correcta: "Anfipróstilo",
      incorrectas: ["Períptero","Octástilo","Díptero"],
      explicacion: "Como el templo de Atenea Niké: cuatro columnas delante y cuatro detrás, ninguna en los lados."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "griego",
      texto: "Error frecuente: ¿qué concepto NO debes usar para describir el Doríforo?",
      correcta: "Curva praxiteliana",
      incorrectas: ["Contrapposto","Canon de 7 cabezas","Equilibrio cruzado"],
      explicacion: "El Doríforo es del siglo V: hablamos de contrapposto. La curva praxiteliana es del siglo IV.",
      esquema: "griego-postura"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "griego",
      texto: "¿Qué es el «equilibrio cruzado» del Doríforo?",
      correcta: "La pierna en tensión se opone al brazo relajado, y a la inversa",
      incorrectas: ["Los dos brazos y las dos piernas están en tensión","El cuerpo forma una S apoyada en un tronco","La cabeza mira en sentido contrario al disco"],
      explicacion: "Es el perfeccionamiento del contrapposto que hace Policleto.",
      esquema: "griego-postura"
    },

    /* ---------- Arte romano ---------- */
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Qué edicto hizo del cristianismo la religión oficial del Imperio en el 380?",
      correcta: "El Edicto de Tesalónica, de Teodosio",
      incorrectas: ["El Edicto de Milán, de Constantino","El Edicto de Roma, de Trajano","El Edicto de Tesalónica, de Constantino"],
      explicacion: "Teodosio lo promulgó el 27 de febrero del 380."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Por qué no se fundió la estatua ecuestre de Marco Aurelio en la Edad Media?",
      correcta: "Se creyó que representaba a Constantino",
      incorrectas: ["Estuvo enterrada hasta el Renacimiento","Se creyó que representaba a san Pedro","Estaba hecha de un mármol sin valor"],
      explicacion: "Pasó por una imagen del emperador cristiano. Hoy el original está en los Museos Capitolinos."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿De quién es el nombre que aparece en la inscripción de la fachada del Panteón?",
      correcta: "De Agripa",
      incorrectas: ["De Adriano","De Augusto","De Trajano"],
      explicacion: "Adriano lo reconstruyó tras un incendio y mantuvo la inscripción del templo anterior, el de Agripa."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Qué escena principal aparece en la coraza del Augusto de Prima Porta?",
      correcta: "La devolución de los estandartes por los partos",
      incorrectas: ["La rendición de los dacios","El triunfo sobre Jerusalén","La fundación de Roma"],
      explicacion: "Los partos devolvieron los estandartes romanos en el 20 a.C."
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿En qué material está hecho el Apolo de Veyes?",
      correcta: "Terracota",
      incorrectas: ["Mármol","Bronce","Granito"],
      explicacion: "La escultura etrusca es sobre todo funeraria, en bronce y terracota."
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Qué planta suelen tener baptisterios, mausoleos y martyria?",
      correcta: "Circular",
      incorrectas: ["Basilical de cinco naves","Elíptica","Rectangular con podio"],
      explicacion: "Por ejemplo, Santa Constanza en Roma o Centcelles en Tarragona."
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Qué hecho marca el inicio del cuarto estilo pompeyano?",
      correcta: "El terremoto del 62 d.C.",
      incorrectas: ["La erupción del 79 d.C.","La muerte de Augusto","El Edicto de Milán"],
      explicacion: "Recupera arquitecturas más complejas, con efectos teatrales como cortinas y máscaras.",
      esquema: "romano-estilos"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Qué relación hay entre la altura y el diámetro del Panteón?",
      correcta: "Son iguales, unos 43 m",
      incorrectas: ["La altura es el doble que el diámetro","El diámetro es el doble que la altura","Son iguales, unos 9 m"],
      explicacion: "Por eso dentro cabría una esfera perfecta."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Para qué servían las ménsulas del ático del Coliseo?",
      correcta: "Para sujetar el velarium, un gran toldo",
      incorrectas: ["Para sostener las estatuas de los emperadores","Para recoger el agua de lluvia","Para sujetar el telón del escenario"],
      explicacion: "El ático tiene pilastras y ménsulas para el velarium."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Por qué el relieve de la Columna de Trajano es poco profundo?",
      correcta: "Para no alterar la silueta de la columna",
      incorrectas: ["Porque el mármol era muy blando","Porque iba a cubrirse con estuco","Por falta de tiempo para tallarlo"],
      explicacion: "Es un bajorrelieve de narración continua, como un rollo de papiro."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romano",
      texto: "¿Cómo se llama el canal por el que corre el agua en lo alto del acueducto?",
      correcta: "Specus",
      incorrectas: ["Impluvium","Velarium","Decumanus"],
      explicacion: "Tiene una ligera pendiente para que el agua baje sola."
    },

    /* ---------- Arte islámico ---------- */
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Cuándo construyó Muhammad V el Palacio de los Leones?",
      correcta: "Tras recuperar el trono en 1362",
      incorrectas: ["Justo después de la conquista de Granada","Durante el califato de Córdoba","Tras la batalla de las Navas de Tolosa"],
      explicacion: "El Palacio de los Leones es de su segundo reinado, 1362-1391."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Qué se hizo con la mezquita mayor almohade de Sevilla tras la conquista cristiana?",
      correcta: "Se demolió para construir la catedral gótica, pero se conservó el alminar",
      incorrectas: ["Se conservó entera como catedral","Se convirtió en palacio real","Se abandonó y se arruinó con el alminar"],
      explicacion: "El alminar se convirtió en campanario; Hernán Ruiz II le añadió el cuerpo de campanas renacentista (1558-1568)."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Qué significa la palabra árabe mudayyan, de la que viene «mudéjar»?",
      correcta: "Aquel a quien se ha permitido quedarse",
      incorrectas: ["El que vive junto al río","El que construye con ladrillo","El que viene del norte de África"],
      explicacion: "Los mudéjares eran musulmanes a los que se permitió quedarse en los reinos cristianos."
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿En qué año empieza el emirato independiente de Córdoba?",
      correcta: "756",
      incorrectas: ["711","785","929"],
      explicacion: "En 756 Abderramán I creó un emirato independiente. (El borrador dice 755.)"
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Cuál es la zona más antigua de la Alhambra?",
      correcta: "La Alcazaba (Torre de la Vela, 1238-1279)",
      incorrectas: ["El Palacio de los Leones","El Palacio de Comares","El Palacio de Carlos V"],
      explicacion: "La Alcazaba es la zona militar y la más antigua del conjunto.",
      esquema: "islamico-planta-alhambra"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "islamico",
      texto: "En esta planta de la Mezquita de Córdoba, ¿qué es el número 7?",
      correcta: "El mihrab",
      incorrectas: ["El alminar","La puerta de San Esteban","La capilla de Villaviciosa"],
      explicacion: "El mihrab de Alhakén II está en el muro de la quibla (8), con la macsura (6) delante.",
      imagen: "islamico-planta-cordoba"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Hacia dónde mira el muro de la quibla (8) de la Mezquita de Córdoba?",
      correcta: "Al sur, no hacia La Meca",
      incorrectas: ["Exactamente hacia La Meca, al sureste","Al norte, hacia el río","Al este, hacia Jerusalén"],
      explicacion: "Es un dato discutido: se debe a una tradición de al-Ándalus y el Magreb.",
      imagen: "islamico-planta-cordoba"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "islamico",
      texto: "En este plano de los Palacios Nazaríes, ¿qué palacio es la zona azul?",
      correcta: "El Palacio de los Leones",
      incorrectas: ["El Palacio de Comares","El Mexuar","El Palacio de Carlos V"],
      explicacion: "El 18 es el Patio de los Leones con su fuente; el 20, la Sala de las Dos Hermanas, y el 23, la de los Abencerrajes.",
      imagen: "islamico-planta-nazaries"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Con qué alminares forma una familia la Giralda?",
      correcta: "Con la Kutubía de Marrakech y la torre Hasán de Rabat",
      incorrectas: ["Con la torre de San Martín y la de El Salvador","Con los minaretes de Santa Sofía","Con el alminar de Abderramán III en Córdoba"],
      explicacion: "Los tres son alminares almohades."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Qué tiene de especial la estructura de la Torre de San Martín de Teruel?",
      correcta: "Son dos torres, una dentro de otra, con la escalera entre ambas",
      incorrectas: ["Tiene 35 rampas en lugar de escaleras","Se apoya en pechinas","Es de sillares de granito sin argamasa"],
      explicacion: "Imita la estructura del alminar almohade. Además es una torre-puerta: por debajo pasa una calle."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Qué es una pechina?",
      correcta: "Un triángulo curvo que permite pasar de una planta cuadrada a una cúpula",
      incorrectas: ["Una moldura rectangular que enmarca un arco","La cara interior de un arco","Un remate de bolas de metal"],
      explicacion: "La cúpula de Santa Sofía, de unos 31 m, se apoya en cuatro arcos mediante pechinas."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "islamico",
      texto: "¿Qué arcos tomó el arte islámico del Próximo Oriente?",
      correcta: "El apuntado y el lobulado",
      incorrectas: ["El de herradura","El de medio punto","El mixtilíneo y el entrecruzado"],
      explicacion: "El de herradura es visigodo y el de medio punto, romano."
    },

    /* ---------- Arte románico ---------- */
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "romanico",
      texto: "Según la tradición, ¿quién identificó el sepulcro del apóstol?",
      correcta: "El obispo Teodomiro de Iria",
      incorrectas: ["El abad Hugo de Semur","Diego Gelmírez","Gotescalco de Le Puy"],
      explicacion: "El ermitaño Pelayo vio unas luces sobre un sepulcro, y el obispo lo identificó como el de Santiago."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Quién impulsó la catedral de Santiago y fue su primer arzobispo?",
      correcta: "Diego Gelmírez",
      incorrectas: ["Diego Peláez","Teodomiro de Iria","Hugo de Semur"],
      explicacion: "Santiago fue arzobispado desde 1120. La obra la había iniciado el obispo Diego Peláez en 1075."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Qué rey encargó el Pórtico de la Gloria al maestro Mateo?",
      correcta: "Fernando II de León",
      incorrectas: ["Alfonso II de Asturias","Alfonso VI de Castilla y León","Sancho Ramírez de Aragón"],
      explicacion: "Le pagaba 100 maravedíes al año."
    },
    {
      tema: "contexto",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Qué personaje histórico aparece entre los elegidos del tímpano de Conques?",
      correcta: "Carlomagno",
      incorrectas: ["Alfonso VI","Guillermo el Conquistador","Constantino"],
      explicacion: "Lo lleva un abad: así se exalta al monasterio.",
      esquema: "romanico-conques"
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Qué obra pertenece al primer románico?",
      correcta: "San Vicente de Cardona",
      incorrectas: ["La catedral de Santiago","El Pórtico de la Gloria","Santa Fe de Conques"],
      explicacion: "Iglesia lombarda, con bandas lombardas y arquillos ciegos."
    },
    {
      tema: "etapas",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Qué obra pertenece al tardorrománico?",
      correcta: "La catedral vieja de Salamanca",
      incorrectas: ["San Martín del Canigó","Santa Fe de Conques","San Isidoro de León"],
      explicacion: "Con el Pórtico de la Gloria y Zamora, es de la transición al gótico."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Qué bóveda cubre la tribuna de la catedral de Santiago?",
      correcta: "De cuarto de cañón",
      incorrectas: ["De arista","De crucería","De cañón apuntado"],
      explicacion: "Contrarresta el empuje de la bóveda central y lo lleva a muros y contrafuertes.",
      esquema: "romanico-seccion"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Qué aparece en el Infierno del tímpano de Conques?",
      correcta: "La boca de Leviatán y Satanás",
      incorrectas: ["El Árbol de Jesé","Abraham bajo arquerías","Los 24 ancianos"],
      explicacion: "Su caos contrasta con el orden sereno del Paraíso.",
      esquema: "romanico-conques"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Qué dice el libro del Pantocrátor de Tahull?",
      correcta: "«Ego sum lux mundi»",
      incorrectas: ["«Misit me Dominus»","«Ora et labora»","«Pax vobis»"],
      explicacion: "«Yo soy la luz del mundo». «Misit me Dominus» es la cartela de Santiago en el Pórtico de la Gloria."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romanico",
      texto: "¿Qué figura ocupa el parteluz del Pórtico de la Gloria?",
      correcta: "Santiago sentado",
      incorrectas: ["Cristo juez","San Pedro con las llaves","El maestro Mateo arrodillado"],
      explicacion: "Lleva la cartela «Misit me Dominus». Debajo está el Árbol de Jesé."
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romanico",
      texto: "En el tetramorfo, ¿qué símbolo corresponde a san Lucas?",
      correcta: "El toro",
      incorrectas: ["El león","El águila","El hombre o ángel"],
      explicacion: "Mateo: hombre o ángel. Marcos: león. Juan: águila.",
      esquema: "romanico-tetramorfo"
    }
  ]
};
