/* =====================================================================
   ACTIVIDAD: REPASO GENERAL (arte griego, romano, islámico y románico)
   ---------------------------------------------------------------------
   75 preguntas fijas. Todo el contenido sale de las otras cuatro
   actividades (y, por tanto, de los apuntes de clase):
   - 30 preguntas con la foto de una obra («¿Qué obra es esta?»
     y «¿A qué arte pertenece esta obra?»), tema "obras".
   - 45 preguntas de texto copiadas tal cual de cada unidad
     ("unidad" indica de cuál), 2 de ellas con una imagen junto al enunciado.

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
    "griego-ordenes": {"img":"img/esquemas/ordenes.jpg","pie":"Los tres órdenes griegos: dórico, jónico y corintio."},
    "griego-postura": {"img":"img/esquemas/postura.jpg","pie":"Evolución de la postura: arcaico, contrapposto y curva praxiteliana."},
    "romano-coliseo": {"img":"img/esquemas-romano/coliseo.jpg","pie":"La fachada del Coliseo: superposición de órdenes."},
    "romano-templo": {"img":"img/esquemas-romano/templo.jpg","pie":"Templo griego y templo romano en planta."},
    "islamico-planta-cordoba": {"img":"img/esquemas-islamico/planta-cordoba.jpg","titulo":"Planta de la Mezquita de Córdoba","pie":"Mezquita de Córdoba, las cinco etapas en colores. 1 patio · 2 alminar · 3 sala de oración · 4 puerta de San Esteban · 5 capilla de Villaviciosa · 6 macsura · 7 mihrab · 8 muro de la quibla.","credito":"Esquema propio según el plano de Azahara22 y R Prazeres (Wikimedia Commons, CC BY-SA 4.0).","url":"https://commons.wikimedia.org/wiki/File:Plano_de_la_Mezquita_de_C%C3%B3rdoba_(revised_with_labels_and_dates).jpg"},
    "islamico-mezquita": {"img":"img/esquemas-islamico/mezquita.jpg","titulo":"Esquema de la mezquita","pie":"Esquema de la mezquita: patio (sahn) con fuente de abluciones, sala de oración (haram), muro de la quibla, mihrab, mimbar y macsura.","credito":"Dibujo de elaboración propia."},
    "islamico-arcos": {"img":"img/esquemas-islamico/arcos.jpg","titulo":"Los arcos","pie":"Los arcos del arte hispanomusulmán: herradura califal, polilobulado, herradura apuntada y arcos entrecruzados.","credito":"Dibujo de elaboración propia."},
    "islamico-arrayanes": {"img":"img/esquemas-islamico/arrayanes.jpg","titulo":"Patio de los Arrayanes (Alhambra)","pie":"Patio de los Arrayanes (Palacio de Comares, Alhambra): la alberca refleja los pórticos.","credito":"Foto: Jebulon · CC0 · Wikimedia Commons.","url":"https://commons.wikimedia.org/wiki/File:Patio_de_los_Arrayanes_Alhambra_Granada_Spain.jpg"},
    "romanico-seccion": {"img":"img/esquemas-romanico/seccion.jpg","pie":"Sección: 1 bóveda de cañón · 2 arco fajón · 3 nave central · 4 bóveda de arista · 5 tribuna (cuarto de cañón) · 6 pilar · 7 contrafuerte · 8 muro."},
    "romanico-portada": {"img":"img/esquemas-romanico/portada.jpg","pie":"Portada: 1 tímpano · 2 arquivoltas · 3 chambrana · 4 dintel · 5 parteluz · 6 jambas con columnas · 7 capitel · 8 tetramorfo."},
    "romanico-santiago": {"img":"img/esquemas-romanico/planta-santiago.jpg","pie":"Santiago: 1 pórtico · 2-3 naves · 4 crucero · 5 transepto · 6 Platerías · 7 Azabachería · 8 presbiterio · 9 girola · 10 capillas radiales · 11 absidiolos."},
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
    }
  ],

  preguntas: [
    /* ---------- Identifica la obra (con foto) ---------- */
    {
      tema: "obras",
      nivel: "basico",
      obra: "griego-partenon",
      texto: "¿Qué obra es esta?",
      correcta: "Partenón",
      incorrectas: ["Puente de Alcántara","Arco de Tito","Aljafería de Zaragoza"],
      explicacion: "Partenón (Ictino y Calícrates, 447-432 a.C.). Cumbre del clasicismo: perfección matemática al servicio de Atenea y de la gloria de Atenas."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "griego-discobolo",
      texto: "¿Qué obra es esta?",
      correcta: "Discóbolo",
      incorrectas: ["La duda de santo Tomás (claustro de Silos)","Estatua ecuestre de Marco Aurelio","Relieve de la Columna de Trajano"],
      explicacion: "Discóbolo (Mirón, h. 450 a.C.). Movimiento congelado en un instante, con el rostro sereno del ideal clásico."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "romano-coliseo",
      texto: "¿Qué obra es esta?",
      correcta: "Coliseo de Roma",
      incorrectas: ["Catedral de Durham","Partenón","Torre de San Martín (Teruel)"],
      explicacion: "Coliseo de Roma (Desconocido (encargo de Vespasiano y Tito), 70-80 d.C.). Arcos que sostienen, columnas que decoran: el gran escenario del «pan y circo»."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "romano-acueducto-segovia",
      texto: "¿Qué obra es esta?",
      correcta: "Acueducto de Segovia",
      incorrectas: ["Teatro de Epidauro","La Alhambra de Granada","San Sernín de Toulouse"],
      explicacion: "Acueducto de Segovia (Desconocido, Finales s. I - inicios s. II d.C.). Granito sin argamasa: la ingeniería romana al servicio de la ciudad."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "islamico-mezquita-cordoba",
      texto: "¿Qué obra es esta?",
      correcta: "Mezquita de Córdoba",
      incorrectas: ["Acueducto de Segovia","Coliseo de Roma","San Sernín de Toulouse"],
      explicacion: "Mezquita de Córdoba (Desconocido (promotores: Abderramán I, Abderramán II, Abderramán III, Alhakén II y Almanzor), 785-988). Un bosque de columnas que crece con cada emir."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "islamico-alhambra",
      texto: "¿Qué obra es esta?",
      correcta: "La Alhambra de Granada",
      incorrectas: ["Basílica de Majencio y Constantino","Acueducto de Segovia","Tribuna de las Cariátides del Erecteion"],
      explicacion: "La Alhambra de Granada (Desconocido (promotores: Muhammad I, Yusuf I y Muhammad V), Desde 1238; palacios del s. XIV). La última y más rica palabra del arte andalusí."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "romanico-santiago",
      texto: "¿Qué obra es esta?",
      correcta: "Catedral de Santiago de Compostela",
      incorrectas: ["Arco de Tito","Teatro de Epidauro","Puente de Alcántara"],
      explicacion: "Catedral de Santiago de Compostela (Bernardo el Viejo y el maestro Esteban, 1075-1128 (consagración definitiva en 1211)). Una iglesia pensada para caminar alrededor de un santo."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "romanico-tahull",
      texto: "¿Qué obra es esta?",
      correcta: "Pantocrátor de San Clemente de Tahull",
      incorrectas: ["Columna de Trajano","Victoria de Samotracia","Partenón"],
      explicacion: "Pantocrátor de San Clemente de Tahull (Maestro de Tahull, h. 1123). Dios presente sobre el altar: la cumbre de la pintura románica bizantinizante."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "griego-epidauro",
      texto: "¿A qué arte pertenece esta obra?",
      correcta: "Arte griego",
      incorrectas: ["Arte romano","Arte islámico","Arte románico"],
      explicacion: "Teatro de Epidauro: arte griego (Clásico (s. IV a.C.), s. IV a.C.). Proporción y acústica perfecta al servicio del culto y de la educación del ciudadano."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "romano-teatro-merida",
      texto: "¿A qué arte pertenece esta obra?",
      correcta: "Arte romano",
      incorrectas: ["Arte griego","Arte islámico","Arte románico"],
      explicacion: "Teatro de Mérida: arte romano (Época de Augusto, h. 16-15 a.C.). El teatro romano: semicircular y cerrado por un monumental frente escénico."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "griego-hermes",
      texto: "¿A qué arte pertenece esta obra?",
      correcta: "Arte griego",
      incorrectas: ["Arte romano","Arte islámico","Arte románico"],
      explicacion: "Hermes con Dioniso niño: arte griego (Clásico (s. IV a.C.), h. 340 a.C.). Dioses humanizados: gracia, curva en S y suavidad de la piel."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "romano-marco-aurelio",
      texto: "¿A qué arte pertenece esta obra?",
      correcta: "Arte romano",
      incorrectas: ["Arte griego","Arte islámico","Arte románico"],
      explicacion: "Estatua ecuestre de Marco Aurelio: arte romano (Época de Marco Aurelio, h. 176 d.C.). La única gran estatua ecuestre romana que se ha conservado: el modelo del Renacimiento."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "romanico-san-sernin",
      texto: "¿A qué arte pertenece esta obra?",
      correcta: "Arte románico",
      incorrectas: ["Arte griego","Arte romano","Arte islámico"],
      explicacion: "San Sernín de Toulouse: arte románico (Románico pleno, Desde h. 1080 (altar consagrado en 1096)). La planta gemela de Santiago, en el Languedoc."
    },
    {
      tema: "obras",
      nivel: "basico",
      obra: "romano-arco-tito",
      texto: "¿A qué arte pertenece esta obra?",
      correcta: "Arte romano",
      incorrectas: ["Arte griego","Arte islámico","Arte románico"],
      explicacion: "Arco de Tito: arte romano (Dinastía Flavia, h. 81 d.C.). Un arco que convierte la victoria militar en gloria eterna."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "griego-cariatides",
      texto: "¿Qué obra es esta?",
      correcta: "Tribuna de las Cariátides del Erecteion",
      incorrectas: ["Teatro de Epidauro","Templo de Atenea Niké","Auriga de Delfos"],
      explicacion: "Tribuna de las Cariátides del Erecteion (Desconocido, 421-406 a.C.). Arquitectura y escultura se funden: la columna se convierte en mujer."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "griego-doriforo",
      texto: "¿Qué obra es esta?",
      correcta: "Doríforo",
      incorrectas: ["Friso del Altar de Pérgamo (Atenea y Gea)","Victoria de Samotracia","Kouros de Anavysos (Kroisos)"],
      explicacion: "Doríforo (Policleto, h. 450-440 a.C.). El canon hecho escultura: 7 cabezas, contrapposto y equilibrio perfecto."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "griego-victoria",
      texto: "¿Qué obra es esta?",
      correcta: "Victoria de Samotracia",
      incorrectas: ["Discóbolo","Apoxiómeno","Auriga de Delfos"],
      explicacion: "Victoria de Samotracia (Atribuida a Pitócrito de Rodas, h. 190 a.C.). Movimiento y viento en mármol: la teatralidad del helenismo."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "romano-panteon",
      texto: "¿Qué obra es esta?",
      correcta: "Panteón de Roma",
      incorrectas: ["Teatro de Mérida","Maison Carrée de Nîmes","Coliseo de Roma"],
      explicacion: "Panteón de Roma (Arquitecto no conocido con seguridad (encargo de Adriano), h. 118-125 d.C.). Un cielo de hormigón: la mayor cúpula de la Antigüedad."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "romano-augusto-prima-porta",
      texto: "¿Qué obra es esta?",
      correcta: "Augusto de Prima Porta",
      incorrectas: ["Relieve de la Columna de Trajano","Estatua ecuestre de Marco Aurelio","Relieve del Arco de Tito: el botín de Jerusalén"],
      explicacion: "Augusto de Prima Porta (Desconocido, Inicios s. I d.C.). El emperador ideal: cuerpo de atleta griego al servicio de la propaganda."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "romano-maison-carree",
      texto: "¿Qué obra es esta?",
      correcta: "Maison Carrée de Nîmes",
      incorrectas: ["Acueducto de Segovia","Basílica de Majencio y Constantino","Panteón de Roma"],
      explicacion: "Maison Carrée de Nîmes (Desconocido, h. 16 a.C. (fecha discutida)). El templo romano «de manual»: podio, una sola fachada y columnas adosadas."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "islamico-giralda",
      texto: "¿Qué obra es esta?",
      correcta: "Giralda de Sevilla",
      incorrectas: ["Santa Sofía de Constantinopla","Aljafería de Zaragoza","Mezquita de Córdoba"],
      explicacion: "Giralda de Sevilla (Ahmad ibn Baso y Alí de Gomara, 1184-1198 (alminar)). La austeridad almohade hecha torre."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "islamico-aljaferia",
      texto: "¿Qué obra es esta?",
      correcta: "Aljafería de Zaragoza",
      incorrectas: ["Santa Sofía de Constantinopla","Mezquita de Córdoba","Giralda de Sevilla"],
      explicacion: "Aljafería de Zaragoza (Atribuida a Al-Halifa Zuhayr (no es seguro); promotor: Al-Muqtadir, h. 1065-1081). Arcos que ya no sostienen: decoran."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "romanico-fromista",
      texto: "¿Qué obra es esta?",
      correcta: "San Martín de Frómista",
      incorrectas: ["Catedral de Durham","Catedral de Espira","Catedral de Santiago de Compostela"],
      explicacion: "San Martín de Frómista (Desconocido (la mandó construir doña Mayor), 2.ª mitad del s. XI (en obras en 1066)). El románico pleno, limpio y proporcionado, a pie de Camino."
    },
    {
      tema: "obras",
      nivel: "normal",
      obra: "romanico-conques",
      texto: "¿Qué obra es esta?",
      correcta: "Tímpano del Juicio Final de Conques",
      incorrectas: ["La duda de santo Tomás (claustro de Silos)","Pórtico de la Gloria","Catedral de Santiago de Compostela"],
      explicacion: "Tímpano del Juicio Final de Conques (Maestro de Conques, 1.ª mitad del s. XII (fecha discutida)). El Juicio Final como un gran teatro en piedra para el peregrino."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-kouros",
      texto: "¿Qué obra es esta?",
      correcta: "Kouros de Anavysos (Kroisos)",
      incorrectas: ["Metopa del Partenón (lapita y centauro)","Doríforo","Apoxiómeno"],
      explicacion: "Kouros de Anavysos (Kroisos) (Desconocido, h. 530 a.C.). Arcaico en la postura, pero con una anatomía cada vez más natural."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "griego-pergamo",
      texto: "¿Qué obra es esta?",
      correcta: "Friso del Altar de Pérgamo (Atenea y Gea)",
      incorrectas: ["Victoria de Samotracia","Venus de Milo","Hermes con Dioniso niño"],
      explicacion: "Friso del Altar de Pérgamo (Atenea y Gea) (Desconocido (encargo de Eumenes II), h. 180-160 a.C.). Pathos y propaganda: la lucha de los dioses como victoria de Pérgamo."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "romano-columna-trajano",
      texto: "¿Qué obra es esta?",
      correcta: "Columna de Trajano",
      incorrectas: ["Panteón de Roma","Puente de Alcántara","Acueducto de Segovia"],
      explicacion: "Columna de Trajano (Desconocido, 113 d.C.). Un cómic de piedra que enrolla las victorias de Trajano."
    },
    {
      tema: "obras",
      nivel: "extremo",
      obra: "islamico-torre-san-martin",
      texto: "¿Qué obra es esta?",
      correcta: "Torre de San Martín (Teruel)",
      incorrectas: ["Aljafería de Zaragoza","Mezquita de Córdoba","La Alhambra de Granada"],
      explicacion: "Torre de San Martín (Teruel) (Desconocido; reforma de Quinto Pierres Vedel (1549-1551), 1315-1316). Arte cristiano con técnicas islámicas: el ladrillo se convierte en ornamento."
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
      obra: "romanico-portico-gloria",
      texto: "¿Qué obra es esta?",
      correcta: "Pórtico de la Gloria",
      incorrectas: ["La duda de santo Tomás (claustro de Silos)","Tímpano del Juicio Final de Conques","San Martín de Frómista"],
      explicacion: "Pórtico de la Gloria (Maestro Mateo, 1168-1188). Una portada románica que ya anuncia el gótico: naturalismo y expresión."
    },

    /* ---------- Arte griego ---------- */
    {
      tema: "contexto",
      nivel: "basico",
      unidad: "griego",
      texto: "¿Bajo qué gobernante vivió Atenas su máximo esplendor, en el siglo V a.C.?",
      correcta: "Pericles",
      incorrectas: ["Alejandro Magno","Filipo II","Eumenes II"],
      explicacion: "La Atenas de Pericles (461-429 a.C.) fue el momento de máximo esplendor. Pericles mandó reconstruir la Acrópolis."
    },
    {
      tema: "contexto",
      nivel: "normal",
      unidad: "griego",
      texto: "¿Qué hecho marca el comienzo del período helenístico?",
      correcta: "La muerte de Alejandro Magno (323 a.C.)",
      incorrectas: ["La victoria en las Guerras Médicas","La caída de la civilización micénica","La construcción del Partenón"],
      explicacion: "Al morir Alejandro, su imperio se dividió en reinos y aparecieron nuevos centros culturales."
    },
    {
      tema: "etapas",
      nivel: "basico",
      unidad: "griego",
      texto: "¿Cuál es el orden correcto de los períodos del arte griego?",
      correcta: "Arcaico → Clásico → Helenístico",
      incorrectas: ["Clásico → Arcaico → Helenístico","Helenístico → Clásico → Arcaico","Arcaico → Helenístico → Clásico"],
      explicacion: "Arcaico (s. VII-480 a.C.), Clásico (480-323 a.C.) y Helenístico (323-31 a.C.)."
    },
    {
      tema: "etapas",
      nivel: "basico",
      unidad: "griego",
      texto: "Movimiento, dramatismo, emociones intensas y realismo. ¿De qué período hablamos?",
      correcta: "Helenístico",
      incorrectas: ["Clásico","Arcaico","Estilo severo"],
      explicacion: "En el helenismo se rompe el equilibrio clásico: composiciones abiertas, pathos y grupos escultóricos."
    },
    {
      tema: "etapas",
      nivel: "normal",
      unidad: "griego",
      texto: "¿Qué es el estilo severo?",
      correcta: "La transición entre el arcaico y el clásico (h. 480-450 a.C.)",
      incorrectas: ["La última fase del helenismo","El arte de Esparta","El arte cretomicénico"],
      explicacion: "Desaparece la sonrisa arcaica y las figuras se vuelven serias y serenas. Ejemplo: el Auriga de Delfos."
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "griego",
      texto: "¿Qué orden tiene el capitel con dos espirales (volutas)?",
      correcta: "Jónico",
      incorrectas: ["Dórico","Corintio","Toscano"],
      explicacion: "El capitel es la clave para distinguir los órdenes. Volutas = jónico.",
      esquema: "griego-ordenes"
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "griego",
      texto: "¿Qué orden alterna triglifos y metopas en el friso?",
      correcta: "Dórico",
      incorrectas: ["Jónico","Corintio","Todos los órdenes"],
      explicacion: "Los órdenes jónico y corintio tienen friso continuo, como una tira de cómic.",
      esquema: "griego-ordenes"
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "griego",
      texto: "¿Cuántas cabezas mide el cuerpo en el canon de Policleto?",
      correcta: "7",
      incorrectas: ["8","6","9"],
      explicacion: "Policleto lo explicó en su tratado Kanon y lo aplicó en el Doríforo."
    },
    {
      tema: "estilo",
      nivel: "normal",
      unidad: "griego",
      texto: "¿Qué es la éntasis?",
      correcta: "Un ligero abombamiento del fuste para que la columna parezca recta",
      incorrectas: ["Las estrías verticales del fuste","La moldura curva del capitel dórico","El último escalón del templo"],
      explicacion: "Es la corrección óptica más importante. El fuste se abomba un poco en el centro."
    },
    {
      tema: "estilo",
      nivel: "normal",
      unidad: "griego",
      texto: "¿Qué es el contrapposto?",
      correcta: "Una pierna soporta el peso y la otra se relaja; caderas y hombros se inclinan en sentidos opuestos",
      incorrectas: ["El cuerpo forma una S y se apoya en un tronco","La figura está totalmente de frente y simétrica","La ropa parece pegada al cuerpo"],
      explicacion: "Gracias al contrapposto la figura parece viva y natural. Lo perfecciona Policleto.",
      esquema: "griego-postura"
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

    /* ---------- Arte romano ---------- */
    {
      tema: "contexto",
      nivel: "basico",
      unidad: "romano",
      texto: "Frente a la belleza ideal de los griegos, ¿qué buscaban sobre todo los romanos?",
      correcta: "La utilidad y la eficacia",
      incorrectas: ["La pureza espiritual","La sencillez y la pobreza","La imitación exacta de Egipto"],
      explicacion: "El arte romano sirve para organizar un imperio enorme y para mostrar el poder de Roma."
    },
    {
      tema: "contexto",
      nivel: "basico",
      unidad: "romano",
      texto: "¿Qué significa la política de «pan y circo»?",
      correcta: "Ganar el favor del pueblo con espectáculos gratuitos",
      incorrectas: ["Cobrar impuestos por entrar en el circo","Prohibir los espectáculos durante las guerras","Repartir tierras entre los soldados"],
      explicacion: "El emperador ofrecía espectáculos gratuitos, como los del Coliseo, y ganaba el apoyo del pueblo."
    },
    {
      tema: "contexto",
      nivel: "normal",
      unidad: "romano",
      texto: "¿Qué conquista conmemora la Columna de Trajano?",
      correcta: "La de la Dacia, la actual Rumanía",
      incorrectas: ["La de Jerusalén","La de Cartago","La de Britania"],
      explicacion: "Narra las guerras de la Dacia (101-106 d.C.) y también sirvió de tumba al emperador."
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
      tema: "etapas",
      nivel: "basico",
      unidad: "romano",
      texto: "¿Qué arte es el antecedente directo del arte romano en Italia?",
      correcta: "El arte etrusco",
      incorrectas: ["El arte egipcio","El arte bizantino","El arte persa"],
      explicacion: "Los etruscos introdujeron en Europa el arco y la bóveda."
    },
    {
      tema: "etapas",
      nivel: "normal",
      unidad: "romano",
      texto: "¿Cómo cambia el retrato imperial en el Alto Imperio?",
      correcta: "Se idealiza al modo del clasicismo griego",
      incorrectas: ["Se vuelve rígido y esquemático","Desaparece en favor del relieve","Se limita a máscaras de cera"],
      explicacion: "Es un arte de propaganda. El Augusto de Prima Porta es el gran ejemplo."
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "romano",
      texto: "¿Qué elementos definen la gran novedad de la arquitectura romana?",
      correcta: "El arco, la bóveda y el hormigón",
      incorrectas: ["La columna y el dintel de madera","El arco apuntado y la vidriera","El adobe y los techos planos"],
      explicacion: "Combinarlos permite cubrir espacios enormes."
    },
    {
      tema: "estilo",
      nivel: "normal",
      unidad: "romano",
      texto: "¿Qué es la superposición de órdenes?",
      correcta: "Colocar los órdenes en pisos, del más robusto al más ligero",
      incorrectas: ["Mezclar todos los órdenes en una misma columna","Sustituir las columnas por estatuas","Colocar los órdenes del más ligero al más robusto"],
      explicacion: "Se usa en edificios de varios pisos. El gran ejemplo es el Coliseo.",
      esquema: "romano-coliseo"
    },
    {
      tema: "estilo",
      nivel: "normal",
      unidad: "romano",
      texto: "¿Qué significa que un templo sea pseudoperíptero?",
      correcta: "Tiene columnas adosadas al muro en laterales y parte trasera",
      incorrectas: ["Tiene una doble fila de columnas alrededor","No tiene ninguna columna","Tiene planta circular y cúpula"],
      explicacion: "La Maison Carrée es el ejemplo: pórtico profundo delante y columnas adosadas a la cella.",
      esquema: "romano-templo"
    },
    {
      tema: "estilo",
      nivel: "normal",
      unidad: "romano",
      texto: "¿Qué modelo griego sigue el cuerpo del Augusto de Prima Porta?",
      correcta: "El Doríforo de Policleto",
      incorrectas: ["El Discóbolo de Mirón","El Hermes de Praxíteles","El Kouros de Anavysos"],
      explicacion: "Toma su contrapposto y sus proporciones: idealización clásica."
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

    /* ---------- Arte islámico ---------- */
    {
      tema: "contexto",
      nivel: "basico",
      unidad: "islamico",
      texto: "¿En qué año vencieron los musulmanes al rey visigodo Rodrigo en Guadalete?",
      correcta: "711",
      incorrectas: ["756","929","1031"],
      explicacion: "En 711 los musulmanes, al mando del bereber Tariq, vencieron a Rodrigo en Guadalete y en pocos años dominaron casi toda la península."
    },
    {
      tema: "contexto",
      nivel: "basico",
      unidad: "islamico",
      texto: "¿Qué era un mudéjar?",
      correcta: "Un musulmán que vivía en un reino cristiano",
      incorrectas: ["Un cristiano que vivía en al-Ándalus","Un bereber del norte de África","Un rey de una taifa"],
      explicacion: "«Mudéjar» viene del árabe mudayyan, «aquel a quien se ha permitido quedarse». También se llama así al arte cristiano hecho con técnicas islámicas."
    },
    {
      tema: "contexto",
      nivel: "normal",
      unidad: "islamico",
      texto: "¿Quién se proclamó califa en 929?",
      correcta: "Abderramán III",
      incorrectas: ["Abderramán I","Alhakén II","Al-Muqtadir"],
      explicacion: "Con el califato de Córdoba (929-1031) llegó el máximo esplendor político y cultural de al-Ándalus."
    },
    {
      tema: "etapas",
      nivel: "basico",
      unidad: "islamico",
      texto: "¿Cuál es el orden de las etapas de al-Ándalus?",
      correcta: "Emirato, califato, taifas, almorávides y almohades, nazaríes",
      incorrectas: ["Califato, emirato, nazaríes, taifas, almohades","Taifas, emirato, califato, nazaríes, almohades","Emirato, nazaríes, califato, almohades, taifas"],
      explicacion: "Emirato (711-929), califato (929-1031), taifas (1031-1090), almorávides y almohades (1090-1212) y reino nazarí (1238-1492)."
    },
    {
      tema: "etapas",
      nivel: "basico",
      unidad: "islamico",
      texto: "¿Qué etapa del arte andalusí es la más austera?",
      correcta: "La almohade",
      incorrectas: ["La nazarí","La califal","La taifa"],
      explicacion: "El rigor religioso de los almohades se traduce en un arte austero: ladrillo, grandes superficies lisas y decoración geométrica."
    },
    {
      tema: "etapas",
      nivel: "normal",
      unidad: "islamico",
      texto: "¿Quién amplió la Mezquita de Córdoba con el mihrab y la macsura?",
      correcta: "Alhakén II",
      incorrectas: ["Abderramán I","Abderramán II","Almanzor"],
      explicacion: "La ampliación de Alhakén II (desde 961; mihrab y macsura h. 961-971) es el momento culminante de la etapa califal.",
      esquema: "islamico-planta-cordoba"
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "islamico",
      texto: "¿Qué es el mihrab?",
      correcta: "Un nicho o pequeña sala en el muro de la quibla",
      incorrectas: ["La torre desde la que se llama a la oración","El púlpito del imán","El patio de la mezquita"],
      explicacion: "Indica hacia dónde se reza. La torre es el alminar; el púlpito, el mimbar; el patio, el sahn.",
      esquema: "islamico-mezquita"
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "islamico",
      texto: "¿De qué tradición toma el arte islámico el arco de herradura?",
      correcta: "De la visigoda",
      incorrectas: ["De la bizantina","De la romana","De la persa"],
      explicacion: "Es un arco que supera la media circunferencia: sus extremos se cierran hacia dentro.",
      esquema: "islamico-arcos"
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "islamico",
      texto: "¿Qué es el ataurique?",
      correcta: "Decoración vegetal de hojas pequeñas, sobre todo en yeso",
      incorrectas: ["Decoración geométrica de líneas entrelazadas","Escritura árabe de trazo anguloso","Prismas de yeso que cuelgan del techo"],
      explicacion: "La decoración geométrica es la lacería; la escritura, la cúfica; los prismas que cuelgan, los mocárabes."
    },
    {
      tema: "estilo",
      nivel: "normal",
      unidad: "islamico",
      texto: "¿Qué tiene la Giralda por dentro en lugar de escaleras?",
      correcta: "35 rampas",
      incorrectas: ["Una escalera de caracol","Un ascensor de poleas","Escaleras entre dos torres"],
      explicacion: "Las rampas rodean un núcleo central con cámaras. Las escaleras entre dos torres son de la Torre de San Martín."
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "islamico",
      texto: "¿Qué patio de la Alhambra es este?",
      correcta: "El Patio de los Arrayanes",
      incorrectas: ["El Patio de los Leones","El patio de Santa Isabel","El Patio de los Naranjos"],
      explicacion: "Está en el Palacio de Comares: la alberca refleja los pórticos. El patio de Santa Isabel es de la Aljafería y el de los Naranjos, de Córdoba.",
      imagen: "islamico-arrayanes"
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

    /* ---------- Arte románico ---------- */
    {
      tema: "contexto",
      nivel: "basico",
      unidad: "romanico",
      texto: "¿En qué siglos se desarrolla sobre todo el románico?",
      correcta: "En los siglos XI y XII",
      incorrectas: ["En los siglos IX y X","En los siglos XIII y XIV","En los siglos XV y XVI"],
      explicacion: "Es el arte de la Europa feudal de los siglos XI y XII, con inicios a finales del X."
    },
    {
      tema: "contexto",
      nivel: "basico",
      unidad: "romanico",
      texto: "¿Qué movía a miles de personas a peregrinar?",
      correcta: "El culto a las reliquias",
      incorrectas: ["El comercio de la seda","La búsqueda de trabajo en las ciudades","Las fiestas de los reyes"],
      explicacion: "Una reliquia es un resto de un santo o un objeto relacionado con él."
    },
    {
      tema: "contexto",
      nivel: "normal",
      unidad: "romanico",
      texto: "¿Qué ideal defendía el Císter frente al lujo de Cluny?",
      correcta: "La austeridad, sin decoración",
      incorrectas: ["El lujo y la riqueza decorativa","La vida en las ciudades","La guerra contra al-Ándalus"],
      explicacion: "Lo fundó Roberto de Molesme en 1098 y lo difundió san Bernardo."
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
      tema: "etapas",
      nivel: "basico",
      unidad: "romanico",
      texto: "¿Cuáles son las tres etapas del románico?",
      correcta: "Primer románico, románico pleno y tardorrománico",
      incorrectas: ["Arcaico, clásico y helenístico","República, Imperio y Bajo Imperio","Prerrománico, mudéjar y gótico"],
      explicacion: "Van de finales del s. X a inicios del s. XIII."
    },
    {
      tema: "etapas",
      nivel: "normal",
      unidad: "romanico",
      texto: "¿Qué rasgos del tardorrománico anuncian el gótico?",
      correcta: "Arcos apuntados, primeras crucerías y figuras más naturales",
      incorrectas: ["Bandas lombardas y arquillos ciegos","Arcos de herradura y dovelas bicolores","Muros finos de ladrillo"],
      explicacion: "Ejemplos: el Pórtico de la Gloria y la catedral vieja de Salamanca."
    },
    {
      tema: "etapas",
      nivel: "normal",
      unidad: "romanico",
      texto: "¿Qué estilo nace al unir la estructura románica con la técnica islámica del ladrillo?",
      correcta: "El mudéjar",
      incorrectas: ["El gótico","El lombardo","El cisterciense"],
      explicacion: "Por ejemplo, en Sahagún y Arévalo."
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "romanico",
      texto: "¿Qué bóveda cubre normalmente la nave central de una iglesia románica?",
      correcta: "La bóveda de cañón",
      incorrectas: ["La bóveda de crucería","La bóveda de abanico","Una cúpula con óculo"],
      explicacion: "Es como un arco de medio punto prolongado. Se refuerza con arcos fajones.",
      esquema: "romanico-seccion"
    },
    {
      tema: "estilo",
      nivel: "basico",
      unidad: "romanico",
      texto: "¿Qué es el tímpano de una portada?",
      correcta: "El espacio semicircular entre el dintel y las arquivoltas",
      incorrectas: ["El pilar que divide la puerta en dos","La torre que hay sobre el crucero","El pasillo que rodea el altar"],
      explicacion: "Es el gran soporte de la escultura románica.",
      esquema: "romanico-portada"
    },
    {
      tema: "estilo",
      nivel: "normal",
      unidad: "romanico",
      texto: "¿Qué es la girola o deambulatorio?",
      correcta: "Un pasillo que rodea el presbiterio",
      incorrectas: ["Una galería alta sobre las naves","La nave transversal","El patio del monasterio"],
      explicacion: "Prolonga las naves laterales y en ella se abren capillas radiales.",
      esquema: "romanico-santiago"
    },
    {
      tema: "estilo",
      nivel: "extremo",
      unidad: "romanico",
      texto: "En el tetramorfo, ¿qué símbolo corresponde a san Marcos?",
      correcta: "El león",
      incorrectas: ["El toro","El águila","El hombre o ángel"],
      explicacion: "La fuerza de la palabra de Cristo, que expulsa demonios.",
      esquema: "romanico-tetramorfo"
    }
  ]
};
