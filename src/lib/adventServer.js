import { sql } from './db.js';
import { defaultAdventDays } from '../data/defaultAdventDays.js';

export async function getAllAdventDays() {
  if (!sql) return defaultAdventDays;
  try {
    const dbDays = await sql`
      SELECT day_number, title, subtitle, type, content, extra_data, image_url, question_prompt
      FROM advent_days
      ORDER BY day_number ASC;
    `;
    return dbDays && dbDays.length > 0 ? dbDays : defaultAdventDays;
  } catch (err) {
    console.error('Error fetching advent_days from Neon:', err);
    return defaultAdventDays;
  }
}

export async function getAdventDayByNumber(dayNum) {
  const fallback = defaultAdventDays.find((d) => d.day_number === dayNum) || null;
  if (!sql) return fallback;
  try {
    const rows = await sql`
      SELECT day_number, title, subtitle, type, content, extra_data, image_url, question_prompt
      FROM advent_days
      WHERE day_number = ${dayNum}
      LIMIT 1;
    `;
    return rows && rows.length > 0 ? rows[0] : fallback;
  } catch (err) {
    console.error(`Error fetching day ${dayNum} from Neon:`, err);
    return fallback;
  }
}

export async function getAnsweredDayNumbers() {
  if (!sql) return [];
  try {
    const rows = await sql`
      SELECT DISTINCT day_number
      FROM advent_responses
      ORDER BY day_number ASC;
    `;
    return rows.map((r) => Number(r.day_number));
  } catch (err) {
    console.error('Error fetching answered day numbers from Neon:', err);
    return [];
  }
}

export async function getLatestResponseForDay(dayNum) {
  if (!sql) return null;
  try {
    const rows = await sql`
      SELECT id, day_number, user_response, answered_at
      FROM advent_responses
      WHERE day_number = ${dayNum}
      ORDER BY answered_at DESC
      LIMIT 1;
    `;
    return rows && rows.length > 0 ? rows[0] : null;
  } catch (err) {
    console.error(`Error fetching response for day ${dayNum}:`, err);
    return null;
  }
}
