/* =====================================================================
   ACTIVIDAD: EL ARTE ROMÁNICO
   ---------------------------------------------------------------------
   Este archivo contiene TODO el contenido de la actividad.
   Puedes editarlo con cualquier editor de texto (o desde la web de GitHub).

   - "obras": las 4 obras del listado PAU (pau: true) y 6 obras de apoyo
     de los apuntes (pau: false). Con ellas la app crea sola las
     preguntas con imágenes (¿qué obra es?, ¿de qué etapa?, etc.).
     Las obras con "sinEtapa: true" no salen en las preguntas de etapas,
     porque los apuntes no dicen a qué etapa pertenecen.
   - "preguntas": preguntas de texto. Para añadir una, copia un bloque
     { ... }, pégalo debajo y cambia el texto. Fíjate en las comas.

   Temas posibles de una pregunta: "estilo", "etapas", "contexto".
   "esquema" (opcional) muestra un dibujo al corregir:
   "portada", "seccion", "fromista", "santiago", "conques", "camino"
   o "tetramorfo".
   ===================================================================== */

window.ACTIVIDADES = window.ACTIVIDADES || {};

window.ACTIVIDADES["arte-romanico"] = {
  titulo: "El arte románico",
  subtitulo: "Historia del Arte · 2.º Bachillerato · PAU",
  carpetaImagenes: "img/romanico/",
  portada: "fromista",

  descModos: {
    etapas: "Primer románico, pleno, tardorrománico",
    estilo: "Bóvedas, portadas, tímpanos, pintura…",
    contexto: "Feudalismo, Cluny, Camino de Santiago…"
  },

  periodos: ["Primer románico", "Románico pleno", "Tardorrománico"],
  periodosBasicos: ["Primer románico", "Románico pleno", "Tardorrománico"],

  autoresExtra: [],

  esquemas: {
    portada:    { img: "img/esquemas-romanico/portada.jpg",         pie: "Portada: 1 tímpano · 2 arquivoltas · 3 chambrana · 4 dintel · 5 parteluz · 6 jambas con columnas · 7 capitel · 8 tetramorfo." },
    seccion:    { img: "img/esquemas-romanico/seccion.jpg",         pie: "Sección: 1 bóveda de cañón · 2 arco fajón · 3 nave central · 4 bóveda de arista · 5 tribuna (cuarto de cañón) · 6 pilar · 7 contrafuerte · 8 muro." },
    fromista:   { img: "img/esquemas-romanico/planta-fromista.jpg", pie: "Frómista: 1 nave central · 2 nave lateral · 3 crucero y cimborrio · 4 transepto · 5-6 ábsides · 7 torres · 8 puerta oeste." },
    santiago:   { img: "img/esquemas-romanico/planta-santiago.jpg", pie: "Santiago: 1 pórtico · 2-3 naves · 4 crucero · 5 transepto · 6 Platerías · 7 Azabachería · 8 presbiterio · 9 girola · 10 capillas radiales · 11 absidiolos." },
    conques:    { img: "img/esquemas-romanico/conques.jpg",         pie: "Conques: 1 la cruz · 2 Cristo juez · 3 elegidos · 4 condenados · 5 Paraíso · 6 Infierno · 7 pesaje de las almas · 8 boca de Leviatán." },
    camino:     { img: "img/esquemas-romanico/camino.jpg",          pie: "Las rutas jacobeas en los siglos XI-XII (trazados aproximados)." },
    tetramorfo: { img: "img/esquemas-romanico/tetramorfo.jpg",      pie: "Tahull: 1 hombre o ángel (Mateo) · 2 león (Marcos) · 3 toro (Lucas) · 4 águila (Juan) · S serafines." }
  },

  obras: [
    {
      id: "fromista", nombre: "San Martín de Frómista", tipo: "arquitectura", pau: true,
      autor: "Desconocido (la mandó construir doña Mayor)", autorCorto: null,
      fecha: "2.ª mitad del s. XI (en obras en 1066)", periodo: "Románico pleno", lugar: "Frómista (Palencia)",
      rasgo: "Tres naves y tres ábsides, cimborrio octogonal sobre trompas y dos torres cilíndricas",
      clave: "El románico pleno, limpio y proporcionado, a pie de Camino.",
      img: "fromista.jpg",
      foto: { autor: "José Luis Filpo Cabana", licencia: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:San_Mart%C3%ADn_de_Tours._Fr%C3%B3mista.jpg" }
    },
    {
      id: "santiago", nombre: "Catedral de Santiago de Compostela", tipo: "arquitectura", pau: true,
      autor: "Bernardo el Viejo, maestro Esteban y Bernardo el Joven", autorCorto: "Bernardo el Viejo y el maestro Esteban",
      fecha: "1075-1128 (consagración definitiva en 1211)", periodo: "Románico pleno", lugar: "Santiago de Compostela",
      rasgo: "Cruz latina con transepto de tres naves, tribuna y girola con capillas radiales",
      clave: "Una iglesia pensada para caminar alrededor de un santo.",
      img: "santiago.jpg",
      foto: { autor: "Fernando Pascullo", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Santiago_Compostela_Cathedral_2023_-_Central_Nave.jpg" }
    },
    {
      id: "silos-duda", nombre: "La duda de santo Tomás (claustro de Silos)", tipo: "escultura", pau: true,
      autor: "Anónimo (primer o segundo maestro de Silos: discutido)", autorCorto: null,
      fecha: "Finales s. XI o 1.er cuarto del s. XII (discutida)", periodo: "Románico pleno", lugar: "Claustro de Santo Domingo de Silos (Burgos)",
      rasgo: "Relieve adaptado al pilar: apóstoles en tres filas iguales y Cristo, más grande, mostrando la llaga",
      clave: "Doce figuras iguales y una que rompe la simetría: Cristo resucitado.",
      img: "silos-duda.jpg",
      foto: { autor: "Jl FilpoC", licencia: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Duda_de_Santo_Tom%C3%A1s,_claustro_del_Monasterio_de_Silos.jpg" }
    },
    {
      id: "conques", nombre: "Tímpano del Juicio Final de Conques", tipo: "escultura", pau: true,
      autor: "Maestro de Conques (anónimo)", autorCorto: "Maestro de Conques",
      fecha: "1.ª mitad del s. XII (fecha discutida)", periodo: "Románico pleno", lugar: "Abadía de Santa Fe de Conques (Francia)",
      rasgo: "Tres registros con Cristo juez en la mandorla: elegidos a su derecha y condenados a su izquierda",
      clave: "El Juicio Final como un gran teatro en piedra para el peregrino.",
      img: "conques.jpg",
      foto: { autor: "Tournasol7", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Saint_Faith_abbey_church_in_Conques_(17).jpg" }
    },
    {
      id: "portico-gloria", nombre: "Pórtico de la Gloria", tipo: "escultura", pau: false,
      autor: "Maestro Mateo y su taller", autorCorto: "Maestro Mateo",
      fecha: "1168-1188", periodo: "Tardorrománico", lugar: "Nártex occidental de la catedral de Santiago",
      rasgo: "Tres arcos con tímpano y parteluz; figuras de rostros individualizados que dialogan",
      clave: "Una portada románica que ya anuncia el gótico: naturalismo y expresión.",
      img: "portico-gloria.jpg",
      foto: { autor: "Chris06", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:2007_Cathedral_of_Santiago_de_Compostela_(interior)_(1)_Portico_da_Gloria.jpg" }
    },
    {
      id: "tahull", nombre: "Pantocrátor de San Clemente de Tahull", tipo: "pintura", pau: false, sinEtapa: true,
      autor: "Maestro de Tahull", autorCorto: "Maestro de Tahull",
      fecha: "h. 1123", periodo: "Románico (pintura bizantinizante)", lugar: "MNAC, Barcelona (procede de Tahull, Lleida)",
      rasgo: "Pantocrátor en mandorla con colores planos, líneas negras gruesas y frontalidad",
      clave: "Dios presente sobre el altar: la cumbre de la pintura románica bizantinizante.",
      img: "tahull.jpg",
      foto: { autor: "Master of Taüll (reproducción)", licencia: "Dominio público", url: "https://commons.wikimedia.org/wiki/File:Pantocr%C3%A0tor_de_Ta%C3%BCll.jpg" }
    },
    {
      id: "san-sernin", nombre: "San Sernín de Toulouse", tipo: "arquitectura", pau: false,
      autor: "Desconocido", autorCorto: null,
      fecha: "Desde h. 1080 (altar consagrado en 1096)", periodo: "Románico pleno", lugar: "Toulouse (Francia)",
      rasgo: "Iglesia de peregrinación de ladrillo y piedra, con tribunas y bóveda de cañón",
      clave: "La planta gemela de Santiago, en el Languedoc.",
      img: "san-sernin.jpg",
      foto: { autor: "PierreSelim", licencia: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:North_transepts_-_Basilique_Saint-Sernin_-_fixed_perspective_(cropped).jpg" }
    },
    {
      id: "espira", nombre: "Catedral de Espira", tipo: "arquitectura", pau: false, sinEtapa: true,
      autor: "Desconocido", autorCorto: null,
      fecha: "1030-1061", periodo: "Románico del Imperio germánico", lugar: "Espira (Alemania)",
      rasgo: "Catedral imperial de muchas torres, heredera de la tradición carolingia y otoniana",
      clave: "El mayor edificio románico conservado.",
      img: "espira.jpg",
      foto: { autor: "Carsten Steger", licencia: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Speyer_Cathedral_(view_from_the_southwest).jpg" }
    },
    {
      id: "pisa", nombre: "Conjunto de Pisa", tipo: "arquitectura", pau: false, sinEtapa: true,
      autor: "Desconocido", autorCorto: null,
      fecha: "Catedral 1063-1118; baptisterio 1152-1363", periodo: "Románico italiano", lugar: "Pisa (Italia)",
      rasgo: "Catedral, baptisterio y campanile separados, revestidos de mármol",
      clave: "Un románico que no olvida la Antigüedad ni Bizancio.",
      img: "pisa.jpg",
      foto: { autor: "Zairon", licencia: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Pisa_Campanile_del_Duomo_Vista_su_il_Battistero_di_San_Giovanni_2.jpg" }
    },
    {
      id: "durham", nombre: "Catedral de Durham", tipo: "arquitectura", pau: false, sinEtapa: true,
      autor: "Desconocido", autorCorto: null,
      fecha: "1093-1104", periodo: "Románico normando (Inglaterra)", lugar: "Durham (Inglaterra)",
      rasgo: "Nave larga normanda con grandes pilares decorados",
      clave: "El románico normando que anuncia el gótico.",
      img: "durham.jpg",
      foto: { autor: "Michael D. Beckwith", licencia: "CC0 (dominio público)", url: "https://commons.wikimedia.org/wiki/File:Durham_Cathedral_Nave.jpg" }
    }
  ],

  preguntas: [

    /* ============ CONTEXTO HISTÓRICO ============ */
    {
      tema: "contexto", nivel: "basico",
      texto: "¿En qué siglos se desarrolla sobre todo el románico?",
      correcta: "En los siglos XI y XII",
      incorrectas: ["En los siglos IX y X", "En los siglos XIII y XIV", "En los siglos XV y XVI"],
      explicacion: "Es el arte de la Europa feudal de los siglos XI y XII, con inicios a finales del X."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Quién era el principal cliente de los artistas románicos?",
      correcta: "La Iglesia",
      incorrectas: ["La burguesía", "Los gremios de artesanos", "Los emperadores bizantinos"],
      explicacion: "La Iglesia era la gran institución cultural de la Europa feudal."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Por qué se dice que el románico es el primer estilo internacional europeo?",
      correcta: "Porque artistas e ideas viajaban por los caminos de peregrinación",
      incorrectas: ["Porque lo impuso un emperador en todo el continente", "Porque nació a la vez en Asia y en Europa", "Porque se copió de Roma sin ningún cambio"],
      explicacion: "Por los caminos circulaban peregrinos, mercancías, ideas y talleres de artistas.",
      esquema: "camino"
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Qué movía a miles de personas a peregrinar?",
      correcta: "El culto a las reliquias",
      incorrectas: ["El comercio de la seda", "La búsqueda de trabajo en las ciudades", "Las fiestas de los reyes"],
      explicacion: "Una reliquia es un resto de un santo o un objeto relacionado con él."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Cuáles eran los tres grandes destinos de peregrinación?",
      correcta: "Jerusalén, Roma y Santiago",
      incorrectas: ["Roma, Constantinopla y Toledo", "Jerusalén, Córdoba y Aquisgrán", "Santiago, París y Cluny"],
      explicacion: "Santiago de Compostela se convirtió, con Roma y Jerusalén, en meta de la cristiandad."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Qué significa «ora et labora», el lema de los benedictinos?",
      correcta: "Reza y trabaja",
      incorrectas: ["Viaja y predica", "Lucha y conquista", "Estudia y enseña"],
      explicacion: "La orden benedictina se reformó desde la abadía de Cluny, en Borgoña."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿De dónde viene el nombre de «románico»?",
      correcta: "De su parecido con las lenguas romances",
      incorrectas: ["Del nombre de su primer arquitecto", "De la ciudad de Roma, donde nació el estilo", "De un rey llamado Román"],
      explicacion: "Lo propuso Charles de Gerville en 1818: como las lenguas romances del latín, este arte deriva de la arquitectura romana."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Por qué se llama a la escultura románica «Biblia en piedra»?",
      correcta: "Porque enseñaba la fe a quien no sabía leer",
      incorrectas: ["Porque copiaba las páginas de los libros", "Porque se tallaba en las tapas de las biblias", "Porque solo tenía textos grabados"],
      explicacion: "Portadas y capiteles narran escenas bíblicas, vidas de santos y vicios y virtudes."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Cómo es el artista románico típico?",
      correcta: "Anónimo y trabaja por encargo",
      incorrectas: ["Famoso y firma todas sus obras", "Un noble que pinta por afición", "Un burgués que vende en el mercado"],
      explicacion: "Trabaja para un obispo, un abad o un rey, siguiendo los temas que le marcan."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Qué simboliza el templo románico?",
      correcta: "La Jerusalén celestial",
      incorrectas: ["El palacio del rey", "El castillo del señor feudal", "El foro romano"],
      explicacion: "Toda la decoración se pone al servicio de la gloria de Dios."
    },
    {
      tema: "contexto", nivel: "basico",
      texto: "¿Qué ruta de peregrinación es la gran vía del románico en la península?",
      correcta: "El Camino de Santiago",
      incorrectas: ["La Vía Augusta", "La Ruta de la Seda", "El Camino de Roma"],
      explicacion: "Por él llegaron a la península peregrinos, mercaderes, ideas y artistas de Europa.",
      esquema: "camino"
    },

    {
      tema: "contexto", nivel: "normal",
      texto: "¿En qué año se fundó la abadía de Cluny?",
      correcta: "En el 910",
      incorrectas: ["En el 1098", "En el 1066", "En el 1211"],
      explicacion: "La fundó Guillermo I de Aquitania. A finales del s. XI dependían de Cluny unos 1450 prioratos."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Qué ideal defendía el Císter frente al lujo de Cluny?",
      correcta: "La austeridad, sin decoración",
      incorrectas: ["El lujo y la riqueza decorativa", "La vida en las ciudades", "La guerra contra al-Ándalus"],
      explicacion: "Lo fundó Roberto de Molesme en 1098 y lo difundió san Bernardo."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Quién difundió el Císter como abad de Claraval?",
      correcta: "San Bernardo",
      incorrectas: ["Hugo de Semur", "Diego Gelmírez", "Aymeric Picaud"],
      explicacion: "Fue abad de Claraval desde 1115. Hugo de Semur fue abad de Cluny."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Qué rey asturiano se considera el primer peregrino a Santiago?",
      correcta: "Alfonso II",
      incorrectas: ["Alfonso VI", "Sancho Ramírez", "Fernando II"],
      explicacion: "Peregrinó h. 825, mandó levantar una primera iglesia y proclamó al apóstol patrón del reino."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Qué es el Codex Calixtinus?",
      correcta: "Un códice del s. XII que incluye una guía del peregrino",
      incorrectas: ["Un mapa romano de calzadas", "El testamento de Carlomagno", "Un tratado de arquitectura de Cluny"],
      explicacion: "Se compiló h. 1138-1145 para Gelmírez. Su libro V se considera la primera guía de viajes."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Dónde se unían todas las rutas francesas del Camino de Santiago?",
      correcta: "En Puente la Reina",
      incorrectas: ["En Burgos", "En León", "En Santiago, al final"],
      explicacion: "Desde allí, el Camino francés seguía por Estella, Burgos, Frómista y León hasta Santiago.",
      esquema: "camino"
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Quiénes eran los «francos» que se asentaron junto al Camino?",
      correcta: "Artesanos y mercaderes, muchos de ellos franceses",
      incorrectas: ["Soldados del ejército de Carlomagno", "Monjes del Císter", "Peregrinos enfermos"],
      explicacion: "Se instalaban en barrios o burgos: así crecieron Jaca, Estella, Burgos o León."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Cómo protegieron los reyes el Camino de Santiago?",
      correcta: "Suprimieron peajes y fundaron hospitales",
      incorrectas: ["Cobraron nuevos impuestos a los peregrinos", "Cerraron la frontera con Francia", "Prohibieron a los francos instalarse"],
      explicacion: "Así lo hicieron Sancho Ramírez y Alfonso VI. El Camino fortaleció a la monarquía y la unió a Europa."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "Al abrirse a Europa, ¿qué rito litúrgico adoptaron los reinos cristianos?",
      correcta: "El rito romano",
      incorrectas: ["El rito bizantino", "El rito armenio", "El rito cisterciense"],
      explicacion: "Sustituyó al rito mozárabe, por influencia de Cluny."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Por qué el románico pleno se parece tanto a un lado y otro de los Pirineos?",
      correcta: "Porque por el Camino circulaban artistas y modelos",
      incorrectas: ["Porque lo ordenaba el papa", "Porque se usaban planos romanos", "Porque todos los edificios eran del mismo arquitecto"],
      explicacion: "Conques, Toulouse y Santiago son variantes de un mismo modelo; Jaca, Frómista y León comparten talleres."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Qué hay bajo el presbiterio de la catedral de Santiago?",
      correcta: "El sepulcro del apóstol Santiago",
      incorrectas: ["Las reliquias de santa Fe", "La tumba de Alfonso VI", "El Codex Calixtinus"],
      explicacion: "Es la meta del Camino: todo el templo está pensado para llegar hasta él.",
      esquema: "santiago"
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Para qué servía el relieve de la Duda de santo Tomás?",
      correcta: "Para que los monjes meditaran sobre la resurrección",
      incorrectas: ["Para recordar una victoria militar", "Para decorar un palacio real", "Para indicar la ruta a los peregrinos"],
      explicacion: "Con otros relieves del claustro forma un ciclo de la Pasión y la Pascua."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Qué mensaje transmite el tímpano de Conques a quien entra en la iglesia?",
      correcta: "Un aviso moral: el juicio le espera",
      incorrectas: ["Una llamada a la cruzada", "La historia de la fundación del monasterio", "La gloria del rey de Francia"],
      explicacion: "La portada es la puerta del Cielo: recuerda al fiel y al peregrino el Juicio Final.",
      esquema: "conques"
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Qué hizo crecer la abadía de Conques?",
      correcta: "Las reliquias de santa Fe",
      incorrectas: ["Sus minas de oro", "Ser la capital de un reino", "Su universidad"],
      explicacion: "Se veneraba la Majestad de santa Fe, una estatua-relicario de oro y plata."
    },
    {
      tema: "contexto", nivel: "normal",
      texto: "¿Qué le ocurrió a al-Ándalus tras el fin del califato (1031)?",
      correcta: "Se dividió en reinos de taifas",
      incorrectas: ["Se unificó bajo un nuevo califa", "Pasó a manos de Francia", "Se unió a los reinos cristianos"],
      explicacion: "Los reinos cristianos del norte aprovecharon para avanzar."
    },

    {
      tema: "contexto", nivel: "extremo",
      texto: "Según la tradición, ¿quién identificó el sepulcro del apóstol?",
      correcta: "El obispo Teodomiro de Iria",
      incorrectas: ["El abad Hugo de Semur", "Diego Gelmírez", "Gotescalco de Le Puy"],
      explicacion: "El ermitaño Pelayo vio unas luces sobre un sepulcro, y el obispo lo identificó como el de Santiago."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿A quién se suele atribuir la guía del peregrino del Codex Calixtinus?",
      correcta: "A Aymeric Picaud",
      incorrectas: ["Al papa Calixto II", "A Diego Gelmírez", "Al maestro Mateo"],
      explicacion: "El códice se atribuyó falsamente al papa Calixto II; de ahí su nombre."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Quién mandó construir San Martín de Frómista?",
      correcta: "Doña Mayor",
      incorrectas: ["Alfonso VI", "Sancho Ramírez", "Fernando II"],
      explicacion: "Para un monasterio hoy desaparecido. La primera noticia, de 1066, la da ya en obras."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿De qué priorato cluniacense dependió Frómista desde 1118?",
      correcta: "De San Zoilo de Carrión",
      incorrectas: ["De Nájera", "De Leyre", "De San Juan de la Peña"],
      explicacion: "Cluny controlaba monasterios clave del Camino."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Quién impulsó la catedral de Santiago y fue su primer arzobispo?",
      correcta: "Diego Gelmírez",
      incorrectas: ["Diego Peláez", "Teodomiro de Iria", "Hugo de Semur"],
      explicacion: "Santiago fue arzobispado desde 1120. La obra la había iniciado el obispo Diego Peláez en 1075."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Qué rey encargó el Pórtico de la Gloria al maestro Mateo?",
      correcta: "Fernando II de León",
      incorrectas: ["Alfonso II de Asturias", "Alfonso VI de Castilla y León", "Sancho Ramírez de Aragón"],
      explicacion: "Le pagaba 100 maravedíes al año."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Qué personaje histórico aparece entre los elegidos del tímpano de Conques?",
      correcta: "Carlomagno",
      incorrectas: ["Alfonso VI", "Guillermo el Conquistador", "Constantino"],
      explicacion: "Lo lleva un abad: así se exalta al monasterio.",
      esquema: "conques"
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Qué rey dio fuero a Jaca en 1077 y cambió el rito mozárabe por el romano?",
      correcta: "Sancho Ramírez",
      incorrectas: ["Alfonso VI", "Alfonso II", "Fernando II"],
      explicacion: "Reinó en Aragón y Navarra; también fundó Estella."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Quién restauró a fondo Frómista entre 1894 y 1904?",
      correcta: "Manuel Aníbal Álvarez",
      incorrectas: ["Casas Novoa", "Camilo Díaz Baliño", "Charles de Gerville"],
      explicacion: "Por esa restauración se discute si Frómista es un «paradigma» del románico o una reconstrucción."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Qué fachada del s. XVIII oculta la fachada románica de la catedral de Santiago?",
      correcta: "La del Obradoiro",
      incorrectas: ["La de Platerías", "La de la Azabachería", "La de la Quintana"],
      explicacion: "Es barroca (Casas Novoa, 1740). Al construirla, el Pórtico de la Gloria quedó encerrado."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿En qué año fundó Roberto de Molesme el Císter?",
      correcta: "En 1098",
      incorrectas: ["En 910", "En 1066", "En 1168"],
      explicacion: "San Bernardo lo difundió desde Claraval con un ideal de austeridad."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Desde cuándo son Patrimonio de la Humanidad las iglesias del valle de Boí?",
      correcta: "Desde 2000",
      incorrectas: ["Desde 1985", "Desde 1993", "Desde 1998"],
      explicacion: "1985: ciudad vieja de Santiago. 1993 y 1998: Camino de Santiago en España y en Francia."
    },
    {
      tema: "contexto", nivel: "extremo",
      texto: "¿Qué batalla de 1066 llevó el románico normando a Inglaterra?",
      correcta: "La de Hastings",
      incorrectas: ["La de Poitiers", "La de Clavijo", "La de Covadonga"],
      explicacion: "La cuenta el «tapiz» de Bayeux, que en realidad es un bordado."
    },

    /* ============ RASGOS DE ESTILO ============ */
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Qué tipo de arco usa el románico?",
      correcta: "El de medio punto",
      incorrectas: ["El apuntado", "El de herradura", "El polilobulado"],
      explicacion: "Lo hereda de la arquitectura romana, igual que las bóvedas de cañón y de arista."
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Qué bóveda cubre normalmente la nave central de una iglesia románica?",
      correcta: "La bóveda de cañón",
      incorrectas: ["La bóveda de crucería", "La bóveda de abanico", "Una cúpula con óculo"],
      explicacion: "Es como un arco de medio punto prolongado. Se refuerza con arcos fajones.",
      esquema: "seccion"
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Qué planta tienen muchas iglesias románicas?",
      correcta: "De cruz latina",
      incorrectas: ["Circular", "Elíptica", "Octogonal"],
      explicacion: "Planta basilical o de cruz latina, con ábsides en la cabecera.",
      esquema: "fromista"
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Cómo es el interior de una iglesia románica?",
      correcta: "Está en penumbra, por sus ventanas pequeñas",
      incorrectas: ["Es muy luminoso, con grandes vidrieras", "Está abierto al cielo", "Se ilumina con un gran óculo"],
      explicacion: "Muros gruesos con pocos vanos: un ambiente de recogimiento."
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Qué es el tímpano de una portada?",
      correcta: "El espacio semicircular entre el dintel y las arquivoltas",
      incorrectas: ["El pilar que divide la puerta en dos", "La torre que hay sobre el crucero", "El pasillo que rodea el altar"],
      explicacion: "Es el gran soporte de la escultura románica.",
      esquema: "portada"
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Cómo son las figuras de la escultura románica?",
      correcta: "Hieráticas, frontales y rígidas",
      incorrectas: ["Naturalistas y en movimiento", "Idealizadas al modo griego", "En contrapposto"],
      explicacion: "Son antinaturalistas, de canon alargado y se adaptan al marco arquitectónico."
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Qué es la perspectiva jerárquica?",
      correcta: "El tamaño de cada figura depende de su importancia",
      incorrectas: ["Las figuras lejanas se hacen más pequeñas", "Las figuras se ordenan por edad", "Todas las figuras tienen el mismo tamaño"],
      explicacion: "Por eso Cristo es siempre la figura más grande."
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Qué es el tetramorfo?",
      correcta: "Los símbolos de los cuatro evangelistas",
      incorrectas: ["Las cuatro torres de una catedral", "Cuatro capiteles iguales", "Los cuatro brazos de la cruz latina"],
      explicacion: "Hombre o ángel (Mateo), león (Marcos), toro (Lucas) y águila (Juan).",
      esquema: "tetramorfo"
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Hacia dónde se orienta la cabecera de la iglesia románica?",
      correcta: "Hacia el este",
      incorrectas: ["Hacia el oeste", "Hacia el norte", "Hacia el sur"],
      explicacion: "El altar mira hacia donde sale el sol, símbolo de Cristo."
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Qué es el horror vacui?",
      correcta: "La tendencia a llenar todo el espacio",
      incorrectas: ["El miedo a las bóvedas altas", "Dejar el fondo liso y vacío", "Pintar sin colores"],
      explicacion: "Significa «miedo al vacío»: se llena todo con figuras o adornos."
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Cuál es el material principal de la arquitectura románica?",
      correcta: "La piedra",
      incorrectas: ["La madera", "El hierro", "El hormigón"],
      explicacion: "Sillares bien escuadrados. En Italia y en Toulouse se usa también el ladrillo."
    },
    {
      tema: "estilo", nivel: "basico",
      texto: "¿Qué es la mandorla?",
      correcta: "Un marco en forma de almendra que rodea a Cristo",
      incorrectas: ["Un tipo de capitel", "La corona de la Virgen", "Una ventana redonda"],
      explicacion: "Rodea a Cristo o a la Virgen en gloria, como en Tahull o Conques."
    },

    {
      tema: "estilo", nivel: "normal",
      texto: "¿Para qué sirve el arco fajón?",
      correcta: "Refuerza la bóveda de cañón y lleva su peso a los pilares",
      incorrectas: ["Decora la portada", "Separa la iglesia del claustro", "Sostiene el alero del tejado"],
      explicacion: "Es un arco transversal bajo la bóveda.",
      esquema: "seccion"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es la bóveda de arista?",
      correcta: "El cruce en ángulo recto de dos bóvedas de cañón",
      incorrectas: ["Una bóveda de nervios apuntados", "Media cúpula sobre el ábside", "Un techo plano de madera"],
      explicacion: "Suele cubrir las naves laterales.",
      esquema: "seccion"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es la girola o deambulatorio?",
      correcta: "Un pasillo que rodea el presbiterio",
      incorrectas: ["Una galería alta sobre las naves", "La nave transversal", "El patio del monasterio"],
      explicacion: "Prolonga las naves laterales y en ella se abren capillas radiales.",
      esquema: "santiago"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es la tribuna?",
      correcta: "Una galería alta sobre las naves laterales",
      incorrectas: ["Un pasillo alrededor del altar", "Un espacio bajo el presbiterio", "Una torre sobre el crucero"],
      explicacion: "Se abre a la nave central. En Santiago rodea todo el templo.",
      esquema: "seccion"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es el cimborrio?",
      correcta: "Un cuerpo en forma de torre sobre el crucero",
      incorrectas: ["Una capilla de la girola", "La pieza que sostiene el alero", "El arco que enmarca la portada"],
      explicacion: "Da luz al crucero y aloja la cúpula, como en Frómista.",
      esquema: "fromista"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Para qué sirven las trompas?",
      correcta: "Para pasar de una planta cuadrada a una octogonal",
      incorrectas: ["Para recoger el agua de lluvia", "Para iluminar la cripta", "Para sujetar las campanas"],
      explicacion: "Son pequeñas bóvedas en los ángulos. Las tiene el cimborrio de Frómista."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Para qué sirven los contrafuertes?",
      correcta: "Recogen por fuera los empujes de la bóveda",
      incorrectas: ["Decoran el interior de la nave", "Sostienen el tejado de madera", "Separan las naves entre sí"],
      explicacion: "Son refuerzos verticales adosados al muro por fuera.",
      esquema: "seccion"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es un canecillo o modillón?",
      correcta: "Una pieza saliente que sostiene el alero",
      incorrectas: ["El pilar central de la puerta", "Un capitel con escenas", "Una moldura de tacos"],
      explicacion: "En el románico suelen estar esculpidos con animales, personas o seres fantásticos."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es el ajedrezado jaqués?",
      correcta: "Una moldura de tacos alternos, como un tablero",
      incorrectas: ["Un suelo de mosaico de dos colores", "Arcos con dovelas de dos colores", "Una bóveda de nervios cruzados"],
      explicacion: "Nace en Jaca y se extiende por el Camino, por ejemplo hasta Frómista."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué son las bandas lombardas?",
      correcta: "Arquillos ciegos y pilastras planas en el exterior",
      incorrectas: ["Frisos pintados en el ábside", "Columnas de mármol de colores", "Rejas de hierro de las capillas"],
      explicacion: "Son típicas del primer románico: Tahull, Cardona."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es el crismón?",
      correcta: "El monograma de Cristo, con las letras griegas X y P",
      incorrectas: ["Un capitel con animales fantásticos", "La cruz que corona el cimborrio", "Una pila bautismal"],
      explicacion: "Es frecuente en los tímpanos, como en Jaca. Frómista tiene uno sobre la puerta norte."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué tipo de iglesia tiene transepto de tres naves, tribuna y girola con capillas radiales?",
      correcta: "La iglesia de peregrinación",
      incorrectas: ["La iglesia mozárabe", "La iglesia cisterciense", "La basílica paleocristiana"],
      explicacion: "Por ejemplo, Santiago, Conques y San Sernín de Toulouse.",
      esquema: "santiago"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Para qué tiene girola la iglesia de peregrinación?",
      correcta: "Para que los peregrinos circulen sin interrumpir el culto",
      incorrectas: ["Para enterrar a los reyes", "Para colgar las campanas", "Para dar luz a la nave central"],
      explicacion: "Así podían recorrer el templo y venerar las reliquias.",
      esquema: "santiago"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué técnicas usa la pintura románica?",
      correcta: "Fresco en los muros y temple sobre tabla",
      incorrectas: ["Óleo sobre lienzo", "Acuarela sobre papel", "Solo mosaico de vidrio"],
      explicacion: "El temple se usa en los frontales de altar. También destaca la miniatura de los códices."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Cómo es la pintura románica?",
      correcta: "Colores planos, contornos negros y fondos lisos",
      incorrectas: ["Paisajes con mucha profundidad", "Claroscuro intenso", "Colores difuminados y suaves"],
      explicacion: "Sin perspectiva, con figuras frontales y simétricas y perspectiva jerárquica."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es una Virgen Sedes sapientiae?",
      correcta: "La Virgen sentada de frente con el Niño en el regazo",
      incorrectas: ["La Virgen llorando al pie de la cruz", "La Virgen sola, rezando", "La Virgen de perfil, amamantando"],
      explicacion: "Significa «trono de la sabiduría»: la Virgen es el trono del Niño."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "En la escultura románica, ¿qué es una Majestad?",
      correcta: "Un Cristo crucificado vestido con túnica",
      incorrectas: ["Un rey sentado en su trono", "Una Virgen coronada", "Un ángel con trompeta"],
      explicacion: "Por ejemplo, la Majestat Batlló, una talla en madera policromada."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué es el parteluz o mainel?",
      correcta: "Un pilar que divide en dos la puerta",
      incorrectas: ["El arco que enmarca el tímpano", "La pieza horizontal sobre la puerta", "Un lateral de la portada"],
      explicacion: "En el Pórtico de la Gloria lleva la figura de Santiago.",
      esquema: "portada"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Cómo se cubren las naves de Frómista?",
      correcta: "Con bóveda de cañón y arcos fajones",
      incorrectas: ["Con techumbre de madera", "Con bóvedas de crucería", "Con cúpulas en cada tramo"],
      explicacion: "Los muros se refuerzan por fuera con contrafuertes.",
      esquema: "fromista"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué forma tienen las dos torres de los pies de Frómista?",
      correcta: "Cilíndrica",
      incorrectas: ["Cuadrada", "Octogonal", "Hexagonal"],
      explicacion: "El cimborrio del crucero, en cambio, es octogonal.",
      esquema: "fromista"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Qué separa los tres registros del tímpano de Conques?",
      correcta: "Bandas con inscripciones latinas",
      incorrectas: ["Columnas de mármol", "Arquillos lombardos", "Vidrieras de colores"],
      explicacion: "Las inscripciones recorren las bandas y explican las escenas.",
      esquema: "conques"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "En el tímpano de Conques, ¿dónde están los elegidos?",
      correcta: "A la derecha de Cristo (izquierda del espectador)",
      incorrectas: ["A la izquierda de Cristo (derecha del espectador)", "En la parte de arriba, con la cruz", "Debajo de Cristo, en el centro"],
      explicacion: "Regla de oro: la derecha de Cristo es la izquierda del espectador. Allí está la salvación.",
      esquema: "conques"
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Cómo aparece Cristo en la Duda de santo Tomás de Silos?",
      correcta: "Más grande, con nimbo crucífero, mostrando la llaga",
      incorrectas: ["Del mismo tamaño que los apóstoles", "Sentado dentro de una mandorla", "Crucificado y con túnica"],
      explicacion: "Es perspectiva jerárquica. Tomás, abajo, mete el dedo en la herida."
    },
    {
      tema: "estilo", nivel: "normal",
      texto: "¿Cómo se colocan los apóstoles en la Duda de santo Tomás?",
      correcta: "En tres filas superpuestas e iguales",
      incorrectas: ["En círculo alrededor de Cristo", "En un paisaje, unos detrás de otros", "Sentados alrededor de una mesa"],
      explicacion: "Rostros repetidos y pliegues finos y paralelos: geometrización y horror vacui."
    },

    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Cuántos canecillos tiene aproximadamente San Martín de Frómista?",
      correcta: "Más de 300",
      incorrectas: ["Unos 30", "Unos 64", "Más de 1000"],
      explicacion: "Representan animales, personas y seres fantásticos."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué bóveda cubre la tribuna de la catedral de Santiago?",
      correcta: "De cuarto de cañón",
      incorrectas: ["De arista", "De crucería", "De cañón apuntado"],
      explicacion: "Contrarresta el empuje de la bóveda central y lo lleva a muros y contrafuertes.",
      esquema: "seccion"
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué altura tiene la nave central de la catedral de Santiago?",
      correcta: "Unos 22 m",
      incorrectas: ["Unos 9 m", "Unos 43 m", "Unos 70 m"],
      explicacion: "Y 32 m en el crucero. Las naves miden unos 100 m de largo y el transepto unos 70 m."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Cuántos personajes tiene el tímpano de Conques?",
      correcta: "124",
      incorrectas: ["24", "64", "300"],
      explicacion: "En 29 escenas y 24 bloques de caliza, con restos de policromía."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué aparece en el Infierno del tímpano de Conques?",
      correcta: "La boca de Leviatán y Satanás",
      incorrectas: ["El Árbol de Jesé", "Abraham bajo arquerías", "Los 24 ancianos"],
      explicacion: "Su caos contrasta con el orden sereno del Paraíso.",
      esquema: "conques"
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Quién acoge a los justos en el Paraíso del tímpano de Conques?",
      correcta: "Abraham",
      incorrectas: ["Santiago", "Carlomagno", "El maestro Mateo"],
      explicacion: "Abraham, bajo arquerías, en el registro inferior a la derecha de Cristo.",
      esquema: "conques"
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué dice el libro del Pantocrátor de Tahull?",
      correcta: "«Ego sum lux mundi»",
      incorrectas: ["«Misit me Dominus»", "«Ora et labora»", "«Pax vobis»"],
      explicacion: "«Yo soy la luz del mundo». «Misit me Dominus» es la cartela de Santiago en el Pórtico de la Gloria."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué letras aparecen a los lados del Pantocrátor de Tahull?",
      correcta: "Alfa y omega",
      incorrectas: ["X y P", "A y Z", "I y N"],
      explicacion: "Significan principio y fin. X y P forman el crismón."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué figura ocupa el parteluz del Pórtico de la Gloria?",
      correcta: "Santiago sentado",
      incorrectas: ["Cristo juez", "San Pedro con las llaves", "El maestro Mateo arrodillado"],
      explicacion: "Lleva la cartela «Misit me Dominus». Debajo está el Árbol de Jesé."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué llevan los 24 ancianos de la arquivolta del Pórtico de la Gloria?",
      correcta: "Instrumentos musicales",
      incorrectas: ["Espadas", "Libros abiertos", "Llaves"],
      explicacion: "Son los ancianos del Apocalipsis, y conversan y sonríen."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué es el «Santo dos Croques» del Pórtico de la Gloria?",
      correcta: "La figura arrodillada del maestro Mateo",
      incorrectas: ["Una reliquia del apóstol", "La figura de Santiago del parteluz", "El sepulcro de Gelmírez"],
      explicacion: "El maestro se representó a sí mismo arrodillado, en la parte baja del pórtico."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué es en realidad el «tapiz» de Bayeux?",
      correcta: "Un bordado",
      incorrectas: ["Un fresco", "Un tapiz de lana tejido", "Un mosaico"],
      explicacion: "Mide unos 68 m y es probablemente de la década de 1070. Narra la conquista normanda."
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "En el tetramorfo, ¿qué símbolo corresponde a san Marcos?",
      correcta: "El león",
      incorrectas: ["El toro", "El águila", "El hombre o ángel"],
      explicacion: "La fuerza de la palabra de Cristo, que expulsa demonios.",
      esquema: "tetramorfo"
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "En el tetramorfo, ¿qué símbolo corresponde a san Lucas?",
      correcta: "El toro",
      incorrectas: ["El león", "El águila", "El hombre o ángel"],
      explicacion: "Mateo: hombre o ángel. Marcos: león. Juan: águila.",
      esquema: "tetramorfo"
    },
    {
      tema: "estilo", nivel: "extremo",
      texto: "¿Qué hay encima del arco de la Duda de santo Tomás?",
      correcta: "Una ciudad almenada con torres",
      incorrectas: ["Un coro de ángeles", "El tetramorfo", "Un paisaje con árboles"],
      explicacion: "El arco de medio punto sobre columnas enmarca toda la escena."
    },

    /* ============ ETAPAS ============ */
    {
      tema: "etapas", nivel: "basico",
      texto: "¿Cuáles son las tres etapas del románico?",
      correcta: "Primer románico, románico pleno y tardorrománico",
      incorrectas: ["Arcaico, clásico y helenístico", "República, Imperio y Bajo Imperio", "Prerrománico, mudéjar y gótico"],
      explicacion: "Van de finales del s. X a inicios del s. XIII."
    },
    {
      tema: "etapas", nivel: "basico",
      texto: "¿Hacia qué estilo evoluciona el tardorrománico?",
      correcta: "Hacia el gótico",
      incorrectas: ["Hacia el prerrománico", "Hacia el paleocristiano", "Hacia el bizantino"],
      explicacion: "Aparecen arcos apuntados, primeras crucerías y figuras más naturales."
    },
    {
      tema: "etapas", nivel: "basico",
      texto: "¿Cómo eran las iglesias del primer románico?",
      correcta: "Pequeñas, de piedra poco labrada y con bandas lombardas",
      incorrectas: ["Enormes, de sillería y con girola", "De ladrillo y con arcos de herradura", "De madera y sin bóvedas"],
      explicacion: "Por ejemplo, San Vicente de Cardona o las iglesias del valle de Boí."
    },
    {
      tema: "etapas", nivel: "basico",
      texto: "¿A qué etapa pertenecen las cuatro obras PAU del románico?",
      correcta: "Al románico pleno",
      incorrectas: ["Al primer románico", "Al tardorrománico", "Al prerrománico"],
      explicacion: "Frómista, Santiago, la Duda de santo Tomás y Conques: finales del s. XI - mediados del s. XII."
    },
    {
      tema: "etapas", nivel: "basico",
      texto: "¿En qué etapa hay grandes edificios de sillería y gran escultura en portadas y claustros?",
      correcta: "En el románico pleno",
      incorrectas: ["En el primer románico", "En el prerrománico", "En el paleocristiano"],
      explicacion: "Es también la etapa de las grandes iglesias de peregrinación."
    },
    {
      tema: "etapas", nivel: "basico",
      texto: "¿De qué arte toma el románico el arco de medio punto y las bóvedas?",
      correcta: "Del arte romano",
      incorrectas: ["Del arte gótico", "Del arte islámico", "Del arte mudéjar"],
      explicacion: "De ahí viene también el nombre del estilo."
    },

    {
      tema: "etapas", nivel: "normal",
      texto: "¿Qué rasgos del tardorrománico anuncian el gótico?",
      correcta: "Arcos apuntados, primeras crucerías y figuras más naturales",
      incorrectas: ["Bandas lombardas y arquillos ciegos", "Arcos de herradura y dovelas bicolores", "Muros finos de ladrillo"],
      explicacion: "Ejemplos: el Pórtico de la Gloria y la catedral vieja de Salamanca."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿Dónde nace el primer románico, o románico lombardo?",
      correcta: "En el norte de Italia y el Pirineo oriental",
      incorrectas: ["En Andalucía y el norte de África", "En Normandía e Inglaterra", "En Grecia y Asia Menor"],
      explicacion: "Nace a finales del s. X y en el s. XI."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿Qué escuela francesa cubre sus naves con cúpulas por influencia bizantina?",
      correcta: "Aquitania y el Périgord",
      incorrectas: ["Normandía", "Borgoña", "El Languedoc"],
      explicacion: "Por ejemplo, Saint-Front de Périgueux."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿Qué caracteriza al románico italiano?",
      correcta: "Edificios separados, mármoles y peso de la tradición clásica",
      incorrectas: ["El westwerk y muchas torres", "Las fachadas de dos torres y tribunas", "La austeridad del Císter"],
      explicacion: "En Pisa, la catedral, el baptisterio y el campanile son edificios separados."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿Qué elemento es propio del románico germánico?",
      correcta: "El westwerk, un cuerpo occidental con torres",
      incorrectas: ["El campanile separado de la iglesia", "Las naves cubiertas con cúpulas", "El ajedrezado jaqués"],
      explicacion: "Es de origen carolingio. Ejemplo: la catedral de Espira."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿Qué corriente de pintura románica es más narrativa y movida?",
      correcta: "La francorrománica",
      incorrectas: ["La bizantinizante", "La lombarda", "La cisterciense"],
      explicacion: "Ejemplos: Saint-Savin y el Panteón de San Isidoro de León."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿A qué corriente pertenece el Pantocrátor de Tahull?",
      correcta: "A la bizantinizante",
      incorrectas: ["A la francorrománica", "A la mudéjar", "A la gótica lineal"],
      explicacion: "Es hierática, frontal y solemne, como Sant'Angelo in Formis."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿Qué arte es la fuente directa del románico germánico?",
      correcta: "El carolingio y otoniano",
      incorrectas: ["El bizantino", "El islámico", "El mudéjar"],
      explicacion: "De él toma el westwerk, las torres y la planta monástica."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿Qué estilo nace al unir la estructura románica con la técnica islámica del ladrillo?",
      correcta: "El mudéjar",
      incorrectas: ["El gótico", "El lombardo", "El cisterciense"],
      explicacion: "Por ejemplo, en Sahagún y Arévalo."
    },
    {
      tema: "etapas", nivel: "normal",
      texto: "¿Qué obra es de transición al gótico?",
      correcta: "El Pórtico de la Gloria",
      incorrectas: ["San Martín de Frómista", "La catedral de Espira", "San Vicente de Cardona"],
      explicacion: "Su naturalismo y su expresividad anuncian la escultura de los siglos XIII y XIV."
    },

    {
      tema: "etapas", nivel: "extremo",
      texto: "¿Qué obra pertenece al primer románico?",
      correcta: "San Vicente de Cardona",
      incorrectas: ["La catedral de Santiago", "El Pórtico de la Gloria", "Santa Fe de Conques"],
      explicacion: "Iglesia lombarda, con bandas lombardas y arquillos ciegos."
    },
    {
      tema: "etapas", nivel: "extremo",
      texto: "¿Qué obra pertenece al tardorrománico?",
      correcta: "La catedral vieja de Salamanca",
      incorrectas: ["San Martín del Canigó", "Santa Fe de Conques", "San Isidoro de León"],
      explicacion: "Con el Pórtico de la Gloria y Zamora, es de la transición al gótico."
    },
    {
      tema: "etapas", nivel: "extremo",
      texto: "¿Desde cuándo se construyó Cluny III, la mayor iglesia de Europa hasta el s. XVI?",
      correcta: "Desde 1088",
      incorrectas: ["Desde 910", "Desde 1168", "Desde 1030"],
      explicacion: "La levantó el abad Hugo de Semur, con cinco naves y doble transepto."
    },
    {
      tema: "etapas", nivel: "extremo",
      texto: "¿Qué edificio sirvió de modelo a Saint-Front de Périgueux?",
      correcta: "San Marcos de Venecia",
      incorrectas: ["San Sernín de Toulouse", "Cluny III", "La catedral de Espira"],
      explicacion: "Por eso sus naves se cubren con cúpulas, por influencia bizantina."
    },
    {
      tema: "etapas", nivel: "extremo",
      texto: "¿Dónde hay arcos con dovelas de distinto color de influencia hispanoárabe?",
      correcta: "En Vézelay",
      incorrectas: ["En Durham", "En Espira", "En Frómista"],
      explicacion: "Muestra que el Camino transmitía influencias en las dos direcciones."
    },
    {
      tema: "etapas", nivel: "extremo",
      texto: "¿Cuál es el mayor edificio románico conservado?",
      correcta: "La catedral de Espira",
      incorrectas: ["La catedral de Santiago", "La catedral de Durham", "San Sernín de Toulouse"],
      explicacion: "Es una catedral imperial alemana (1030-1061)."
    },
    {
      tema: "etapas", nivel: "extremo",
      texto: "¿A qué edificio llegó la pintura francorrománica a través del Camino?",
      correcta: "Al Panteón de San Isidoro de León",
      incorrectas: ["A San Clemente de Tahull", "A Sant'Angelo in Formis", "A la catedral de Pisa"],
      explicacion: "Viene del oeste de Francia, como Saint-Savin-sur-Gartempe."
    },
    {
      tema: "etapas", nivel: "extremo",
      texto: "¿Qué imagen bizantina inspira la Virgen Sedes sapientiae?",
      correcta: "La Virgen Theotokos",
      incorrectas: ["La Venus griega", "El retrato funerario romano", "La Virgen gótica sonriente"],
      explicacion: "El arte bizantino aporta también el Pantocrátor, la frontalidad y el oro."
    }
  ]
};
