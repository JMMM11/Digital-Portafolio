/*
 * PROYECTOS: este es el unico archivo que editas para agregar, quitar o cambiar proyectos.
 * La pagina de inicio muestra los que tienen featured: true; projects.html los muestra todos.
 *
 * Para agregar uno, copia un bloque { ... } completo y cambia sus datos:
 *   title    Nombre del proyecto.
 *   kind     Etiqueta corta que se ve en la tarjeta.
 *   category "gift" | "website" | "app". La usan los filtros de projects.html.
 *   summary  Una o dos frases: que es y que problema resuelve.
 *   role     Tu rol. Si lo dejas vacio (""), no se muestra.
 *   stack    Tecnologias, en el orden en que quieres que aparezcan.
 *   image    Captura en assets/images/projects/ (1280x800). Usa "" si no tienes captura.
 *   alt      Descripcion de la captura para lectores de pantalla.
 *   demo     URL de la demo en vivo. Usa "" si no hay.
 *   repo     URL del repositorio. Usa "" si no hay.
 *   date     Fecha del proyecto (AAAA-MM-DD). Se muestra el ano en las tarjetas y la fecha en el ls de projects.html.
 *   note     Texto opcional que aparece cuando falta la demo o el repositorio.
 *   spotlight  Opcional. 1, 2, 3...: obra principal. Sale primero en el museo y en los destacados
 *              de projects.html, en ese orden,
 *              con problem (que resuelve), challenge (lo mas dificil y como se resolvio)
 *              y result (solo con un dato real; si no hay, dejalo en "").
 *   es       Los mismos textos en espanol (kind, summary, role, alt, note, problem, challenge, result).
 *            Si falta alguno, se muestra el texto en ingles.
 */
window.PROJECTS = [
  {
    title: "Kirei Technology",
    kind: "Online store",
    category: "website",
    featured: true,
    summary: "The online store of Kirei Technology in Panama. It sells headphones, watches, speakers, accessories and perfumes in its Aroma section, has an Anime zone and books computer repairs. Orders are saved in Firestore and confirmed over WhatsApp, and the owner runs products, stock, prices and orders from an admin panel.",
    role: "Front-end and back-end development",
    stack: ["React", "Vite", "Firebase", "Firestore", "Three.js", "Motion"],
    image: "assets/images/projects/kirei-technology.webp",
    alt: "Kirei Technology home page: a purple and a white Pokémon Bluetooth speaker floating over a glowing podium, with their specs and a View product button.",
    demo: "https://kirie-technology-93481.web.app/",
    repo: "https://github.com/JMMM11/KIREITECHNOLOGY",
    date: "2026-10-22",
    note: "",
    spotlight: 1,
    problem: "A small tech shop in Panama needed to sell online without a physical store: a catalog customers can browse, a cart, and orders that reach the owner on WhatsApp, the channel his customers already use.",
    challenge: "Running a real store on Firebase's free plan, with no Cloud Functions. All the security lives in the Firestore rules, which are tested in an emulator on every push, and each night the CI rebuilds the sitemap and a Google Shopping feed from the live catalog.",
    result: "",
    es: {
      kind: "Tienda en línea",
      summary: "La tienda en línea de Kirei Technology, en Panamá. Vende audífonos, relojes, bocinas, accesorios y perfumes en su sección Aroma, tiene una zona Anime y agenda reparaciones de computadoras. Los pedidos se guardan en Firestore y se confirman por WhatsApp, y el dueño maneja productos, stock, precios y pedidos desde un panel de administración.",
      role: "Desarrollo front-end y back-end",
      alt: "Inicio de Kirei Technology: una bocina Bluetooth Pokémon morada y otra blanca flotando sobre un podio iluminado, con sus datos y un botón Ver producto.",
      note: "",
      problem: "Una pequeña tienda de tecnología en Panamá necesitaba vender en línea sin local físico: un catálogo para navegar, un carrito y pedidos que le lleguen al dueño por WhatsApp, el canal que sus clientes ya usan.",
      challenge: "Montar una tienda real en el plan gratis de Firebase, sin Cloud Functions. Toda la seguridad vive en las reglas de Firestore, que se prueban en un emulador en cada push, y cada noche el CI regenera el mapa del sitio y un feed para Google Shopping desde el catálogo en vivo.",
    }
  },
  {
    title: "GREENOVA",
    kind: "Student company website",
    category: "website",
    featured: true,
    summary: "A bilingual site for GREENOVA, a student company from Escuela Secundaria Pedro Pablo Sánchez in La Chorrera that germinates corn, cucumber and tomato seedlings in an automated chamber and delivers them ready to transplant. It has a video hero, a 3D scene of a growing seedling, a shop with a cart that needs no account, a batch planner and a contact form.",
    role: "Front-end development",
    stack: ["React", "TypeScript", "Vite", "Three.js", "Tailwind CSS", "Motion"],
    image: "assets/images/projects/greenova.webp",
    alt: "GREENOVA home page: the headline Donde crece el futuro over a photo of the germination chamber with seedling trays.",
    demo: "https://greenova-pps.vercel.app/es",
    repo: "https://github.com/JMMM11/GREENOVA",
    date: "2026-11-24",
    note: "",
    es: {
      kind: "Sitio de empresa estudiantil",
      summary: "Un sitio bilingüe para GREENOVA, empresa estudiantil de la Escuela Secundaria Pedro Pablo Sánchez en La Chorrera que germina plantones de maíz, pepino y tomate en una cámara automatizada y los entrega listos para trasplante. Tiene un hero en video, una escena 3D de un plantón que crece, una tienda con carrito sin cuentas, un planificador de lotes y un formulario de contacto.",
      role: "Desarrollo front-end",
      alt: "Inicio de GREENOVA: el titular Donde crece el futuro sobre una foto de la cámara de germinación con bandejas de plantones.",
      note: "",
    }
  },
  {
    title: "Supérate Classes",
    kind: "Student learning portal",
    category: "app",
    featured: false,
    summary: "A campus portal for students of ¡Supérate! Fundación Alberto Motta in Panama. Junior and Freshmen enter their classroom with a key, filter classes by month and topic, open the presentations, track their progress, practice in a workshop and post on a shared wall. Teachers edit texts, dates and announcements from an admin panel.",
    role: "Front-end development",
    stack: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
    image: "assets/images/projects/superate-clases.webp",
    alt: "Supérate Classes home page: the headline Supérate Classes over a photo of the foundation's building, with the menu Home, Classes, Resources and About.",
    demo: "https://jmmm11.github.io/Superate-Clases/pages/home.html",
    repo: "https://github.com/JMMM11/Superate-Clases",
    date: "2026-12-12",
    note: "",
    es: {
      kind: "Portal de clases para estudiantes",
      summary: "Un portal de campus para los estudiantes de ¡Supérate! Fundación Alberto Motta en Panamá. Junior y Freshmen entran a su aula con una clave, filtran las clases por mes y tema, abren las presentaciones, siguen su progreso, practican en un taller y publican en un mural compartido. Los docentes editan textos, fechas y anuncios desde un panel de administración.",
      role: "Desarrollo front-end",
      alt: "Inicio de Supérate Classes: el titular Supérate Classes sobre una foto del edificio de la fundación, con el menú Home, Classes, Resources y About.",
      note: "",
    }
  },
  {
    title: "FLUYA",
    kind: "Community alert platform",
    category: "app",
    featured: true,
    summary: "A collaborative alert platform for Villa del Campo, Valle Dorado, Nicolás Solano and Martín Sánchez in La Chorrera. Neighbors report river floods, water cuts, closed roads and hospital transport needs, and an alert is only shared once other neighbors confirm it, which stops rumors. It complements SINAPROC and IDAAN, it does not replace them.",
    role: "Front-end and back-end development",
    stack: ["React", "Vite", "Supabase", "PostgreSQL", "Motion"],
    image: "assets/images/projects/fluya.webp",
    alt: "FLUYA home page: a rainy street with the headline Your community, informed in time, and a sample flood alert confirmed by three neighbors.",
    demo: "https://jmmm11.github.io/FLUYA/",
    repo: "https://github.com/JMMM11/FLUYA",
    date: "2026-10-20",
    note: "",
    spotlight: 4,
    problem: "In Villa del Campo, Valle Dorado, Nicolás Solano and Martín Sánchez, neighbors learn too late about river floods, water cuts and closed roads, and rumors spread faster than facts.",
    challenge: "",
    result: "",
    es: {
      problem: "En Villa del Campo, Valle Dorado, Nicolás Solano y Martín Sánchez los vecinos se enteran tarde de las crecidas, los cortes de agua y las vías cerradas, y los rumores corren más rápido que los datos.",
      kind: "Plataforma de alertas comunitarias",
      summary: "Una plataforma de alerta colaborativa para Villa del Campo, Valle Dorado, Nicolás Solano y Martín Sánchez, en La Chorrera. Los vecinos reportan crecidas de ríos, cortes de agua, vías cerradas y necesidades de traslado al hospital, y un aviso solo se difunde cuando otros vecinos lo confirman, así se frenan los rumores. Complementa a SINAPROC y al IDAAN, no los sustituye.",
      role: "Desarrollo front-end y back-end",
      alt: "Inicio de FLUYA: una calle bajo la lluvia con el titular Tu comunidad, informada a tiempo, y una alerta de ejemplo de crecida confirmada por tres vecinos.",
      note: "",
    }
  },
  {
    title: "La Gran Noche",
    kind: "Quinceañera invitation",
    category: "gift",
    featured: true,
    summary: "A digital invitation that plays like a story. Guests walk up to the house, receive a letter from Lady Whistledown and tour the celebration before confirming attendance. RSVPs and guest messages are saved to a database.",
    role: "Front-end and back-end development",
    stack: ["HTML", "CSS", "JavaScript", "Supabase"],
    image: "assets/images/projects/la-gran-noche.webp",
    alt: "Opening screen of the invitation: a brick townhouse covered in wisteria behind an iron gate.",
    demo: "https://jmmm11.github.io/Adriana-Victoria-Pinzon-Jaen/",
    repo: "https://github.com/JMMM11/Adriana-Victoria-Pinzon-Jaen",
    date: "2026-10-02",
    note: "",
    spotlight: 2,
    problem: "A quinceañera needed an invitation guests would remember, and the family needed one place to collect RSVPs and guest messages.",
    challenge: "Keeping the guest list private on a public website. RSVPs are stored in Supabase with row level security: guests can send a confirmation, but nobody can read, edit or delete confirmations from the page, and the site only accepts the public key. The database also checks names, message lengths and guest counts.",
    result: "", // TODO: agrega un dato real si lo tienes (por ejemplo, cuantos invitados confirmaron en linea).
    es: {
      kind: "Invitación de quinceaños",
      summary: "Una invitación digital que se vive como una historia. El invitado llega a la casa, recibe una carta de Lady Whistledown y recorre la celebración antes de confirmar su asistencia. Las confirmaciones y los mensajes se guardan en una base de datos.",
      role: "Desarrollo front-end y back-end",
      alt: "Pantalla de entrada de la invitación: una casa de ladrillo cubierta de glicinas detrás de una reja.",
      note: "",
      problem: "Unos quinceaños necesitaban una invitación que los invitados recordaran, y la familia necesitaba un solo lugar para recibir confirmaciones y mensajes.",
      challenge: "Mantener privada la lista de invitados en un sitio público. Las confirmaciones se guardan en Supabase con seguridad a nivel de fila: los invitados pueden enviar su confirmación, pero nadie puede leerlas, editarlas ni borrarlas desde la página, y el sitio solo acepta la clave pública. La base de datos también valida nombres, largo de los mensajes y cantidad de acompañantes.",
    }
  },
  {
    title: "Hydronexis",
    kind: "Informational website",
    category: "website",
    featured: true,
    summary: "Hydronexis empowers families and communities to grow fresh, healthy food through hydroponic technology, while connecting users through a marketplace designed for local exchange and collaboration.",
    role: "Front-end and back-end development",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/projects/hydronexis.webp",
    alt: "Hydronexis home page: a family tending lettuce in a home hydroponic system.",
    demo: "https://jmmm11.github.io/Hydronexis/livedemo00.template-help.com/wt_prod-10492/theme/index.html",
    repo: "https://github.com/JMMM11/Hydronexis",
    date: "2026-10-08",
    note: "",
    spotlight: 3,
    tags: ["HTML", "CSS", "JavaScript", "Python", "Flask", "Gemini API"],
    problem: "Hydronexis empowers families and communities to grow fresh, healthy food through hydroponic technology, while connecting users through a marketplace designed for local exchange and collaboration.",
    challenge: "Adding NEXIS, an assistant powered by Gemini that only answers questions about Hydronexis. It runs on a small Flask back end so the API key never reaches the browser, and its instructions tell it to say when something is not available instead of guessing.",
    result: "", // TODO: agrega un dato real si lo tienes.
    es: {
      kind: "Sitio informativo",
      summary: "Hydronexis ayuda a familias y comunidades a cultivar alimentos frescos y sanos con tecnología hidropónica, y conecta a sus usuarios con un mercado pensado para el intercambio y la colaboración local.",
      role: "Desarrollo front-end y back-end",
      alt: "Página de inicio de Hydronexis: una familia cuidando lechugas en un sistema hidropónico casero.",
      note: "",
      problem: "Hydronexis ayuda a familias y comunidades a cultivar alimentos frescos y sanos con tecnología hidropónica, y conecta a sus usuarios con un mercado pensado para el intercambio y la colaboración local.",
      challenge: "Agregar a NEXIS, un asistente con Gemini que solo responde preguntas sobre Hydronexis. Corre en un pequeño back end con Flask para que la clave de la API nunca llegue al navegador, y sus instrucciones le piden decir cuando algo no está disponible en vez de inventar.",
    }
  },
  {
    title: "PanaRoots",
    kind: "Tourism website",
    category: "website",
    featured: false,
    summary: "A site that connects travelers with the authentic Panama: its culture, traditions, gastronomy, crafts and local communities, through curated destinations, tour concepts and a cultural calendar.",
    role: "Front-end development",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/projects/panaroots.webp",
    alt: "PanaRoots home page: the name over a palm-covered island in turquoise water, with a search bar for destination, starting point and experience type.",
    demo: "https://jmmm11.github.io/Panaroots/",
    repo: "https://github.com/JMMM11/Panaroots",
    date: "2026-10-12",
    note: "",
    es: {
      kind: "Sitio de turismo",
      summary: "Un sitio que conecta a los viajeros con el Panamá auténtico: su cultura, tradiciones, gastronomía, artesanías y comunidades locales, con destinos seleccionados, ideas de tours y un calendario cultural.",
      role: "Desarrollo front-end",
      alt: "Página de inicio de PanaRoots: el nombre sobre una isla de palmeras en agua turquesa, con un buscador de destino, punto de partida y tipo de experiencia.",
      note: "",
    }
  },
  {
    title: "HealthBoost",
    kind: "Wellness website",
    category: "website",
    featured: false,
    summary: "A wellness platform that brings nutrition, mental wellness and physical activity together in one place, to help people build healthier habits with guidance from professionals and wellness partners.",
    role: "Front-end development",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/projects/healthboost.webp",
    alt: "HealthBoost home page: a pilates class behind the headline Train wherever you want, whenever you want, with buttons to choose a plan and view programs.",
    demo: "https://jmmm11.github.io/HealthBoost/",
    repo: "https://github.com/JMMM11/HealthBoost",
    date: "2026-10-12",
    note: "",
    es: {
      kind: "Sitio de bienestar",
      summary: "Una plataforma de bienestar que reúne nutrición, salud mental y actividad física en un solo lugar, para ayudar a las personas a crear hábitos más sanos con la guía de profesionales y aliados.",
      role: "Desarrollo front-end",
      alt: "Página de inicio de HealthBoost: una clase de pilates detrás del titular, con botones para elegir un plan y ver los programas.",
      note: "",
    }
  },
  {
    title: "FoodWizz",
    kind: "Product website",
    category: "website",
    featured: false,
    summary: "Official site for FoodWizz, inventory software for small restaurants and food trucks. It presents the features (real-time stock tracking, low-stock alerts, recipes and sales reports), compares pricing plans and offers the app for download.",
    role: "Front-end development",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/projects/foodwizz.webp",
    alt: "FoodWizz home page: the headline Smarter inventory for small restaurants next to a burger with its layers floating over an orange circle.",
    demo: "https://jmmm11.github.io/Foodwizz/",
    repo: "https://github.com/JMMM11/Foodwizz",
    date: "2026-10-14",
    note: "",
    tags: ["HTML", "CSS", "JavaScript", "Firebase Hosting"],
    problem: "Small restaurants and food trucks need a simple way to keep track of their stock. FoodWizz is inventory software built for them, and its site has to explain the features, compare the pricing plans and let people download the app.",
    challenge: "Making one site that runs unchanged on Firebase Hosting and in a GitHub Pages subfolder. The header and footer are shared fragments loaded on every page, and their links are recalculated from the site root, so nothing breaks when the address changes.",
    result: "", // TODO: agrega un dato real si lo tienes.
    es: {
      kind: "Sitio de producto",
      summary: "Sitio oficial de FoodWizz, un software de inventario para restaurantes pequeños y food trucks. Presenta sus funciones (control de stock en tiempo real, alertas de bajo stock, recetas y reportes de ventas), compara los planes de precio y ofrece la app para descargar.",
      role: "Desarrollo front-end",
      alt: "Página de inicio de FoodWizz: el titular junto a una hamburguesa con sus capas flotando sobre un círculo naranja.",
      note: "",
      problem: "Los restaurantes pequeños y los food trucks necesitan una forma sencilla de controlar su inventario. FoodWizz es un software de inventario hecho para ellos, y su sitio tiene que explicar las funciones, comparar los planes y permitir descargar la app.",
      challenge: "Hacer un solo sitio que funcione sin cambios en Firebase Hosting y en una subcarpeta de GitHub Pages. La cabecera y el pie son fragmentos compartidos que se cargan en cada página, y sus enlaces se recalculan desde la raíz del sitio, así nada se rompe cuando cambia la dirección.",
    }
  },
  {
    title: "Hands",
    kind: "Gesture control web app",
    category: "app",
    featured: false,
    summary: "A web app that recognizes hand gestures in real time through the camera and turns them into 3D particle effects: a beating heart, spheres, an explosion and text messages. Everything runs in the browser, and the video never leaves the device.",
    role: "Front-end development",
    stack: ["JavaScript", "Three.js", "MediaPipe Hands"],
    image: "assets/images/projects/hands.webp",
    alt: "Hands running in the browser: the word HOLA drawn in blue particles over the camera view, with a guide of gestures along the bottom.",
    demo: "https://jmmm11.github.io/Hands/",
    repo: "https://github.com/JMMM11/Hands",
    date: "2026-03-16",
    note: "The demo asks for camera access to detect your hands.",
    es: {
      kind: "Web app con gestos",
      summary: "Una web app que reconoce los gestos de las manos en tiempo real con la cámara y los convierte en efectos de partículas 3D: un corazón que late, esferas, una explosión y mensajes de texto. Todo corre en el navegador y el video nunca sale del dispositivo.",
      role: "Desarrollo front-end",
      alt: "Hands en el navegador: la palabra HOLA dibujada con partículas azules sobre la cámara, con una guía de gestos abajo.",
      note: "La demo pide acceso a la cámara para detectar tus manos.",
    }
  },
  {
    title: "Bajo el Mismo Cielo",
    kind: "Graduation gift",
    category: "gift",
    featured: false,
    summary: "A graduation gift for someone special: a letter told in chapters under a night sky, with a side index to move between them.",
    role: "Front-end development",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/projects/bajo-el-mismo-cielo.webp",
    alt: "Title screen in gold lettering over a starry sky, followed by the first chapter of the letter.",
    demo: "https://jmmm11.github.io/My-life/",
    repo: "https://github.com/JMMM11/My-life",
    date: "2025-12-16",
    note: "",
    es: {
      kind: "Regalo de graduación",
      summary: "Un regalo de graduación para alguien especial: una carta contada en capítulos bajo un cielo nocturno, con un índice lateral para moverse entre ellos.",
      role: "Desarrollo front-end",
      alt: "Pantalla de título en letras doradas sobre un cielo estrellado, seguida del primer capítulo de la carta.",
      note: "",
    }
  },
  {
    title: "Jardín de Rosas Amarillas",
    kind: "Digital gift",
    category: "gift",
    featured: false,
    summary: "A bouquet that never wilts: an illustrated, animated garden of yellow roses under the sun, made to be sent as a gift.",
    role: "Front-end development",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/projects/rosas-amarillas.webp",
    alt: "Illustrated field of yellow roses with a bee and a butterfly under a bright sun.",
    demo: "https://jmmm11.github.io/Roses/",
    repo: "https://github.com/JMMM11/Roses",
    date: "2026-09-21",
    note: "",
    es: {
      kind: "Regalo digital",
      summary: "Un ramo que nunca se marchita: un jardín ilustrado y animado de rosas amarillas bajo el sol, hecho para enviarse como regalo.",
      role: "Desarrollo front-end",
      alt: "Campo ilustrado de rosas amarillas con una abeja y una mariposa bajo un sol brillante.",
      note: "",
    }
  },
  {
    title: "Feliz Navidad",
    kind: "Animated greeting card",
    category: "gift",
    featured: false,
    summary: "A Christmas card for the browser: a tree drawn from thousands of particles, with falling snow and blinking lights.",
    role: "Front-end development",
    stack: ["HTML", "CSS", "JavaScript"],
    image: "assets/images/projects/navidad.webp",
    alt: "A Christmas tree made of green particles with a yellow star, snowflakes and colored lights on a dark background.",
    demo: "https://jmmm11.github.io/Navidad/",
    repo: "https://github.com/JMMM11/Navidad",
    date: "2025-12-22",
    note: "",
    es: {
      kind: "Tarjeta animada",
      summary: "Una tarjeta de Navidad para el navegador: un árbol dibujado con miles de partículas, nieve que cae y luces que parpadean.",
      role: "Desarrollo front-end",
      alt: "Un árbol de Navidad hecho de partículas verdes con una estrella amarilla, copos de nieve y luces de colores sobre fondo oscuro.",
      note: "",
    }
  }
];
