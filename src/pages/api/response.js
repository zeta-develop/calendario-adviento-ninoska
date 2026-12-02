import { sql } from '../../lib/db.js';
import { TOTAL_DAYS, ADVENT_YEAR, getFirstMissingPreviousDay } from '../../lib/advent.js';
import { getAnsweredDayNumbers } from '../../lib/adventServer.js';
import { isDemoAuthenticated } from '../../lib/demoAuth.js';

function isPlausiblyUnlockedOnEarth(dayNum) {
  // UTC+14 es la zona horaria más adelantada del mundo; evita falsos rechazos por desfase horario
  // mientras impide registrar respuestas de días futuros antes de que comience ese día en cualquier lugar.
  const maxEarthNow = new Date(Date.now() + 14 * 60 * 60 * 1000);
  const year = maxEarthNow.getUTCFullYear();
  const month = maxEarthNow.getUTCMonth();
  const date = maxEarthNow.getUTCDate();

  if (year > ADVENT_YEAR) return true;
  if (year < ADVENT_YEAR) return false;
  return month === 11 && date >= dayNum;
}

export async function POST({ request, cookies }) {
  try {
    const body = await request.json();
    const dayNum = Number(body.day_number);
    const userResponse = typeof body.user_response === 'string' ? body.user_response.trim() : '';
    const deviceInfo = typeof body.device_info === 'string' ? body.device_info.slice(0, 250) : 'Navegador Web';

    if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > TOTAL_DAYS || !userResponse) {
      return new Response(JSON.stringify({ error: 'Datos inválidos o respuesta vacía' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (isDemoAuthenticated(cookies)) {
      return new Response(JSON.stringify({
        success: true,
        demo: true,
        message: 'Respuesta probada en Modo Demo (no guardada en la base de datos real)'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!isPlausiblyUnlockedOnEarth(dayNum)) {
      return new Response(JSON.stringify({ error: `La ventanita del ${dayNum} de diciembre aún no está disponible.` }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!sql) {
      return new Response(JSON.stringify({
        success: true,
        message: 'Respuesta guardada localmente (modo sin conexión)'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const answeredDays = await getAnsweredDayNumbers();
    const firstMissing = getFirstMissingPreviousDay(dayNum, answeredDays);
    if (firstMissing !== null) {
      return new Response(JSON.stringify({
        error: `Primero debes responder la pregunta del Día ${firstMissing} para activar este día.`
      }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Si ya respondió este día (por ejemplo al editar), actualizamos esa entrada para mantener 1 registro limpio por día
    const existing = await sql`
      SELECT id FROM advent_responses
      WHERE day_number = ${dayNum}
      ORDER BY answered_at DESC
      LIMIT 1;
    `;

    let result;
    if (existing && existing.length > 0) {
      result = await sql`
        UPDATE advent_responses
        SET user_response = ${userResponse},
            device_info = ${deviceInfo},
            answered_at = CURRENT_TIMESTAMP,
            is_read = false
        WHERE id = ${existing[0].id}
        RETURNING id, day_number, user_response, answered_at;
      `;
    } else {
      result = await sql`
        INSERT INTO advent_responses (day_number, user_response, device_info, answered_at, is_read)
        VALUES (${dayNum}, ${userResponse}, ${deviceInfo}, CURRENT_TIMESTAMP, false)
        RETURNING id, day_number, user_response, answered_at;
      `;
    }

    const updatedAnsweredDays = Array.from(new Set([...answeredDays, dayNum])).sort((a, b) => a - b);

    return new Response(JSON.stringify({
      success: true,
      data: result[0],
      answeredDays: updatedAnsweredDays,
      message: '¡Tu respuesta fue guardada con mucho cariño!'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error saving advent response:', error);
    return new Response(JSON.stringify({ error: 'Error interno al guardar la respuesta' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
