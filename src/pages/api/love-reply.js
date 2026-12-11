import crypto from 'node:crypto';

const FALLBACK_REPLIES = [
  'Cada palabra tuya hace que este diciembre brille todavía más. Gracias por compartir tu corazón conmigo.',
  'Leer tu respuesta me sacó una sonrisa enorme. Qué suerte la mía de vivir esta Navidad contigo.',
  'Me encanta cómo piensas y cómo sientes. Guardo este pedacito de ti como el mejor regalo del día.',
  'No importa qué día de diciembre sea, mi parte favorita siempre será escucharte y quererte cada día más.',
  'Qué bonito conocer esta parte de ti; tus palabras tienen una calidez que se queda conmigo todo el día.',
  'Me hace muy feliz leerte tan genuina. Prometo atesorar cada detalle que compartes aquí.',
  'Tu manera de responder dice muchísimo de lo especial que eres. Gracias por abrirme un poquito tu mundo.',
  'Contigo hasta las respuestas más sencillas se sienten como un abrazo suave al corazón. ✨'
];

const FALLBACK_HINTS = [
  'Si me preguntas a mí, yo me imagino mil navidades más contigo, despertando sin prisa y construyendo nuestra propia historia paso a paso. ¿Tú qué sueñas para nosotros? ✨',
  'Yo solo sé que en mi futuro siempre estás tú: viajando juntos, riéndonos de todo y celebrando cada diciembre de la mano. Cuéntame qué parte de ese futuro te emociona más. ❤️',
  'Para mí el mejor plan siempre será elegirte todos los días, armar nuestro hogar lleno de paz y cumplir cada meta juntos. Ahora dime tú qué ves cuando piensas en nosotros.',
  'A veces no hacen falta grandes palabras: yo te ofrezco mis días, mis abrazos y toda una vida para descubrirlo contigo. Escribe lo primero que sienta tu corazón.',
  'Me encantaría escaparnos un fin de semana frente al mar, sin relojes y escuchando música juntos al atardecer. ¿Qué plan tranquilo te gustaría vivir conmigo?',
  'Imagino una tarde de lluvia con café caliente, tus risas llenando el lugar y mil historias por inventar juntos. Cuéntame qué es lo primero que se te viene a la mente.',
  'Mi deseo más grande es caminar contigo hacia el próximo año con calma, complicidad y apoyo mutuo en cada sueño. ¿Cuál te gustaría que fuera nuestro primer gran recuerdo?',
  'Si cerrara los ojos pensando en lo que viene, solo veo tu sonrisa iluminando mis días ordinarios. Escríbeme sin pensar demasiado lo que te nace hoy.'
];

const FALLBACK_UNIVERSE = [
  'Y decías: «awww como que andamos muy cursiiii» 😅 — pues sí, contigo me sale natural.',
  'No puedo fabricar galaxias reales… pero cada luz aquí guarda mis ganas de verte sonreír. ✨',
  'Entre tanto ruido del mundo, tú sigues siendo ese lugar tranquilo donde todo cobra sentido.',
  'Cuando digo que haría lo imposible por ti, no es exageración… es promesa sincera. 🌌',
  'Aquí tienes tu universo, Ninoska — literalmente en tus manos, hecho a tu medida. 🥹',
  'Si cada estrella fuera un motivo para quererte, todavía me quedarían millones por crear.',
  'Aunque me digas cursi mil veces, prefiero eso a quedarme con las ganas de hacerte feliz.',
  'Esta estrella brilla solo para recordarte que contigo hasta lo pequeño se vuelve infinito. ✨'
];

const REPLY_ANGLES = [
  'Enfócate en una emoción concreta o detalle específico de lo que ella escribió, con ternura natural.',
  'Responde con complicidad y calidez cercana, destacando lo especial que es conocer cómo piensa.',
  'Conecta su respuesta con el ambiente tranquilo y bonito de este mes de diciembre juntos.',
  'Hazla sentir profundamente escuchada y valorada, con un cierre sutil lleno de cariño.',
  'Responde como si acabaras de leer su mensaje en persona y te naciera una sonrisa espontánea.',
  'Combina dulzura y autenticidad sin sonar repetitivo ni usar fórmulas trilladas.'
];

const HINT_ANGLES = [
  'Inspírala imaginando una escapada juntos frente al mar viendo un atardecer tranquilo.',
  'Inspírala hablando de tardes cotidianas llenas de paz: café, música, risas y conversación sin prisa.',
  'Inspírala proyectando próximas Navidades juntos, armando tradiciones nuevas a su manera.',
  'Inspírala recordándole que quieres acompañarla en sus metas y sueños del año que viene.',
  'Inspírala con la idea de un viaje improvisado, carreteras, canciones y recuerdos nuevos.',
  'Inspírala proponiendo un refugio tranquilo donde puedan ser tal como son, sin miedos ni prisas.'
];

const UNIVERSE_ANGLES = [
  'Haz un guiño divertido y tierno a cuando ella dijo «awww como que andamos muy cursiiii».',
  'Habla de regalarle este universo simbólico en sus manos porque literalmente harías lo imposible por verla sonreír.',
  'Conecta el brillo de la estrella con la paz y calma que transmite su presencia en medio del ruido.',
  'Exprésale una promesa sincera de cuidado, paciencia y cariño genuino sin presiones.',
  'Imagina compartir juntos una noche tranquila mirando el cielo entre risas y pláticas sin sentido.',
  'Destaca cómo cada pequeño detalle con ella se siente especial e infinito.'
];

function normalizeWords(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function isTooSimilar(candidate, avoidList = []) {
  const candNorm = String(candidate || '').trim().toLowerCase();
  if (!candNorm) return true;
  const candWords = normalizeWords(candidate);
  const candPrefix = candWords.slice(0, 3).join(' ');
  const candSet = new Set(candWords);

  for (const prev of avoidList) {
    const prevNorm = String(prev || '').trim().toLowerCase();
    if (!prevNorm) continue;
    if (candNorm === prevNorm) return true;

    const prevWords = normalizeWords(prev);
    if (candPrefix && candPrefix === prevWords.slice(0, 3).join(' ')) return true;

    const prevSet = new Set(prevWords);
    let overlap = 0;
    for (const w of candSet) {
      if (prevSet.has(w)) overlap += 1;
    }
    const unionSize = new Set([...candSet, ...prevSet]).size;
    if (unionSize > 0 && overlap / unionSize >= 0.48) return true;
  }
  return false;
}

function pickUnused(list, avoidList = []) {
  const candidates = list.filter((item) => !isTooSimilar(item, avoidList));
  const pool = candidates.length > 0 ? candidates : list;
  return pool[crypto.randomInt(0, pool.length)];
}

function cleanReplyText(text) {
  if (!text) return '';
  return text
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .trim()
    .replace(/^["«“]|["»”]$/g, '')
    .trim();
}

export async function POST({ request }) {
  let dayNum = 1;
  let mode = 'reply';
  let previousReplies = [];

  try {
    const body = await request.json();
    dayNum = Number(body.day_number) || 1;
    mode = body.mode === 'hint' ? 'hint' : (body.mode === 'universe' ? 'universe' : 'reply');
    const userResponse = typeof body.user_response === 'string' ? body.user_response.trim() : '';
    const question = typeof body.question === 'string' ? body.question.trim() : '';
    const dayTitle = typeof body.day_title === 'string' ? body.day_title.trim() : '';
    const dayContent = typeof body.day_content === 'string' ? body.day_content.trim().slice(0, 320) : '';
    const starLabel = typeof body.star_label === 'string' ? body.star_label.trim() : '';
    previousReplies = Array.isArray(body.previous_replies)
      ? body.previous_replies.filter((r) => typeof r === 'string' && r.trim()).slice(-12)
      : [];

    if (mode === 'reply' && !userResponse) {
      return new Response(JSON.stringify({ error: 'Respuesta vacía' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const fallbackList = mode === 'hint'
      ? FALLBACK_HINTS
      : (mode === 'universe' ? FALLBACK_UNIVERSE : FALLBACK_REPLIES);
    const apiKey = import.meta.env.NVIDIA_API_KEY || process.env.NVIDIA_API_KEY;
    const model = import.meta.env.NVIDIA_MODEL || process.env.NVIDIA_MODEL || 'nvidia/nemotron-3.5-bolt-e4b';

    if (!apiKey) {
      return new Response(JSON.stringify({
        reply: pickUnused(fallbackList, previousReplies),
        source: 'fallback'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const anglePool = mode === 'hint'
      ? HINT_ANGLES
      : (mode === 'universe' ? UNIVERSE_ANGLES : REPLY_ANGLES);
    const chosenAngle = anglePool[crypto.randomInt(0, anglePool.length)];
    const avoidBlock = previousReplies.length > 0
      ? `\n\nIMPORTANTE: Ya enviaste estos mensajes antes; NO repitas sus frases, palabras clave ni inicios similares:\n${previousReplies.map((r) => `- "${r}"`).join('\n')}`
      : '';

    const systemPrompt = mode === 'universe'
      ? [
          'Eres Ani, la voz cálida, romántica y un poquito pícara que habla en nombre de quien creó este universo en el calendario de adviento para Ninoska.',
          'Contexto real: ayer él le dijo «soy capaz de crear hasta un universo y regalártelo en tus manos» y ella respondió entre risas «awww como que andamos muy cursiiii».',
          chosenAngle,
          'Escribe UNA sola frase o 2 oraciones cortas (máximo 26 palabras), dulce, original y nada repetitiva, en español natural.',
          'Varía siempre el inicio de la frase. Sin listas, sin hashtags y máximo 1 o 2 emojis.'
        ].join(' ')
      : mode === 'hint'
      ? [
          'Eres la voz cálida, romántica y cercana de quien preparó este calendario de adviento para Ninoska.',
          'Ella no sabe qué responder a la pregunta del día, así que respóndele tú con cariño genuino, ofreciéndole un futuro bonito juntos lleno de planes, apoyo y complicidad para inspirarla a responder.',
          chosenAngle,
          'Habla en primera persona ("yo", "tú y yo", "nosotros"), en español natural y dulce, en 2 o 3 oraciones cortas y originales.',
          'Varía siempre tu forma de empezar (no empieces siempre igual). No uses listas, hashtags ni más de 2 emojis.'
        ].join(' ')
      : [
          'Eres la voz cálida, romántica y cercana de quien preparó este calendario de adviento para Ninoska.',
          'Responde en español natural, dulce y genuino, en 2 o 3 oraciones cortas y originales.',
          chosenAngle,
          'Reacciona específicamente a las palabras exactas que Ninoska escribió, haciéndola sentir amada, escuchada y especial.',
          'Varía siempre tu saludo y comienzo (evita frases genéricas repetidas como "Mi dulce Ninoska, entiendo que..."). No uses listas, hashtags ni más de 2 emojis.'
        ].join(' ');

    const contextLines = [
      `Día ${dayNum} del calendario${dayTitle ? `: "${dayTitle}"` : ''}.`,
      dayContent ? `Contexto del día: "${dayContent}"` : '',
      question ? `Pregunta del día: "${question}"` : ''
    ].filter(Boolean).join('\n');

    const userPrompt = mode === 'universe'
      ? `Ninoska acaba de tocar ${starLabel || 'una estrella'} de su universo interactivo. Genera una frase breve, única y distinta a todas las anteriores:${avoidBlock}`
      : mode === 'hint'
      ? `${contextLines}\n\nNinoska aún no sabe qué responder. Escríbele una respuesta breve, única y distinta a las anteriores para inspirarla:${avoidBlock}`
      : `${contextLines}\nRespuesta de Ninoska: "${userResponse}"\n\nEscribe una respuesta breve, única y personal reaccionando directamente a lo que dijo:${avoidBlock}`;

    const nvidiaRes = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.95,
        max_tokens: 450
      }),
      signal: AbortSignal.timeout(12000)
    });

    if (!nvidiaRes.ok) {
      console.error('NVIDIA API error:', nvidiaRes.status);
      return new Response(JSON.stringify({
        reply: pickUnused(fallbackList, previousReplies),
        source: 'fallback'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const data = await nvidiaRes.json();
    const rawReply = cleanReplyText(data?.choices?.[0]?.message?.content);
    const isUnique = rawReply && !isTooSimilar(rawReply, previousReplies);
    const finalReply = isUnique ? rawReply : pickUnused(fallbackList, previousReplies);

    return new Response(JSON.stringify({
      reply: finalReply,
      source: isUnique ? 'nvidia' : 'fallback'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error generating love reply:', error);
    const fallbackList = mode === 'hint'
      ? FALLBACK_HINTS
      : (mode === 'universe' ? FALLBACK_UNIVERSE : FALLBACK_REPLIES);
    return new Response(JSON.stringify({
      reply: pickUnused(fallbackList, previousReplies),
      source: 'fallback'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
