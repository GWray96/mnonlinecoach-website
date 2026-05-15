/**
 * Lead capture wrapper.
 *
 * Backend (CRM / mailing list) is NOT wired up yet — this is a frontend build
 * for review. There is no webhook URL committed to the repo.
 *
 * When the backend is approved, set the `GHL_WEBHOOK_URL` env var in Vercel
 * (or swap this for any other provider). Until then, every form submission
 * resolves as a "demo" success: the visitor sees the form's success state,
 * but nothing leaves the site and no data is sent anywhere.
 */

export interface LeadPayload {
  name?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  phone?: string;
  goal?: string;
  message?: string;
  source: string;
  tags: string[];
  customFields?: Record<string, string | number | boolean | undefined>;
}

function getWebhookUrl(): string | undefined {
  if (typeof process !== 'undefined' && process.env?.GHL_WEBHOOK_URL) {
    return process.env.GHL_WEBHOOK_URL;
  }
  return undefined;
}

export async function postLeadToGhl(payload: LeadPayload): Promise<{ ok: boolean; demo?: boolean; error?: string }> {
  const webhookUrl = getWebhookUrl();

  // No backend wired — short-circuit as a demo success so the frontend
  // success state still works for review. Nothing is sent anywhere.
  if (!webhookUrl) {
    return { ok: true, demo: true };
  }

  const firstName = payload.firstName ?? payload.name?.split(' ')[0];
  const lastName = payload.lastName ?? (payload.name?.split(' ').slice(1).join(' ') || undefined);

  const body = {
    first_name: firstName,
    last_name: lastName,
    email: payload.email,
    phone: payload.phone,
    source: payload.source,
    tags: payload.tags,
    goal: payload.goal,
    message: payload.message,
    submitted_at: new Date().toISOString(),
    ...payload.customFields,
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return { ok: false, error: `Lead provider responded ${res.status}: ${text.slice(0, 200)}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
