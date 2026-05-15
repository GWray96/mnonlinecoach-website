import type { APIRoute } from 'astro';
import { postLeadToGhl, isValidEmail } from '@/lib/ghl';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json().catch(async () => Object.fromEntries(await request.formData()));
    const { email, name, resourceSlug, resourceTitle, pdfPath } = data as Record<string, string>;

    if (!email || !isValidEmail(email)) {
      return new Response(JSON.stringify({ ok: false, error: 'Valid email required' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    if (!resourceSlug) {
      return new Response(JSON.stringify({ ok: false, error: 'Missing resource slug' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const result = await postLeadToGhl({
      name,
      email,
      source: `resource-${resourceSlug}`,
      tags: ['resource-download', `resource-${resourceSlug}`],
      customFields: { resource_title: resourceTitle, resource_slug: resourceSlug },
    });

    if (!result.ok) {
      return new Response(JSON.stringify({ ok: false, error: result.error }), { status: 502, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify({ ok: true, downloadUrl: pdfPath || `/pdfs/${resourceSlug}.pdf` }), { headers: { 'Content-Type': 'application/json' } });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Unexpected error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};
