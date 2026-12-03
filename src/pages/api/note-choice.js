import { sql } from '../../lib/db.js';
import { TOTAL_DAYS, getFirstMissingPreviousDay, isPlausiblyUnlockedOnEarth } from '../../lib/advent.js';
import { getAnsweredDayNumbers } from '../../lib/adventServer.js';
import { isDemoAuthenticated } from '../../lib/demoAuth.js';

export async function POST({ request, cookies }) {
  try {
    const body = await request.json();
    const dayNum = Number(body.day_number);
    const choice = typeof body.choice === 'string' ? body.choice.trim().toLowerCase() : '';
    const noteKey = typeof body.note_key === 'string' ? body.note_key.trim().slice(0, 90) : 'chat_dia_12';
    const deviceInfo = typeof body.device_info === 'string' ? body.device_info.slice(0, 250) : 'Navegador Web';

    if (!Number.isInteger(dayNum) || dayNum < 1 || dayNum > TOTAL_DAYS || (choice !== 'si' && choice !== 'no')) {
      return new Response(JSON.stringify({ error: 'Selección inválida (elige Sí o No)' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (isDemoAuthenticated(cookies)) {
      return new Response(JSON.stringify({
        success: true,
        demo: true,
        choice,
        message: 'Elección probada en Modo Demo (no guardada en BD real)',
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!isPlausiblyUnlockedOnEarth(dayNum)) {
      return new Response(JSON.stringify({ error: `La ventanita del ${dayNum} de diciembre aún no está disponible.` }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!sql) {
      return new Response(JSON.stringify({ success: true, choice, offline: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const answeredDays = await getAnsweredDayNumbers();
    const firstMissing = getFirstMissingPreviousDay(dayNum, answeredDays);
    if (firstMissing !== null) {
      return new Response(JSON.stringify({
        error: `Primero debes responder la pregunta del Día ${firstMissing}.`,
      }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    await sql`
      INSERT INTO advent_note_choices (day_number, note_key, choice, device_info, updated_at)
      VALUES (${dayNum}, ${noteKey}, ${choice}, ${deviceInfo}, CURRENT_TIMESTAMP)
      ON CONFLICT (day_number) DO UPDATE SET
        note_key = EXCLUDED.note_key,
        choice = EXCLUDED.choice,
        device_info = EXCLUDED.device_info,
        updated_at = CURRENT_TIMESTAMP;
    `;

    return new Response(JSON.stringify({
      success: true,
      choice,
      message: '¡Tu respuesta a la nota fue guardada!',
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error saving note choice:', error);
    return new Response(JSON.stringify({ error: 'Error interno al guardar tu elección' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
