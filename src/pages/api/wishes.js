import { sql } from '../../lib/db.js';
import { isPlausiblyUnlockedOnEarth } from '../../lib/advent.js';
import { isDemoAuthenticated } from '../../lib/demoAuth.js';

export async function POST({ request, cookies }) {
  try {
    const body = await request.json();
    const januaryPlan = typeof body.january_plan === 'string' ? body.january_plan.trim() : '';
    const sundayPlan = typeof body.sunday_plan === 'string' ? body.sunday_plan.trim() : '';
    const personalGoal = typeof body.personal_goal === 'string' ? body.personal_goal.trim() : '';
    const deviceInfo = typeof body.device_info === 'string' ? body.device_info.slice(0, 250) : 'Navegador Web';

    if (!januaryPlan || !sundayPlan || !personalGoal) {
      return new Response(JSON.stringify({ error: 'Por favor completa las 3 respuestas.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (isDemoAuthenticated(cookies)) {
      return new Response(JSON.stringify({
        success: true,
        demo: true,
        message: 'Formulario probado en Modo Demo (no guardado en la base de datos real)'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    if (!isPlausiblyUnlockedOnEarth(15)) {
      return new Response(JSON.stringify({ error: 'Esta sorpresa aún no está disponible.' }), {
        status: 403,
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
      CREATE TABLE IF NOT EXISTS advent_wishes (
        id SERIAL PRIMARY KEY,
        january_plan TEXT NOT NULL,
        sunday_plan TEXT NOT NULL,
        personal_goal TEXT NOT NULL,
        device_info VARCHAR(255),
        created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `;

    const inserted = await sql`
      INSERT INTO advent_wishes (january_plan, sunday_plan, personal_goal, device_info)
      VALUES (${januaryPlan}, ${sundayPlan}, ${personalGoal}, ${deviceInfo})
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
    console.error('Error saving advent_wishes:', error);
    return new Response(JSON.stringify({ error: 'Error guardando el formulario' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
