import { sql } from '../../lib/db.js';

export async function POST({ request }) {
  try {
    const body = await request.json();
    const { day_number, user_response, device_info } = body;

    if (!day_number || !user_response) {
      return new Response(JSON.stringify({ error: 'Faltan campos obligatorios' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!sql) {
      return new Response(JSON.stringify({ 
        success: true, 
        message: 'Respuesta guardada localmente (modo offline)' 
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const result = await sql`
      INSERT INTO advent_responses (day_number, user_response, device_info, answered_at, is_read)
      VALUES (${Number(day_number)}, ${user_response}, ${device_info || 'Navegador Web'}, CURRENT_TIMESTAMP, false)
      RETURNING id, day_number, answered_at;
    `;

    return new Response(JSON.stringify({ 
      success: true, 
      data: result[0],
      message: '¡Tu respuesta fue recibida con mucho cariño!' 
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
