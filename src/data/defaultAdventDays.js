export const defaultAdventDays = [
  {
    day_number: 1,
    title: "Bienvenida a Diciembre",
    subtitle: "El inicio de 24 pequeños detalles",
    type: "letter",
    content: "Diciembre siempre tiene un brillo especial, pero este año quise que cada día tuviera una pequeña sorpresa pensada con cariño y dedicación para ti. No hay prisas ni compromisos, solo un rincón donde encontrar una sonrisa diaria.",
    image_url: null,
    extra_data: { tag: "Inicio", mood: "Cálido" },
    question_prompt: "¿Cuál es tu recuerdo o tradición navideña favorita de cuando eras niña?"
  },
  {
    day_number: 2,
    title: "Una canción especial",
    subtitle: "Para acompañar tu tarde",
    type: "music",
    content: "Hay canciones que se sienten como un café tibio en una tarde fría. Esta melodía me transmite la tranquilidad y dulzura que transmites al hablar.",
    image_url: null,
    extra_data: { 
      song_title: "Somewhere Only We Know (Acoustic)", 
      spotify_url: "https://open.spotify.com/search/Somewhere%20Only%20We%20Know" 
    },
    question_prompt: "Si tuvieras que elegir una sola canción para escuchar en bucle todo el mes, ¿cuál sería?"
  },
  {
    day_number: 3,
    title: "Una frase bonita",
    subtitle: "Palabras para guardar en el pecho",
    type: "quote",
    content: "«Hay personas que son como la brisa del atardecer: no necesitan pedir permiso para dejar una sensación de paz que dura mucho después de haberse ido.»",
    image_url: null,
    extra_data: { author: "Pensamiento para ti" },
    question_prompt: "¿Cuál es una frase, consejo o lema que siempre intentas recordar cuando las cosas se complican?"
  },
  {
    day_number: 4,
    title: "Tres cosas que admiro de ti",
    subtitle: "Detalles que te hacen única",
    type: "list",
    content: "1. Tu serenidad para escuchar con empatía genuina.\n2. La luz sincera que tienen tus ojos cuando te ríes de verdad.\n3. Tu fortaleza interior, incluso en los momentos donde sientes que todo es difícil.",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Qué virtud o cualidad tuya es la que más te gusta y valoras de ti misma?"
  },
  {
    day_number: 5,
    title: "Un toque de humor",
    subtitle: "Prohibido terminar el día sin reír",
    type: "meme",
    content: "Recordatorio amistoso: Si en diciembre te sientes con sueño a las 3 de la tarde, no te preocupes... los osos lo llaman hibernación y todos los respetan por eso 🐻💤.",
    image_url: null,
    extra_data: { meme_text: "Modo osito en diciembre activado" },
    question_prompt: "¿Qué cosa graciosa o disparate te ha pasado esta semana que te haya sacado una carcajada?"
  },
  {
    day_number: 6,
    title: "Una pequeña nota",
    subtitle: "Entre el tiempo y la calma",
    type: "letter",
    content: "A veces la vida va demasiado rápido entre responsabilidades y rutinas. Ojalá hoy encuentres diez minutos para ti: respirar hondo, tomar algo rico y sentirte orgullosa de todo lo que avanzas cada día.",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Cuál es tu manera preferida de desconectar cuando necesitas un respiro de todo?"
  },
  {
    day_number: 7,
    title: "Atardecer en Poneloya",
    subtitle: "Donde el mar guarda calma",
    type: "photo",
    content: "Aquel horizonte donde el cielo y el mar se fundían en tonos dorados. Un recordatorio visual de que los lugares más bonitos son aquellos donde el tiempo se detiene un ratito.",
    image_url: "/images/IMG_20260924_170008.jpg",
    extra_data: { caption: "El cielo y la brisa marina al caer el sol" },
    question_prompt: "¿Prefieres los amaneceres frescos de montaña o los atardeceres dorados frente al mar?"
  },
  {
    day_number: 8,
    title: "Una sorpresa visual",
    subtitle: "Un destello brillante para hoy",
    type: "visual",
    content: "Cierra los ojos un segundo, piensa en un deseo silencioso... y que la noche te traiga calma y la certeza de que cosas muy lindas te esperan.",
    image_url: null,
    extra_data: { sparkles: true },
    question_prompt: "Si pudieras teletransportarte ahora mismo a cualquier lugar del mundo por una noche, ¿a dónde irías?"
  },
  {
    day_number: 9,
    title: "Pregunta para conocernos mejor",
    subtitle: "Curiosidades que no salen en una charla común",
    type: "question",
    content: "Dicen que los pequeños detalles revelan mundos enteros.",
    image_url: null,
    extra_data: {},
    question_prompt: "De pequeña, ¿cuál era tu mayor sueño o qué profesión inocente decías que tendrías de grande?"
  },
  {
    day_number: 10,
    title: "Un cumplido sincero",
    subtitle: "Sin adornos, de corazón",
    type: "quote",
    content: "Tienes una calidez poco común. En un mundo donde muchos van con armaduras y prisas, tu trato suave y tu presencia hacen que todo a tu alrededor se sienta en calma.",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Recibes cumplidos a menudo o eres de las que se apena y cambia de tema con una sonrisa tímida?"
  },
  {
    day_number: 11,
    title: "Un poema corto",
    subtitle: "Versos de medianoche",
    type: "quote",
    content: "«Hay silencios que abrigan más que mil palabras,\ny miradas que en medio del tumulto,\nse sienten como llegar a casa.»",
    image_url: null,
    extra_data: { note: "Para tu noche" },
    question_prompt: "¿Te gusta la poesía o eres más de historias, novelas o podcasts reflexivos?"
  },
  {
    day_number: 12,
    title: "Mini Playlist de Diciembre",
    subtitle: "3 canciones para tu fin de semana",
    type: "music",
    content: "1. *Yellow* - Versión acústica cálida.\n2. *Until I Found You* - Suavidad vintage.\n3. *Have Yourself a Merry Little Christmas* - Jazz clásico relajante.",
    image_url: null,
    extra_data: { list: ["Yellow - Acoustic", "Until I Found You", "Classic Christmas Jazz"] },
    question_prompt: "¿Tienes algún género o grupo que sea tu 'gusto culposo' o que escuches solo cuando estás a solas?"
  },
  {
    day_number: 13,
    title: "El cielo sobre el agua",
    subtitle: "La inmensidad de un recuerdo",
    type: "photo",
    content: "Los tonos lilas y anaranjados reflejándose en las olas. Hay momentos que quedan grabados como una postal eterna en la memoria.",
    image_url: "/images/IMG_20260924_174530.jpg",
    extra_data: { caption: "Atardecer reflejado sobre la orilla" },
    question_prompt: "¿Cuál es el paisaje más bonito que tus propios ojos han tenido la dicha de ver?"
  },
  {
    day_number: 14,
    title: "Algo bonito que he descubierto de ti",
    subtitle: "Un detalle especial",
    type: "letter",
    content: "He notado que tienes una paciencia infinita y una manera muy dulce y respetuosa de expresarte, incluso cuando los días son pesados. Esa elegancia en el trato humano es un tesoro.",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Cuál consideras que es el rasgo que la gente más nota en ti apenas te conocen?"
  },
  {
    day_number: 15,
    title: "Un recuerdo especial",
    subtitle: "Aquel tiempo extra en OM",
    type: "letter",
    content: "A veces pienso en aquel tiempo extra aprendiendo para OM. Los nervios comiéndome por dentro, buscando la excusa perfecta solo para acercarme y escuchar tu voz por primera vez. Quién diría que de ese instante nacería tanta complicidad y tanto cariño.",
    image_url: null,
    extra_data: { memory: "OM Learning Days" },
    question_prompt: "¿Te diste cuenta desde el primer instante en que me acerqué de lo nervioso que estaba?"
  },
  {
    day_number: 16,
    title: "Pequeña ilustración de invierno",
    subtitle: "Un detalle cálido",
    type: "visual",
    content: "Imagina una taza de chocolate caliente con malvaviscos, una bufanda suave y una noche estrellada con villancicos sonando bajito.",
    image_url: null,
    extra_data: { icon: "hot-chocolate" },
    question_prompt: "¿Tu bebida caliente favorita para una tarde fría: café, chocolate, té o capuchino?"
  },
  {
    day_number: 17,
    title: "Frase motivadora",
    subtitle: "Para recargar energías",
    type: "quote",
    content: "«No tienes que tener todo resuelto hoy. Confía en el ritmo de tu vida y en la persona maravillosa en la que te estás convirtiendo paso a paso.»",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Qué meta o deseo personal tienes en mente para el próximo año que te ilusione mucho?"
  },
  {
    day_number: 18,
    title: "Un mensaje para alegrarte el día",
    subtitle: "Sonrisa garantizada",
    type: "letter",
    content: "Solo pasaba por tu calendario para recordarte que eres increíble, que vales muchísimo y que tu sonrisa tiene el poder de iluminar el día más gris. Que tengas una jornada ligera y hermosa.",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Qué detalle pequeño (un mensaje, un dulce, un gesto) es capaz de cambiarte un mal día al instante?"
  },
  {
    day_number: 19,
    title: "5 cosas que recordar de ti misma",
    subtitle: "Notas para tu corazón",
    type: "list",
    content: "1. Tu corazón es noble y sincero.\n2. Tienes una intuición brillante.\n3. Tu calidez deja huella donde vas.\n4. Mereces paz, tranquilidad y alegría todos los días.\n5. Eres más fuerte de lo que crees.",
    image_url: null,
    extra_data: {},
    question_prompt: "De esas 5 cosas, ¿cuál es la que a veces se te olvida y necesitas recordarte más seguido?"
  },
  {
    day_number: 20,
    title: "Pequeñas aventuras por disfrutar",
    subtitle: "Planes bonitos para la vida",
    type: "list",
    content: "• Una tarde de fotos improvisadas bajo el sol.\n• Ver una película vieja con mantas y palomitas.\n• Caminar descalza por la arena dejando que el agua te moje los pies.\n• Comer tu postre favorito sin culpas ni horarios.",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Cuál de esos planes harías sin pensarlo dos veces este fin de semana?"
  },
  {
    day_number: 21,
    title: "El susurro del mar",
    subtitle: "Un secreto grabado en el alma",
    type: "photo",
    content: "El agua acariciando la arena en Poneloya. Hay instantes que no necesitan palabras, solo el sonido de las olas y la certeza de haber vivido algo auténtico y puro.",
    image_url: "/images/IMG_20260924_174619.jpg",
    extra_data: { caption: "El mar y la tranquilidad de Poneloya" },
    question_prompt: "¿Qué sensación te transmite escuchar el sonido del mar de noche?"
  },
  {
    day_number: 22,
    title: "Carta de agradecimiento",
    subtitle: "Gracias por existir",
    type: "letter",
    content: "Gracias por tu tiempo, por tus palabras y por cada risa compartida. Llegar a conocerte ha sido de las experiencias más bonitas y significativas. Gracias por ser tal y como eres, con esa luz tan tuya.",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Qué es lo que más agradeces tú de todo lo que has vivido este año?"
  },
  {
    day_number: 23,
    title: "Un deseo para esta Navidad",
    subtitle: "Desde el fondo del corazón",
    type: "quote",
    content: "Deseo que en tu hogar nunca falte la paz, que tus ojos sigan brillando con ilusión, y que encuentres siempre serenidad en cada paso que des. Te mereces toda la felicidad del mundo.",
    image_url: null,
    extra_data: {},
    question_prompt: "¿Cuál es tu mayor anhelo o deseo silencioso al brindar a medianoche en Navidad?"
  },
  {
    day_number: 24,
    title: "Nochebuena: 24 pequeños detalles",
    subtitle: "Un pequeño regalo para acompañar tus días",
    type: "letter",
    content: "Llegamos al día 24. Espero que cada una de estas ventanitas haya sido un pequeño refugio de cariño y alegría en tus días de diciembre. Gracias por permitirme compartir este detalle contigo. ¡Feliz Nochebuena y muy Feliz Navidad, Ninoska! 🎄✨❤️",
    image_url: "/images/IMG_20261017_190357_286.jpg",
    extra_data: { final: true, seal: "N" },
    question_prompt: "¿Qué tal fue tu experiencia descubriendo cada ventanita durante estos 24 días?"
  }
];
