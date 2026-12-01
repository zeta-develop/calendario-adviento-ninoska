const FALLBACK_REPLIES = [
  'Cada palabra tuya hace que este diciembre brille todavía más. Gracias por compartir tu corazón conmigo.',
  'Leer tu respuesta me sacó una sonrisa enorme. Qué suerte la mía de vivir esta Navidad contigo.',
  'Me encanta cómo piensas y cómo sientes. Guardo este pedacito de ti como el mejor regalo del día.',
  'No importa qué día de diciembre sea, mi parte favorita siempre será escucharte y quererte cada día más.'
];

const FALLBACK_HINTS = [
  'Si me preguntas a mí, yo me imagino mil navidades más contigo, despertando sin prisa y construyendo nuestra propia historia paso a paso. ¿Tú qué sueñas para nosotros? ✨',
  'Yo solo sé que en mi futuro siempre estás tú: viajando juntos, riéndonos de todo y celebrando cada diciembre de la mano. Cuéntame qué parte de ese futuro te emociona más. ❤️',
  'Para mí el mejor plan siempre será elegirte todos los días, armar nuestro hogar lleno de paz y cumplir cada meta juntos. Ahora dime tú qué ves cuando piensas en nosotros.',
  'A veces no hacen falta grandes palabras: yo te ofrezco mis días, mis abrazos y toda una vida para descubrirlo contigo. Escribe lo primero que sienta tu corazón.'
];

function getFallbackMessage(list, dayNum) {
  const index = Math.abs(Number(dayNum) || 0) % list.length;
  return list[index];
}

export async function POST({ request }) {
  let dayNum = 1;
  let mode = 'reply';
  try {
    const body = await request.json();
    dayNum = Number(body.day_number) || 1;
    mode = body.mode === 'hint' ? 'hint' : 'reply';
    const userResponse = typeof body.user_response === 'string' ? body.user_response.trim() : '';
    const question = typeof body.question === 'string' ? body.question.trim() : '';

    if (mode === 'reply' && !userResponse) {
      return new Response(JSON.stringify({ error: 'Respuesta vacía' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const fallbackList = mode === 'hint' ? FALLBACK_HINTS : FALLBACK_REPLIES;
    const apiKey = import.meta.env.NVIDIA_API_KEY || process.env.NVIDIA_API_KEY;
    const model = import.meta.env.NVIDIA_MODEL || process.env.NVIDIA_MODEL || 'nvidia/nemotron-3.5-bolt-e4b';

    if (!apiKey) {
      return new Response(JSON.stringify({
        reply: getFallbackMessage(fallbackList, dayNum),
        source: 'fallback'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const systemPrompt = mode === 'hint'
      ? [
          'Eres la voz cálida, romántica y cercana de quien preparó este calendario de adviento para Ninoska.',
          'Ella no sabe qué responder a la pregunta del día, así que respóndele tú como si fueras su pareja, ofreciéndole un futuro juntos lleno de amor, planes y complicidad para inspirarla a responder.',
          'Habla en primera persona ("yo", "tú y yo", "nuestro futuro"), en español natural, dulce y genuino, en 2 o 3 oraciones cortas.',
          'No uses listas, hashtags ni emojis excesivos (máximo 1 o 2 emojis sutiles).'
        ].join(' ')
      : [
          'Eres la voz cálida, romántica y cercana de quien preparó este calendario de adviento para Ninoska.',
          'Responde en español natural, dulce y genuino, en 2 o 3 oraciones cortas.',
          'Reacciona específicamente a lo que Ninoska escribió, haciéndola sentir amada, escuchada y especial.',
          'No uses listas, hashtags ni emojis excesivos (máximo 1 o 2 emojis sutiles).'
        ].join(' ');

    const userPrompt = mode === 'hint'
      ? `Día ${dayNum} del calendario.\nPregunta del día: "${question || '¿Qué sueñas para nosotros?'}"\n\nNinoska no sabe qué responder todavía. Escríbele una respuesta breve como si fueras yo ofreciéndole un futuro juntos para ayudarla a responder:`
      : (question
          ? `Día ${dayNum} del calendario.\nPregunta del día: "${question}"\nRespuesta de Ninoska: "${userResponse}"\n\nEscribe una respuesta amorosa para ella:`
          : `Día ${dayNum} del calendario.\nRespuesta de Ninoska: "${userResponse}"\n\nEscribe una respuesta amorosa para ella:`);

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
        temperature: 0.8,
        max_tokens: 500
      }),
      signal: AbortSignal.timeout(12000)
    });

    if (!nvidiaRes.ok) {
      console.error('NVIDIA API error:', nvidiaRes.status);
      return new Response(JSON.stringify({
        reply: getFallbackMessage(fallbackList, dayNum),
        source: 'fallback'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const data = await nvidiaRes.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    return new Response(JSON.stringify({
      reply: reply || getFallbackMessage(fallbackList, dayNum),
      source: reply ? 'nvidia' : 'fallback'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error generating love reply:', error);
    const fallbackList = mode === 'hint' ? FALLBACK_HINTS : FALLBACK_REPLIES;
    return new Response(JSON.stringify({
      reply: getFallbackMessage(fallbackList, dayNum),
      source: 'fallback'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
