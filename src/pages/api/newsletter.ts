import type { APIRoute } from 'astro';
import { postLeadToGhl, isValidEmail } from '@/lib/ghl';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json().catch(async () => Object.fromEntries(await request.formData()));
    const { email, name, source } = data as Record<string, string>;

    if (!email || !isValidEmail(email)) {
      return new Response(JSON.stringify({ ok: false, error: 'Valid email required' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const result = await postLeadToGhl({
      name,
      email,
      source: source || 'newsletter',
      tags: ['newsletter', 'top-of-funnel'],
    });

    if (!result.ok) {
      return new Response(JSON.stringify({ ok: false, error: result.error }), { status: 502, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Unexpected error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};
