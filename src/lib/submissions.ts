/**
 * Backend submission adapter for reservations & newsletter signups.
 *
 * Priority:
 * 1. Formspree endpoint (VITE_FORMSPREE_RESERVATION_URL / VITE_FORMSPREE_NEWSLETTER_URL)
 * 2. Supabase REST API (VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY)
 *    Expects tables: `reservations` and `newsletter_subscribers`
 * 3. Demo mode fallback when no backend env vars are configured.
 */

export interface SubmissionResult {
  ok: boolean;
  mode: 'formspree' | 'supabase' | 'demo';
  referenceCode?: string;
  error?: string;
}

export interface ReservationPayload {
  name: string;
  phone?: string;
  email?: string;
  date: string;
  time: string;
  guests: number;
  location: string;
  seating?: string;
  occasion?: string;
  notes?: string;
}

export interface NewsletterPayload {
  email: string;
  preference?: string;
}

const FORMSPREE_RES_URL = import.meta.env.VITE_FORMSPREE_RESERVATION_URL as string | undefined;
const FORMSPREE_NEWS_URL = import.meta.env.VITE_FORMSPREE_NEWSLETTER_URL as string | undefined;
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

function generateRefCode(): string {
  return `DK-${Math.floor(1000 + Math.random() * 9000)}`;
}

async function postFormspree(url: string, body: Record<string, unknown>): Promise<boolean> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  return res.ok;
}

async function postSupabase(table: string, body: Record<string, unknown>): Promise<boolean> {
  const base = (SUPABASE_URL ?? '').replace(/\/$/, '');
  const res = await fetch(`${base}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY ?? '',
      Authorization: `Bearer ${SUPABASE_ANON_KEY ?? ''}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(body),
  });
  return res.ok;
}

export async function submitReservation(payload: ReservationPayload): Promise<SubmissionResult> {
  const referenceCode = generateRefCode();

  try {
    if (FORMSPREE_RES_URL) {
      const ok = await postFormspree(FORMSPREE_RES_URL, {
        ...payload,
        referenceCode,
        _subject: `New Reservation ${referenceCode} — ${payload.name} (${payload.date} ${payload.time})`,
      });
      if (!ok) {
        return { ok: false, mode: 'formspree', error: 'Could not send reservation. Please call (614) 275-2022.' };
      }
      return { ok: true, mode: 'formspree', referenceCode };
    }

    if (SUPABASE_URL && SUPABASE_ANON_KEY) {
      const ok = await postSupabase('reservations', {
        reference_code: referenceCode,
        name: payload.name,
        phone: payload.phone || null,
        email: payload.email || null,
        reservation_date: payload.date,
        reservation_time: payload.time,
        guests: payload.guests,
        location: payload.location,
        seating: payload.seating || null,
        occasion: payload.occasion || null,
        notes: payload.notes || null,
      });
      if (!ok) {
        return { ok: false, mode: 'supabase', error: 'Could not save reservation. Please call (614) 275-2022.' };
      }
      return { ok: true, mode: 'supabase', referenceCode };
    }

    return { ok: true, mode: 'demo', referenceCode };
  } catch {
    return {
      ok: false,
      mode: FORMSPREE_RES_URL ? 'formspree' : SUPABASE_URL ? 'supabase' : 'demo',
      error: 'Network error sending request. Please call (614) 275-2022.',
    };
  }
}

export async function submitNewsletter(payload: NewsletterPayload): Promise<SubmissionResult> {
  try {
    if (FORMSPREE_NEWS_URL) {
      const ok = await postFormspree(FORMSPREE_NEWS_URL, {
        ...payload,
        _subject: `New Newsletter Subscriber — ${payload.email}`,
      });
      if (!ok) {
        return { ok: false, mode: 'formspree', error: 'Subscription failed. Please try again.' };
      }
      return { ok: true, mode: 'formspree' };
    }

    if (SUPABASE_URL && SUPABASE_ANON_KEY) {
      const ok = await postSupabase('newsletter_subscribers', {
        email: payload.email,
        preference: payload.preference || null,
      });
      if (!ok) {
        return { ok: false, mode: 'supabase', error: 'Subscription failed. Please try again.' };
      }
      return { ok: true, mode: 'supabase' };
    }

    return { ok: true, mode: 'demo' };
  } catch {
    return {
      ok: false,
      mode: FORMSPREE_NEWS_URL ? 'formspree' : SUPABASE_URL ? 'supabase' : 'demo',
      error: 'Network error. Please try again.',
    };
  }
}
