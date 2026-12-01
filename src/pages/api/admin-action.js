import { sql } from '../../lib/db.js';
import { isAdminAuthorizedRequest } from '../../lib/adminAuth.js';

export async function POST({ request, cookies }) {
  try {
    if (!isAdminAuthorizedRequest({ request, cookies })) {
      return new Response(JSON.stringify({ error: 'No autorizado' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const { action, id, is_read, is_starred } = await request.json();

    if (!sql) {
      return new Response(JSON.stringify({ error: 'Sin base de datos' }), { status: 500 });
    }

    if (action === 'toggle_read') {
      await sql`
        UPDATE advent_responses 
        SET is_read = ${is_read}
        WHERE id = ${Number(id)};
      `;
    } else if (action === 'toggle_star') {
      await sql`
        UPDATE advent_responses 
        SET is_starred = ${is_starred}
        WHERE id = ${Number(id)};
      `;
    } else if (action === 'delete') {
      await sql`
        DELETE FROM advent_responses 
        WHERE id = ${Number(id)};
      `;
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Error in admin action:', error);
    return new Response(JSON.stringify({ error: 'Error procesando acción' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
