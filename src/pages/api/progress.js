import { getAnsweredDayNumbers } from '../../lib/adventServer.js';

export async function GET() {
  const answeredDays = await getAnsweredDayNumbers();
  return new Response(JSON.stringify({ answeredDays }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store, max-age=0'
    }
  });
}
