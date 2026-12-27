// Lista de proyectos del índice. Para añadir uno, copia un bloque y cambia sus datos.
//   nombre  texto del título
//   url     dirección pública
//   codigo  repositorio público (opcional)
//   texto   qué hace, en una o dos frases
//   aviso   qué hace falta para usarlo (opcional)
//   temas   filtros en los que aparece; uno nuevo crea su botón
//   imagen  archivo de img/, apaisado (1200 × 750 px)
//   alt     descripción de la imagen
//   fondo, tinta   color de la ficha y de su texto
//   ancho   true para que ocupe el doble (opcional)
const PROYECTOS = [
  {
    nombre: "Visor DICOM",
    url: "https://eusebiomontero.github.io/Visor_dicom/",
    codigo: "https://github.com/EusebioMontero/Visor_dicom",
    texto: "Abre radiografías y TAC en el navegador, con cortes, medidas y vista 3D para practicar con fracturas y prótesis. Los archivos no salen de tu dispositivo.",
    aviso: "Prototipo no apto para diagnóstico",
    temas: ["Herramientas"],
    imagen: "visor-dicom.jpg",
    alt: "Vista 3D de una pelvis junto a sus tres planos de corte",
    fondo: "#17313d", tinta: "#ffffff", ancho: true
  },
  {
    nombre: "MyLooi",
    url: "https://eusebiomontero.github.io/MyLooi/",
    codigo: "https://github.com/EusebioMontero/MyLooi",
    texto: "Convierte un móvil antiguo en la cara de un robot de escritorio que te mira, te reconoce y habla contigo.",
    aviso: "Pide permiso para usar la cámara",
    temas: ["Cámara y sensores"],
    imagen: "mylooi.jpg",
    alt: "Dos ojos de robot azules y brillantes sobre fondo negro",
    fondo: "#39e0ff", tinta: "#05222b"
  },
  {
    nombre: "Radar de lluvia",
    url: "https://eusebiomontero.github.io/my_radar_lluvia/",
    codigo: "https://github.com/EusebioMontero/my_radar_lluvia",
    texto: "Muestra la lluvia que ven los radares de AEMET y una previsión para las próximas dos horas.",
    temas: ["Herramientas"],
    imagen: "radar-lluvia.svg",
    alt: "Ilustración de un radar con dos manchas de lluvia",
    fondo: "#1a5fd0", tinta: "#ffffff"
  },
  {
    nombre: "MapIt",
    url: "https://mapit-web.com",
    codigo: "https://github.com/EMC2-MapItApp/web",
    texto: "Un mapa de eventos y lugares cercanos. Puedes explorarlo sin cuenta, publicar los tuyos e inscribirte en los de otras personas.",
    aviso: "Para publicar o inscribirse hay que registrarse",
    temas: ["Herramientas"],
    imagen: "mapit.svg",
    alt: "Ilustración de un mapa con tres chinchetas de colores, una de ellas con un calendario",
    fondo: "#3f51b5", tinta: "#ffffff", ancho: true
  },
  {
    nombre: "Leo con Rebeca",
    url: "https://eusebiomontero.github.io/leer_con_Rebeca/",
    codigo: "https://github.com/EusebioMontero/leer_con_Rebeca",
    texto: "Juegos para aprender a leer: sílabas, palabras, frases, sopa de letras, parejas y un álbum de pegatinas.",
    temas: ["Aprender", "Juegos"],
    imagen: "leo-con-rebeca.jpg",
    alt: "Menú con ocho juegos de lectura en fichas de colores",
    fondo: "#ffc93d", tinta: "#1f2350"
  },
  {
    nombre: "Rastro",
    url: "https://eusebiomontero.github.io/rastro/",
    codigo: "https://github.com/EusebioMontero/rastro",
    texto: "Fotografía objetos reales: una IA los identifica y te da materiales para fabricar cosas nuevas.",
    aviso: "Hay que registrarse para jugar",
    temas: ["Juegos", "Cámara y sensores"],
    imagen: "rastro.svg",
    alt: "Ilustración de una taza enfocada que se convierte en bloques de material",
    fondo: "#0b7565", tinta: "#ffffff"
  },
  {
    nombre: "Odómetro AR",
    url: "https://eusebiomontero.github.io/virtual_race/",
    codigo: "https://github.com/EusebioMontero/virtual_race",
    texto: "Mide cuánto giras y avanzas con el móvil y dibuja el recorrido en un mapa. También tiene un simulador para probarlo sin moverte.",
    aviso: "La medida completa necesita un móvil con ARCore",
    temas: ["Cámara y sensores"],
    imagen: "odometro-ar.jpg",
    alt: "Simulador con un mapa de cinco puntos numerados",
    fondo: "#ff9f43", tinta: "#2b1500"
  },
  {
    nombre: "Home IoT",
    url: "https://home-iot-0-01.web.app",
    texto: "Ajusta desde el móvil el umbral de temperatura con el que un ESP8266 enciende su LED en casa.",
    aviso: "Pide iniciar sesión con Google",
    temas: ["Herramientas", "Cámara y sensores"],
    imagen: "home-iot.svg",
    alt: "Ilustración de un dial de temperatura a 25 grados junto a un LED encendido",
    fondo: "#a8dfe8", tinta: "#10252b"
  },
  {
    nombre: "Escáner MTG",
    url: "https://eusebiomontero.github.io/Magic_scaner/",
    codigo: "https://github.com/EusebioMontero/Magic_scaner",
    texto: "Lee el título de una carta de Magic con la cámara y enlaza su ficha en Scryfall. Primera fase: una carta cada vez.",
    aviso: "Pide permiso para usar la cámara",
    temas: ["Cámara y sensores", "Herramientas"],
    imagen: "escaner-mtg.svg",
    alt: "Ilustración de una carta con el título enmarcado por el escáner",
    fondo: "#5a3fa0", tinta: "#ffffff"
  },
  {
    nombre: "Clases de inglés: Open Up 4, Unit 1",
    url: "https://claude.ai/artifact/UKgZVuHRnhZxvdmPmXQ21J",
    texto: "Tres sesiones de 45 minutos sobre los lugares de la ciudad, con vocabulario, juegos y un mini-test con soluciones.",
    temas: ["Aprender"],
    imagen: "clases-ingles.svg",
    alt: "Ilustración de una calle con oficina de correos, cine y café rotulados en inglés",
    fondo: "#d8412f", tinta: "#ffffff"
  },
  {
    nombre: "2048 en azulejos",
    url: "https://eusebiomontero.github.io/My_2048/",
    codigo: "https://github.com/EusebioMontero/My_2048",
    texto: "El juego de unir números iguales hasta llegar al 2048, con un azulejo pintado distinto para cada número. Se juega deslizando el dedo o con las flechas.",
    temas: ["Juegos"],
    imagen: "2048-azulejos.jpg",
    alt: "Pared de azulejos de colores numerados, con el 2048 en el centro",
    fondo: "#1d46b0", tinta: "#ffffff"
  }
];
