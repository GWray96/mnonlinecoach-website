import type { APIRoute } from 'astro';
import { postLeadToGhl, isValidEmail } from '@/lib/ghl';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json().catch(async () => Object.fromEntries(await request.formData()));
    const { name, email, message, phone, goal } = data as Record<string, string>;

    if (!email || !isValidEmail(email)) {
      return new Response(JSON.stringify({ ok: false, error: 'Valid email required' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    if (!message || message.trim().length < 5) {
      return new Response(JSON.stringify({ ok: false, error: 'Message is too short' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const result = await postLeadToGhl({
      name,
      email,
      phone,
      goal,
      message,
      source: 'contact-form',
      tags: ['contact-form', 'inquiry'],
    });

    if (!result.ok) {
      return new Response(JSON.stringify({ ok: false, error: result.error }), { status: 502, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: 'Unexpected error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};
