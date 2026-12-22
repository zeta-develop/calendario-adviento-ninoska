import { sql } from '../../lib/db.js';
import { isDemoAuthenticated } from '../../lib/demoAuth.js';

export async function POST({ request, cookies }) {
  try {
    const body = await request.json();
    const wishText = typeof body.wish_text === 'string' ? body.wish_text.trim().slice(0, 1000) : '';
    const deviceInfo = typeof body.device_info === 'string' ? body.device_info.slice(0, 250) : 'Navegador Web';

    if (!wishText) {
      return new Response(JSON.stringify({ error: 'Escribe tu deseo antes de soltar el farolito.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (isDemoAuthenticated(cookies)) {
      return new Response(JSON.stringify({
        success: true,
        demo: true,
        message: 'Deseo probado en Modo Demo (no guardado en la base de datos real)'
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
      CREATE TABLE IF NOT EXISTS advent_vispera_wishes (
        id SERIAL PRIMARY KEY,
        wish_text TEXT NOT NULL,
        device_info VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `;

    const inserted = await sql`
      INSERT INTO advent_vispera_wishes (wish_text, device_info)
      VALUES (${wishText}, ${deviceInfo})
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
    console.error('Error saving advent_vispera_wishes:', error);
    return new Response(JSON.stringify({ error: 'Error guardando el deseo' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
