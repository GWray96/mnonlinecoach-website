import { SITE } from './site';

export interface GhlLeadPayload {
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

const WEBHOOK_URL = (() => {
  if (typeof process !== 'undefined' && process.env?.GHL_WEBHOOK_URL) return process.env.GHL_WEBHOOK_URL;
  return SITE.ghl.webhookUrl;
})();

export async function postLeadToGhl(payload: GhlLeadPayload) {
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
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return { ok: false, error: `GHL responded ${res.status}: ${text.slice(0, 200)}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Unknown error' };
  }
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
