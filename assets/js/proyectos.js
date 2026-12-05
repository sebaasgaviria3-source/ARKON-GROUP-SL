/* ==========================================================================
   ARKON group SL — Catálogo de proyectos
   --------------------------------------------------------------------------
   Único punto de edición de los proyectos: la rejilla de la portada
   (index.html) y la ficha de cada obra (proyecto.html) se generan desde aquí.

   Para añadir un proyecto:
     1. Exporta sus fotos a /assets/img/ como  nombre-640.webp  y  nombre-1400.webp
     2. Añade su tamaño en IMAGENES (ancho x alto del archivo de 640 px).
     3. Copia un bloque de PROYECTOS y edita sus campos.
   Las categorías válidas están en CATEGORIAS.
   ========================================================================== */

window.ARKON = window.ARKON || {};

ARKON.CATEGORIAS = {
  reformas: "Reformas",
  instalaciones: "Instalaciones",
  acabados: "Pintura y acabados",
  carpinteria: "Carpintería",
  rehabilitacion: "Rehabilitación"
};

/* Proporciones reales de cada foto (evita saltos de maquetación al cargar). */
ARKON.IMAGENES = {
  "salon-comedor":              { w: 640, h: 444, alt: "Salón-comedor reformado con suelo de madera, techo con luz indirecta y lámparas cuadradas de madera" },
  "habitacion-suelo-laminado":  { w: 640, h: 959, alt: "Dormitorio con suelo laminado recién instalado y paredes preparadas para acabado" },
  "tabiqueria-pladur":          { w: 640, h: 959, alt: "Tabique de placa de yeso montado junto a un hueco de paso" },
  "enlucido-pared":             { w: 640, h: 959, alt: "Operario aplicando pasta de alisado en una pared con espátula" },
  "cuadro-electrico":           { w: 640, h: 959, alt: "Cuadro eléctrico nuevo con interruptores automáticos y cableado ordenado" },
  "instalacion-tuberias":       { w: 640, h: 960, alt: "Haz de tuberías grises de instalación recorriendo un muro de hormigón" },
  "pintura-airless":            { w: 640, h: 427, alt: "Pintor con equipo de protección aplicando pintura con máquina airless en una estancia protegida" },
  "pintura-detalle":            { w: 640, h: 427, alt: "Detalle de la pistola y la máquina de pintura airless en uso" },
  "ventana-montaje":            { w: 640, h: 427, alt: "Operario fijando el herraje de una ventana con un atornillador" },
  "carpinteria-puerta-ventana": { w: 640, h: 959, alt: "Estancia en obra con ventana nueva y hoja de puerta preparada para su colocación" },
  "marco-puerta":               { w: 640, h: 427, alt: "Operario ajustando el marco de una puerta en una pared recién pintada" },
  "fachada-accesos":            { w: 640, h: 427, alt: "Acceso exterior en rehabilitación con puerta de madera, carpintería nueva y material de obra" }
};

ARKON.PROYECTOS = [
  {
    id: "salon-comedor-diafano",
    titulo: "Salón-comedor diáfano",
    categoria: "reformas",
    tipo: "Reforma integral de vivienda",
    portada: "salon-comedor",
    galeria: ["salon-comedor"],
    resumen: "Unificamos salón y comedor en un único espacio con luz indirecta perimetral, suelo continuo de madera y cerramiento acristalado de perfilería negra.",
    descripcion: [
      "El objetivo: ganar amplitud y luz sin perder la separación del despacho. Se retiró la tabiquería no estructural, se dejaron vistos los pilares metálicos tratados en negro y se diseñó un falso techo con foseado para la iluminación indirecta y la climatización por conductos.",
      "El cerramiento de vidrio con perfilería negra separa la zona de trabajo sin cortar la luz natural. El acabado se resolvió con suelo laminado de tono madera y pintura en blanco cálido."
    ],
    trabajos: [
      "Demolición de tabiquería no estructural",
      "Falso techo con foseado y tira LED perimetral",
      "Climatización por conductos con rejillas lineales",
      "Cerramiento acristalado con perfilería negra",
      "Suelo laminado y rodapié a juego",
      "Pintura plástica en paredes y techos"
    ]
  },
  {
    id: "redistribucion-y-suelos",
    titulo: "Redistribución, tabiquería y suelos",
    categoria: "reformas",
    tipo: "Reforma de vivienda",
    portada: "habitacion-suelo-laminado",
    galeria: ["habitacion-suelo-laminado", "tabiqueria-pladur", "enlucido-pared"],
    resumen: "Nueva distribución de estancias con tabiquería seca, alisado de paredes y suelo laminado en toda la vivienda.",
    descripcion: [
      "Para adaptar la distribución a las necesidades de uso se levantaron nuevos tabiques de placa de yeso con aislamiento acústico interior y se preparó el paso de instalaciones antes del cierre.",
      "Tras el alisado de paredes se colocó suelo laminado en todas las estancias, dejando la vivienda lista para pintar y amueblar."
    ],
    trabajos: [
      "Tabiquería de placa de yeso con aislamiento",
      "Preinstalación eléctrica en tabiques nuevos",
      "Alisado y preparación de paramentos",
      "Suelo laminado con lámina acústica"
    ]
  },
  {
    id: "instalacion-electrica",
    titulo: "Instalación eléctrica completa",
    categoria: "instalaciones",
    tipo: "Renovación de instalación eléctrica",
    portada: "cuadro-electrico",
    galeria: ["cuadro-electrico", "tabiqueria-pladur"],
    resumen: "Sustitución completa del cableado y nuevo cuadro general con circuitos independientes y protecciones diferenciadas.",
    descripcion: [
      "Una reforma es el momento de poner al día la instalación eléctrica. Se rehízo el cableado completo y se montó un cuadro nuevo con circuitos separados para cocina, climatización, iluminación y tomas de uso general.",
      "Todo el trabajo se coordinó con el resto de oficios para cerrar tabiques y techos una sola vez."
    ],
    trabajos: [
      "Nuevo cuadro general de mando y protección",
      "Cableado completo por circuitos independientes",
      "Mecanismos e iluminación",
      "Coordinación con tabiquería y falsos techos"
    ]
  },
  {
    id: "red-de-tuberias",
    titulo: "Red de tuberías y climatización",
    categoria: "instalaciones",
    tipo: "Instalaciones de fontanería y climatización",
    portada: "instalacion-tuberias",
    galeria: ["instalacion-tuberias"],
    resumen: "Trazado ordenado de tuberías en paralelo sobre muro de hormigón, registrable y preparado para su mantenimiento.",
    descripcion: [
      "En zonas técnicas la instalación queda a la vista, así que el orden es parte del acabado. Se planificó el recorrido de cada línea para que todas discurran en paralelo, con curvas a la misma distancia y anclajes alineados.",
      "El resultado es una instalación fácil de identificar, revisar y ampliar."
    ],
    trabajos: [
      "Replanteo del trazado de instalaciones",
      "Montaje de tuberías en paralelo con anclajes alineados",
      "Conexión a equipos y pruebas de estanqueidad"
    ]
  },
  {
    id: "pintura-interior",
    titulo: "Pintura interior con airless",
    categoria: "acabados",
    tipo: "Pintura y acabados",
    portada: "pintura-airless",
    galeria: ["pintura-airless", "pintura-detalle", "enlucido-pared"],
    resumen: "Preparación de soportes y pintura con máquina airless para un acabado uniforme en grandes superficies y en menos tiempo.",
    descripcion: [
      "Antes de pintar se protegen suelos, carpinterías y huecos, y se alisan las paredes para eliminar imperfecciones. La aplicación con airless deja una capa homogénea sin marcas de rodillo y reduce los días de obra.",
      "Al terminar se retira toda la protección y se entrega la estancia limpia."
    ],
    trabajos: [
      "Protección integral de suelos y carpinterías",
      "Alisado y lijado de paredes",
      "Imprimación y pintura con máquina airless",
      "Limpieza final"
    ]
  },
  {
    id: "puertas-y-ventanas",
    titulo: "Puertas y ventanas nuevas",
    categoria: "carpinteria",
    tipo: "Carpintería interior y exterior",
    portada: "ventana-montaje",
    galeria: ["ventana-montaje", "carpinteria-puerta-ventana", "marco-puerta"],
    resumen: "Sustitución de ventanas y puertas de paso con ajuste de herrajes, marcos aplomados y remates limpios.",
    descripcion: [
      "Cambiar la carpintería mejora el aislamiento y el confort de la vivienda desde el primer día. Se retiraron las piezas antiguas, se repararon los huecos y se colocaron las nuevas carpinterías aplomadas y niveladas.",
      "Cada hoja se regula hasta que cierra sin holguras y los remates se sellan y pintan."
    ],
    trabajos: [
      "Retirada de carpintería antigua",
      "Reparación y preparación de huecos",
      "Colocación de ventanas y puertas de paso",
      "Regulación de herrajes y sellado"
    ]
  },
  {
    id: "acceso-y-fachada",
    titulo: "Rehabilitación de acceso exterior",
    categoria: "rehabilitacion",
    tipo: "Rehabilitación",
    portada: "fachada-accesos",
    galeria: ["fachada-accesos"],
    resumen: "Renovación de la entrada de la vivienda: carpintería exterior, puerta de madera y saneado de paramentos.",
    descripcion: [
      "Se sanearon los paramentos, se sustituyó la carpintería exterior por una nueva con mejor aislamiento y se colocó una puerta de madera maciza.",
      "Los trabajos se organizaron para que la vivienda mantuviera un acceso seguro durante toda la obra."
    ],
    trabajos: [
      "Saneado y reparación de paramentos exteriores",
      "Nueva carpintería exterior",
      "Puerta de entrada de madera",
      "Organización de un acceso seguro durante la obra"
    ]
  }
];
