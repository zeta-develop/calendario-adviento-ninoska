import {
  DEMO_COOKIE_NAME,
  computeDemoToken,
  isDemoAuthenticated,
  verifyDemoPassword,
} from '../../lib/demoAuth.js';

export async function GET({ cookies }) {
  return new Response(JSON.stringify({ active: isDemoAuthenticated(cookies) }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

export async function POST({ request, cookies, url }) {
  try {
    const body = await request.json();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!verifyDemoPassword(password)) {
      return new Response(JSON.stringify({ error: 'Contraseña incorrecta' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    cookies.set(DEMO_COOKIE_NAME, computeDemoToken(), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 12,
      secure: url.protocol === 'https:',
    });

    return new Response(JSON.stringify({ success: true, active: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error activating demo mode:', error);
    return new Response(JSON.stringify({ error: 'Solicitud inválida' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}

export async function DELETE({ cookies }) {
  cookies.delete(DEMO_COOKIE_NAME, { path: '/' });
  return new Response(JSON.stringify({ success: true, active: false }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
