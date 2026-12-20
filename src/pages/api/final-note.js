import { sql } from '../../lib/db.js';
import { isDemoAuthenticated } from '../../lib/demoAuth.js';

export async function POST({ request, cookies }) {
  try {
    const body = await request.json();
    const noteText = typeof body.note_text === 'string' ? body.note_text.trim().slice(0, 2000) : '';
    const deviceInfo = typeof body.device_info === 'string' ? body.device_info.slice(0, 250) : 'Navegador Web';

    if (!noteText) {
      return new Response(JSON.stringify({ error: 'Escribe unas palabritas antes de enviar tu nota.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (isDemoAuthenticated(cookies)) {
      return new Response(JSON.stringify({
        success: true,
        demo: true,
        message: 'Nota probada en Modo Demo (no guardada en la base de datos real)'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!sql) {
      return new Response(JSON.stringify({
        success: true,
        message: 'Guardado localmente (sin conexión a base de datos)'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    await sql`
      CREATE TABLE IF NOT EXISTS advent_final_notes (
        id SERIAL PRIMARY KEY,
        note_text TEXT NOT NULL,
        device_info VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `;

    const inserted = await sql`
      INSERT INTO advent_final_notes (note_text, device_info)
      VALUES (${noteText}, ${deviceInfo})
      RETURNING id, created_at;
    `;

    return new Response(JSON.stringify({
      success: true,
      id: inserted[0]?.id,
      created_at: inserted[0]?.created_at
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error saving advent_final_notes:', error);
    return new Response(JSON.stringify({ error: 'No se pudo guardar tu nota. Inténtalo otra vez.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
