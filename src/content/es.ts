import type { LangContent } from "./types";

const aboutEs = {
  title: "¿Quién está detrás de Marrakech Proposal?",
  paras: [
    "Soy Erica, wedding & proposal planner de lujo con base en Marrakech, apasionada por crear experiencias elegantes e inolvidables inspiradas en la belleza de Marruecos.",
    "Con más de 10 años de experiencia en eventos de lujo, me especializo en propuestas románticas, elopements y celebraciones íntimas cuidadosamente diseñadas alrededor de la visión de cada pareja. Desde el desierto de Agafay hasta riads privados y rooftops exclusivos, cada detalle es cuidadosamente seleccionado para crear momentos auténticos, emocionales y atemporales.",
    "Junto a mi equipo, combinamos creatividad, organización y atención al detalle para transformar cada ocasión especial en una experiencia verdaderamente memorable.",
  ],
};

const steps = (a: [string, string][]) => ({
  steps: a.map(([title, text]) => ({ title, text })),
});

const es: LangContent = {
  nav: {
    home: "Página Principal",
    proposal: "Propuesta de Matrimonio",
    elopement: "Elopement Íntimo",
    wedding: "Boda de Lujo",
    blog: "Blog",
  },
  ui: {
    brandTag: "Propuestas · Elopements · Bodas",
    inquire: "Contactar",
    explore: "Explorar",
    discover: "Descubrir",
    eyebrowAbout: "Sobre nosotros",
    eyebrowCommitment: "Nuestro Compromiso",
    eyebrowFeatured: "Trabajos Destacados",
    eyebrowHow: "Cómo funciona",
    eyebrowTestimonials: "Historias de Nuestros Clientes",
    step: "Paso",
    form: {
      name: "Sus nombres",
      email: "Correo electrónico",
      date: "Fecha preferida",
      type: "Estamos soñando con",
      types: ["Una propuesta de matrimonio", "Un elopement íntimo", "Una boda de lujo", "Algo a medida"],
      message: "Cuéntennos su historia y su visión",
      send: "Compartir su visión",
      thanks: "Gracias",
      thanksText: "Su mensaje está en camino. Nos pondremos en contacto muy pronto para empezar a diseñar su experiencia.",
    },
    footerText: "Propuestas, elopements y bodas de lujo en Marrakech y Marruecos.",
    footerRights: "Todos los derechos reservados.",
    readMore: "Leer artículo",
    readLess: "Cerrar",
    languageLabel: "Idioma",
    menu: "Menú",
  },
  pages: {
    home: {
      hero: {
        title: "Todo lo que necesitas para una celebración inolvidable en Marrakech",
        paras: [
          "Desde propuestas románticas y elopements íntimos hasta bodas de destino de lujo, nos encargamos de cada detalle para crear experiencias elegantes, emocionales y cuidadosamente diseñadas en Marrakech.",
          "Búsqueda de venues, estilismo, fotografía, decoración, logística, experiencia de los invitados y coordinación impecable — todo pensado alrededor de tu visión para hacer que cada momento sea verdaderamente inolvidable.",
        ],
      },
      stats: [
        { n: "200+", label: "Experiencias románticas creadas" },
        { n: "11", label: "Años de experiencia" },
        { n: "30+", label: "Países de destino" },
        { n: "100%", label: "Satisfacción de los clientes" },
      ],
      about: aboutEs,
      commitment: {
        title: "La Promesa Marrakech Romance",
        items: [
          { icon: "✦", title: "Experiencias a medida", text: "Cada propuesta, elopement y boda está cuidadosamente diseñada alrededor de su historia, visión y atmósfera deseada." },
          { icon: "◈", title: "Lugares excepcionales en Marrakech", text: "Desde atardeceres en el desierto de Agafay hasta riads de lujo, rooftops, villas y palacios, seleccionamos el escenario perfecto para cada celebración." },
          { icon: "◎", title: "Planificación y coordinación impecables", text: "Desde la logística y el estilismo hasta la experiencia de los invitados y la ejecución del evento, cada detalle se gestiona con cuidado y precisión." },
          { icon: "❋", title: "Emoción, elegancia y autenticidad", text: "Celebraciones refinadas inspiradas en la belleza marroquí, la intimidad, la hospitalidad y momentos verdaderamente inolvidables." },
        ],
      },
      featured: {
        title: "Celebraciones románticas en Marrakech y Marruecos",
        intro: "Desde el primer “sí” hasta el día de la boda, diseñamos momentos inolvidables para parejas que desean que su historia de amor se sienta personal, elegante y profundamente memorable.",
        items: [
          { title: "Propuestas de matrimonio de lujo", tag: "Un momento mágico diseñado alrededor de su historia de amor", text: "Desde escenarios románticos con velas en el desierto de Agafay hasta rooftops privados, riads, decoraciones junto a la piscina, experiencias en globo aerostático y conceptos sorpresa personalizados, creamos propuestas de matrimonio de lujo en Marrakech llenas de emoción, intimidad y elegancia atemporal." },
          { title: "Elopements íntimos", tag: "Una celebración significativa solo para ustedes dos — o sus seres más cercanos", text: "Para las parejas que sueñan con una escapada romántica, diseñamos elopements íntimos en Marrakech y Marruecos con lugares espectaculares, estilismo refinado, fotografía, cenas privadas y coordinación impecable de principio a fin." },
          { title: "Bodas de destino", tag: "Experiencias de boda de varios días en los escenarios más hermosos de Marruecos", text: "Desde riads de lujo y villas privadas hasta palacios, jardines, campamentos en el desierto y fines de semana completos de boda, organizamos bodas de destino en Marrakech que combinan elegancia, cultura, hospitalidad y una ejecución impecable." },
        ],
      },
      beyond: {
        title: "Más allá de la celebración",
        intro: "Propuestas de matrimonio de lujo, elopements íntimos, bodas de destino y cenas románticas — cada experiencia cuidadosamente diseñada para crear recuerdos inolvidables en Marrakech.",
        items: [],
      },
      how: {
        title: "Bodas, Elopements y Propuestas en Marrakech",
        ...steps([
          ["La Consulta", "Comenzamos entendiendo su visión, historia, expectativas y la atmósfera deseada para crear una experiencia personal y significativa."],
          ["La Planificación Creativa", "Nuestro equipo diseña y coordina cada aspecto de la experiencia — venues, estilismo, proveedores, logística, experiencia de los invitados y cronograma — con elegancia y atención al detalle."],
          ["La Reserva", "Las fechas y los venues quedan oficialmente reservados una vez recibido el depósito. Todos los detalles de planificación y el calendario de pagos se confirman de manera clara y profesional."],
          ["La Experiencia", "Ya sea una propuesta, un elopement íntimo o una boda de lujo, nos encargamos de toda la organización detrás de escena para que puedan disfrutar plenamente de cada momento inolvidable en Marrakech."],
        ]),
      },
      testimonials: {
        title: "Historias de amor bellamente hechas realidad",
        items: [
          { text: "Desde la primera conversación hasta la celebración final, el equipo hizo que todo se sintiera fácil e increíblemente especial. Su creatividad, organización y atención al detalle son verdaderamente excepcionales.", author: "Sarah & Karim" },
          { text: "Nuestros invitados siguen hablando de la experiencia meses después. Cada evento, cada cena y cada momento estuvieron hermosamente diseñados y perfectamente coordinados.", author: "Priya & Arjun" },
          { text: "Ya fuera la propuesta, la planificación del elopement o la celebración de la boda, lograron crear una atmósfera emocional, elegante y profundamente personal.", author: "Camille & Thomas" },
        ],
      },
      cta: {
        title: "¿Listos para comenzar?",
        subtitle: "Creemos juntos algo verdaderamente inolvidable",
        text: "Ya sea una propuesta de matrimonio, un elopement íntimo o una boda de lujo, compartan su visión con nosotros — daremos vida a cada detalle en Marrakech y Marruecos.",
      },
    },

    proposal: {
      hero: {
        title: "Todo lo que necesitas para una propuesta de matrimonio inolvidable en Marrakech",
        paras: [
          "Desde la planificación hasta el momento perfecto: nos encargamos de cada detalle para hacer que tu propuesta sea verdaderamente inolvidable. Fotografía personalizada, video y decoración en una de las ciudades más impresionantes del mundo.",
        ],
      },
      stats: [
        { n: "120+", label: "Propuestas de matrimonio organizadas" },
        { n: "11", label: "Años de experiencia" },
        { n: "30+", label: "Países de destino" },
        { n: "100%", label: "Satisfacción de los clientes" },
      ],
      about: aboutEs,
      commitment: {
        title: "La Promesa Marrakech Proposal",
        items: [
          { icon: "✦", title: "Diseño romántico personalizado", text: "Cada propuesta está creada alrededor de su historia de amor, personalidad, estilo y la emoción que desean vivir." },
          { icon: "◈", title: "Lugares icónicos en Marrakech", text: "Desde atardeceres en el desierto de Agafay hasta riads privados, rooftops, jardines y venues de lujo, seleccionamos el escenario perfecto para su momento especial." },
          { icon: "◎", title: "Planificación discreta", text: "Nos encargamos del montaje, el timing, la logística, los proveedores y todos los detalles sorpresa para que todo se sienta natural y sin esfuerzo." },
          { icon: "❋", title: "Emoción con elegancia", text: "Experiencias románticas, refinadas e inolvidables inspiradas en la belleza, calidez y alma de Marruecos." },
        ],
      },
      featured: {
        title: "Propuestas de matrimonio signature en Marrakech",
        items: [
          { title: "Propuesta en el Desierto", text: "Una experiencia romántica y lujosa en el desierto de Agafay cerca de Marrakech, rodeada de paisajes impresionantes, velas, decoración elegante y atardeceres inolvidables. Perfecta para parejas que buscan una propuesta íntima y mágica en el desierto de Marrakech." },
          { title: "Propuesta en Rooftop", text: "Celebra tu propuesta sobre los rooftops de Marrakech con vistas panorámicas, decoración refinada, velas, flores y una atmósfera romántica bajo las estrellas." },
          { title: "Propuesta junto a la Piscina", text: "Una sofisticada propuesta junto a la piscina en una villa de lujo o riad en Marrakech, combinando decoración romántica, iluminación suave y una atmósfera privada para un momento inolvidable." },
          { title: "Propuesta en Globo Aerostático", text: "Vive una experiencia única al amanecer sobre los impresionantes paisajes de Marrakech con una propuesta de lujo en globo aerostático, combinando aventura, romance y vistas panorámicas espectaculares." },
          { title: "Propuesta en la Playa", text: "Una propuesta soñada junto al mar con decoración elegante, velas, flores y vistas al atardecer diseñadas para crear una atmósfera íntima e inolvidable en Agadir o Essaouira." },
          { title: "Propuesta Personalizada", text: "Una experiencia de propuesta completamente personalizada diseñada alrededor de su visión, historia y estilo. Desde lugares únicos hasta decoración exclusiva y planificación sorpresa, creamos momentos únicos en cualquier lugar de Marrakech." },
        ],
      },
      beyond: {
        title: "Más allá de la propuesta",
        subtitle: "Experiencias románticas más allá del “Sí”",
        items: [
          { title: "Desert Proposal", text: "Una experiencia mágica al atardecer en el desierto de Agafay — velas, paisajes impresionantes y una atmósfera romántica diseñada para un “Sí” inolvidable.", bullets: ["Escenografía y decoración de lujo en el desierto", "Velas, flores e iluminación ambiental", "Coordinación y planificación sorpresa"] },
          { title: "Rooftop Proposal", text: "Una propuesta íntima sobre los rooftops de Marrakech con vistas panorámicas, decoración refinada y una atmósfera romántica bajo las estrellas.", bullets: ["Selección de rooftop privado", "Decoración floral y ambiente con velas", "Montaje completo y coordinación discreta"] },
          { title: "Poolside Proposal", text: "Una elegante propuesta junto a la piscina en una villa de lujo o riad que combina iluminación suave, decoración romántica y sofisticación atemporal.", bullets: ["Selección de villa/riad de lujo", "Decoración poolside y floral", "Planificación y coordinación en el lugar"] },
          { title: "Hot Air Balloon Proposal", text: "Una experiencia única al amanecer sobre los impresionantes paisajes de Marrakech y las montañas del Atlas.", bullets: ["Coordinación de la experiencia en globo", "Escenografía romántica y detalles de celebración", "Transporte y asistencia sorpresa"] },
          { title: "Beach Proposal", text: "Una propuesta romántica junto al mar con vistas al atardecer, decoración elegante, velas y una atmósfera íntima frente al océano.", bullets: ["Montaje en la playa y decoración romántica", "Ambiente sunset y decoración floral", "Planificación y coordinación completa"] },
          { title: "Custom Proposal", text: "Una experiencia totalmente personalizada diseñada alrededor de su historia, visión y escenario soñado en Marrakech.", bullets: ["Creación de concepto exclusivo", "Búsqueda de venue y dirección creativa", "Planificación completa y logística"] },
        ],
      },
      how: {
        title: "Experiencias inolvidables de propuestas de matrimonio en Marrakech",
        ...steps([
          ["La Consulta", "Conocemos su historia de amor y los objetivos de su propuesta para crear un plan personalizado con todos los detalles especiales que harán este momento único."],
          ["El Diseño", "Nuestro equipo comienza a planificar su propuesta. Les enviamos un itinerario detallado con toda la información necesaria, además de consejos útiles sobre cómo hacer la pregunta más importante."],
          ["La Reserva", "La fecha queda confirmada una vez recibido un depósito no reembolsable del 50%. No reservamos fechas sin depósito. El alcance, el cronograma y el calendario de pagos se confirman por escrito."],
          ["La Propuesta", "El día del evento, trabajamos junto al venue y todos los proveedores para crear una escenografía mágica que su pareja jamás olvidará. Ustedes llegan, hacen la propuesta… y disfrutan de una velada inolvidable celebrando juntos."],
        ]),
      },
      testimonials: {
        title: "Las palabras de nuestras parejas",
        items: [
          { text: "Marrakech Proposal fue perfecto con su comunicación, presentación y diseño para mi propuesta secreta a mi prometida. Era realmente un sueño para ella recibir su propuesta en Marrakech y ese sueño se hizo realidad. Quiero agradecer a Erica, Mohamed y al resto del equipo por la perfección.", author: "Nathaniel" },
          { text: "No puedo creer lo increíble que fue mi propuesta, todo gracias a Marrakech Proposal. Se encargaron de absolutamente todo y el resultado fue mucho más allá de lo que imaginaba. ¡Gracias!", author: "Alejandro" },
          { text: "Quería hacer mi propuesta en Marrakech y estaba completamente perdido hasta que encontré Marrakech Proposal. Este increíble equipo me ayudó de principio a fin y todo salió perfectamente. Los recomiendo a cualquiera que quiera hacer una propuesta en Marrakech.", author: "Julien" },
        ],
      },
      cta: {
        title: "¿Listos para planificar su propuesta?",
        subtitle: "Creemos juntos un “Sí” inolvidable",
        text: "Compartan su visión con nosotros — diseñaremos cada detalle romántico para crear una experiencia mágica e inolvidable en Marrakech.",
      },
    },

    elopement: {
      hero: {
        title: "Todo lo que necesitas para un elopement íntimo en Marrakech",
        paras: [
          "Desde la selección del venue hasta los últimos detalles románticos, creamos experiencias de elopement cuidadosamente diseñadas alrededor de su historia.",
          "Fotografía, estilismo, cenas privadas, alojamientos de lujo y coordinación impecable — todo pensado para hacer que su elopement en Marrakech sea íntimo, elegante e inolvidable.",
        ],
      },
      stats: [
        { n: "80+", label: "Elopements íntimos diseñados" },
        { n: "11", label: "Años de experiencia" },
        { n: "30+", label: "Países de destino" },
        { n: "100%", label: "Satisfacción de los clientes" },
      ],
      about: aboutEs,
      commitment: {
        title: "La Experiencia Marrakech Elopement",
        items: [
          { icon: "✦", title: "Intimidad diseñada con elegancia", text: "Elopements cuidadosamente creados para sentirse personales, emocionales, elegantes y profundamente significativos." },
          { icon: "◈", title: "Lugares románticos y exclusivos", text: "Riads privados, campamentos en el desierto, rooftops, jardines y paisajes impresionantes seleccionados para momentos inolvidables." },
          { icon: "◎", title: "Una escapada sin estrés", text: "Alojamiento, fotografía, estilismo, cenas, logística y cronograma — todo perfectamente organizado para ustedes." },
          { icon: "❋", title: "Una atmósfera auténtica y atemporal", text: "Una experiencia marroquí refinada que combina romance, intimidad y lujo sin esfuerzo." },
        ],
      },
      featured: {
        title: "Elopements en Marrakech",
        intro: "Descubre experiencias de elopement íntimas y cuidadosamente diseñadas en Marrakech, pensadas para parejas que buscan romance, elegancia y momentos inolvidables.",
        items: [
          { title: "Elopement de Destino", text: "Una escapada romántica y lujosa en Marrakech que combina venues impresionantes, estilismo refinado, experiencias privadas y celebraciones íntimas diseñadas completamente alrededor de su historia de amor." },
          { title: "Elopement de Varios Días", text: "Una experiencia inmersiva de varios días que incluye cenas románticas, escapadas al desierto, alojamientos de lujo, actividades exclusivas y momentos significativos compartidos en Marrakech." },
          { title: "Elopement de Aventura", text: "Un elopement lleno de experiencias y aventura con atardeceres en el desierto de Agafay, paseos en camello, globos aerostáticos, escapadas a las montañas del Atlas y paisajes impresionantes." },
          { title: "Elopement Personalizado", text: "Una experiencia de elopement totalmente personalizada diseñada alrededor de su visión, atmósfera, estilo y lugares soñados en Marrakech." },
        ],
      },
      beyond: {
        title: "Más allá del elopement",
        subtitle: "Experiencias elegantes más allá del día de la ceremonia",
        items: [
          { title: "Romantic Private Dinner", text: "Una íntima cena a la luz de las velas en un riad de lujo, rooftop, villa privada o escenario en el desierto diseñada para crear momentos significativos y recuerdos inolvidables.", bullets: ["Selección de venue privado", "Decoración romántica e iluminación ambiental", "Coordinación de la cena y diseño de la experiencia"] },
          { title: "Agafay Desert Experience", text: "Una mágica escapada al desierto con vistas al atardecer, paseos en camello, campamentos de lujo y una atmósfera inmersiva en Marrakech para parejas que buscan aventura y romance.", bullets: ["Curación de la experiencia en el desierto", "Transporte y logística", "Cena al atardecer y coordinación de actividades"] },
          { title: "Spa & Wellness Retreat", text: "Una experiencia de lujo diseñada para la relajación y la conexión a través de rituales de hammam, masajes, momentos de bienestar y experiencias privadas de spa.", bullets: ["Selección de spa y hammam de lujo", "Coordinación de experiencias wellness", "Experiencias de relajación para parejas"] },
          { title: "Guided Marrakech & Souks Tour", text: "Una experiencia cultural cuidadosamente diseñada a través de la Medina de Marrakech, los souks, lugares emblemáticos y rincones escondidos junto a un guía privado.", bullets: ["Experiencia guiada privada", "Descubrimiento cultural de Marrakech", "Itinerario flexible y coordinación"] },
        ],
      },
      how: {
        title: "Elopements íntimos en Marrakech",
        ...steps([
          ["La Llamada de Descubrimiento", "Conocemos su historia, visión de viaje, atmósfera deseada y el tipo de experiencia íntima que desean crear juntos en Marrakech."],
          ["El Diseño de la Experiencia", "Desde venues románticos y fotografía hasta cenas, estilismo, alojamiento y actividades, creamos cuidadosamente una experiencia de elopement personalizada alrededor de su visión."],
          ["La Reserva", "Las fechas y venues quedan confirmados una vez recibido el depósito. Luego finalizamos juntos el cronograma, la logística y todos los detalles de la experiencia."],
          ["La Experiencia Elopement", "El día del evento, coordinamos cada detalle detrás de escena mientras ustedes se concentran únicamente en vivir el momento, celebrar su amor y crear recuerdos inolvidables."],
        ]),
      },
      testimonials: {
        title: "Celebraciones íntimas, recuerdos eternos",
        items: [
          { text: "Nuestro elopement en Marrakech parecía sacado de una película. Cada detalle fue cuidadosamente diseñado — el venue, la atmósfera, la cena, la fotografía — todo fue simplemente perfecto.", author: "Emma & Lucas" },
          { text: "Queríamos algo íntimo, elegante y emocional, y el equipo superó todas nuestras expectativas. Marrakech se convirtió para siempre en parte de nuestra historia de amor.", author: "Sofia & Daniel" },
          { text: "Desde la primera llamada sentimos que realmente entendían nuestra visión. Transformaron nuestras ideas en una hermosa experiencia de elopement de varios días que jamás olvidaremos.", author: "Olivia & Matteo" },
        ],
      },
      cta: {
        title: "¿Listos para escapar juntos?",
        subtitle: "Creemos una celebración íntima y significativa",
        text: "Desde venues impresionantes hasta experiencias románticas, haremos realidad el elopement de sus sueños en Marrakech.",
      },
    },

    wedding: {
      hero: {
        title: "Todo lo que necesitas para una boda de lujo en Marrakech",
        paras: [
          "Desde celebraciones de varios días hasta impresionantes escenarios de boda, nos encargamos de cada aspecto de su boda de destino con creatividad, elegancia y precisión.",
          "Búsqueda de venues, experiencia de los invitados, decoración, entretenimiento, catering, logística y coordinación completa de la boda — todo diseñado para dar vida a su visión en los escenarios más mágicos de Marrakech y Marruecos.",
        ],
      },
      stats: [
        { n: "50+", label: "Bodas organizadas" },
        { n: "11", label: "Años de experiencia" },
        { n: "30+", label: "Países de destino" },
        { n: "100%", label: "Satisfacción de los clientes" },
      ],
      about: aboutEs,
      commitment: {
        title: "La Experiencia Marrakech Wedding",
        items: [
          { icon: "✦", title: "Diseño de bodas a medida", text: "Cada boda está cuidadosamente diseñada alrededor de su cultura, visión, experiencia de los invitados e historia personal." },
          { icon: "◈", title: "Venues excepcionales en Marrakech", text: "Palacios de lujo, villas privadas, riads, jardines y escenarios en el desierto cuidadosamente seleccionados para adaptarse al estilo de su celebración." },
          { icon: "◎", title: "Planificación y coordinación completa de bodas", text: "Desde la búsqueda del venue y la gestión de proveedores hasta la logística, producción y experiencia de los invitados — cada detalle se gestiona de forma impecable." },
          { icon: "❋", title: "Lujo con significado", text: "Celebraciones elegantes de varios días que combinan hospitalidad marroquí, estética refinada, emoción y experiencias inolvidables." },
        ],
      },
      featured: {
        title: "Bodas de destino signature en Marrakech",
        intro: "Descubra experiencias de boda exclusivas en Marrakech, diseñadas para parejas que buscan elegancia, cultura y celebraciones inolvidables.",
        items: [
          { title: "Boda de Destino de Lujo", text: "Bodas de varios días en Marrakech con venues excepcionales, decoración refinada, hospitalidad premium y experiencias impecables para los invitados." },
          { title: "Boda Kerala", text: "Una vibrante boda del sur de la India en Marrakech que combina rituales de Kerala, diseño floral, gastronomía auténtica y escenarios de celebración de lujo." },
          { title: "Boda India", text: "Coloridas bodas indias de varios días con Mehndi, Haldi, Sangeet, Baraat, ceremonia, recepción y coordinación de lujo completa." },
          { title: "Boda Judía", text: "Elegantes bodas judías en Marrakech con ceremonias bajo la jupá, estilismo refinado, opciones de catering kosher y una cuidada selección de venues." },
          { title: "Boda Afro-Luxury", text: "Una vibrante celebración de la cultura africana, música, moda, tradiciones y hospitalidad de lujo en Marrakech." },
          { title: "Experiencia de Boda Personalizada", text: "Una boda completamente personalizada en Marrakech diseñada alrededor de su cultura, visión, atmósfera y experiencia deseada para sus invitados." },
        ],
      },
      beyond: {
        title: "Más allá de la boda",
        subtitle: "Eventos elegantes más allá del día de la boda",
        items: [
          { title: "Welcome Dinner", text: "El primer encuentro marca el tono de la celebración — gastronomía refinada, cálida hospitalidad y una atmósfera cuidadosamente diseñada para recibir a sus invitados.", bullets: ["Selección de venue y catering", "Decoración de mesas e iluminación", "Coordinación y experiencia de invitados"] },
          { title: "Mehndi / Sangeet Night", text: "Una vibrante celebración llena de música, baile, colores, entretenimiento y una atmósfera inmersiva inspirada en las inolvidables tradiciones de las bodas indias.", bullets: ["Entretenimiento y producción", "Estilismo y diseño de iluminación", "Cronograma y coordinación"] },
          { title: "Pool Party o Brunch", text: "Una experiencia elegante y relajada después de la boda que reúne a los invitados alrededor del sol, la música, la gastronomía refinada y una hermosa atmósfera junto a la piscina.", bullets: ["Selección de venue poolside", "Coordinación de alimentos y bebidas", "Diseño de atmósfera y estilismo"] },
          { title: "Desert Experience for Guests", text: "Una experiencia inolvidable en Marrakech para sus invitados con atardeceres en el desierto de Agafay, campamentos de lujo, entretenimiento, cenas y una inmersiva atmósfera marroquí.", bullets: ["Logística y traslados al desierto", "Actividades y entretenimiento", "Cena y coordinación de invitados"] },
        ],
      },
      how: {
        title: "Bodas de lujo en Marrakech",
        ...steps([
          ["La Consulta", "Nos tomamos el tiempo para comprender su visión, cultura, experiencia de invitados, estilo y prioridades para comenzar a diseñar una celebración que refleje verdaderamente su historia."],
          ["La Planificación y el Diseño", "Nuestro equipo selecciona cuidadosamente los venues, proveedores, decoración, experiencias, logística y atmósfera de su boda. Recibirán un proceso de planificación estructurado, cronogramas detallados y acompañamiento personalizado en cada etapa."],
          ["La Reserva", "Las fechas y venues de su boda quedan oficialmente asegurados una vez recibido el depósito acordado. Todos los detalles de planificación, calendario de pagos y alcance del evento se confirman claramente por escrito."],
          ["La Celebración", "Desde el montaje y la coordinación de proveedores hasta la gestión de invitados y la supervisión en el lugar, nuestro equipo orquesta cada detalle para que puedan disfrutar plenamente de una experiencia de boda inolvidable en Marrakech."],
        ]),
      },
      testimonials: {
        title: "Celebraciones diseñadas más allá de las expectativas",
        items: [
          { text: "Nuestra boda en Marrakech fue todo lo que soñamos y mucho más. Cada evento se sintió elegante, emocional y perfectamente organizado. El equipo creó una experiencia inolvidable no solo para nosotros, sino también para cada uno de nuestros invitados.", author: "Priya & Arjun" },
          { text: "Desde la selección del venue hasta la última noche, todo fue gestionado con increíble profesionalismo y atención al detalle. Nos sentimos acompañados durante todo el proceso.", author: "Chloe & Matthew" },
          { text: "Planificar una boda de destino desde el extranjero parecía abrumador al principio, pero el equipo hizo que todo el proceso fuera fluido, creativo y agradable. Marrakech se convirtió en el escenario perfecto para la semana más hermosa de nuestras vidas.", author: "Camila & David" },
          { text: "Nuestra celebración de boda de varios días fue mágica de principio a fin. La atmósfera, la decoración, la logística, la experiencia de los invitados y la coordinación superaron todas nuestras expectativas.", author: "Tara & Michael" },
        ],
      },
      cta: {
        title: "¿Listos para celebrar su historia?",
        subtitle: "Creemos juntos una boda para recordar por siempre",
        text: "Compartan su visión con nosotros — diseñaremos y coordinaremos cada detalle de su celebración de boda de lujo en Marrakech.",
      },
    },
  },
  blog: {
    title: "El Diario",
    subtitle: "Inspiración, guías e historias desde Marrakech",
    posts: [
      {
        title: "Dónde pedir matrimonio en Marrakech: cinco escenarios que amamos",
        category: "Propuestas",
        excerpt: "Desde dunas de Agafay iluminadas con velas hasta rooftops privados sobre la medina, descubre los lugares que convierten una pregunta en un recuerdo.",
        body: [
          "Marrakech ofrece una variedad poco común de escenarios a menos de una hora entre sí. El desierto de Agafay es perfecto durante la hora dorada, cuando las dunas de piedra brillan y las montañas del Atlas aparecen en el horizonte. Un rooftop privado en la medina es ideal para una velada íntima bajo las estrellas.",
          "El patio de un riad con piscina y velas tiene un encanto atemporal, mientras que un vuelo en globo al amanecer es perfecto para parejas aventureras. Elijan lo que elijan, la clave es diseñar el momento alrededor de su historia — y dejar que un equipo local gestione el timing, los proveedores y la sorpresa.",
        ],
      },
      {
        title: "Cómo planificar un elopement en Marruecos",
        category: "Elopements",
        excerpt: "Temporadas, lugares y los pequeños detalles que hacen que una celebración íntima se sienta sin esfuerzo.",
        body: [
          "Las mejores temporadas para un elopement en Marrakech son la primavera y el otoño, cuando los días son cálidos y las noches suaves. Comiencen eligiendo la atmósfera — un riad privado, un campamento en el desierto o una combinación de ambos durante varios días.",
          "Una vez definida la visión, organizamos el alojamiento, la fotografía, el estilismo, las cenas privadas y la logística, para que su única tarea sea disfrutar juntos del momento.",
        ],
      },
      {
        title: "Planificar una boda de destino en Marrakech: el calendario",
        category: "Bodas",
        excerpt: "Una guía tranquila, paso a paso, de qué reservar y cuándo, desde la primera consulta hasta el brunch de despedida.",
        body: [
          "Entre doce y dieciocho meses antes de la fecha, comenzamos con la consulta, la búsqueda de venues y la reserva de sus fechas. En los meses siguientes se diseñan en detalle la decoración, el entretenimiento, el catering y la experiencia de los invitados.",
          "En las últimas semanas finalizamos cronogramas, traslados y logística en el lugar, para que su celebración de varios días fluya con belleza desde la cena de bienvenida hasta el brunch de despedida.",
        ],
      },
    ],
  },
};

export default es;
