// Supabase Edge Function: demo class bookings for letsstudyms.com.
// Validates the form, applies a rate limit, saves the row to demo_bookings, then sends two emails
// (institute alert and student confirmation) through Resend. Secrets are set with `supabase secrets set`.
//
// Environment (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically):
//   RESEND_API_KEY     Resend API key
//   DEMO_FROM_EMAIL    sender, e.g. "Let's Study MS <hello@yourdomain.com>" (domain verified in Resend)
//   DEMO_ALERT_EMAIL   optional, defaults to the institute email

const SUPABASE_URL = Deno.env.get('SUPABASE_URL') ?? '';
// DEMO_DB_KEY is a secret key you set yourself (secrets set DEMO_DB_KEY=...). Falls back to the automatic key.
const SERVICE_KEY = Deno.env.get('DEMO_DB_KEY') ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
const RESEND_KEY = Deno.env.get('RESEND_API_KEY') ?? '';
const FROM_EMAIL = Deno.env.get('DEMO_FROM_EMAIL') ?? '';
const ALERT_EMAIL = Deno.env.get('DEMO_ALERT_EMAIL') ?? 'letsstudy2022bu@gmail.com';
const INSTITUTE_PHONE = '+91 8777484102';

const ALLOWED_ORIGINS = ['https://letsstudyms.com', 'https://www.letsstudyms.com', 'http://localhost:5173'];
const RATE_LIMIT_MAX = 3; // same email or phone, per window
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;

const COURSES = [
  'Foundation Batch',
  'Semester Batch',
  'M.Sc Mathematics Entrances',
  'M.Tech / Data Science / M.Sc Economics Entrances',
  'Engineering Mathematics',
  'PhD Entrances',
  'Personalised Coaching',
];

type Booking = {
  name: string;
  email: string;
  phone: string;
  course: string;
  consent: true;
  source_page: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

function corsHeaders(origin: string) {
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Headers': 'content-type, apikey, authorization, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  };
}

function reply(body: unknown, status: number, origin: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') ?? '';
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders(origin) });
  if (req.method !== 'POST') return reply({ ok: false, error: 'method' }, 405, origin);

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return reply({ ok: false, error: 'invalid' }, 400, origin);
  }

  // Honeypot: bots fill the hidden "website" field. Answer as if it worked, store nothing.
  if (data.website) return reply({ ok: true }, 200, origin);

  const booking = cleanBooking(data);
  if (!booking) return reply({ ok: false, error: 'invalid' }, 400, origin);

  try {
    if (await isRateLimited(booking)) return reply({ ok: false, error: 'rate_limited' }, 429, origin);
    await saveBooking(booking);
  } catch (err) {
    console.error('save failed', err);
    return reply({ ok: false, error: 'server' }, 500, origin);
  }

  // The booking is saved already, so an email failure must not fail the request.
  const results = await Promise.allSettled([sendInstituteEmail(booking), sendStudentEmail(booking)]);
  results.forEach((r) => r.status === 'rejected' && console.error('email failed', r.reason));

  return reply({ ok: true }, 200, origin);
});

function cleanBooking(d: Record<string, unknown>): Booking | null {
  const clip = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
  const name = clip(d.name, 100);
  const email = clip(d.email, 150).toLowerCase();
  const digits = String(d.phone ?? '').replace(/\D/g, '');
  const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  const course = clip(d.course, 120);

  if (name.length < 2) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return null;
  if (!/^[6-9]\d{9}$/.test(local)) return null;
  if (!COURSES.includes(course)) return null;
  if (d.consent !== true) return null;

  return {
    name,
    email,
    phone: '+91' + local,
    course,
    consent: true,
    source_page: clip(d.source_page, 200),
    utm_source: clip(d.utm_source, 100),
    utm_medium: clip(d.utm_medium, 100),
    utm_campaign: clip(d.utm_campaign, 100),
  };
}

// New-style keys (sb_secret_...) are sent only in the apikey header. Old JWT-style keys also go in Authorization.
function dbHeaders(): Record<string, string> {
  const headers: Record<string, string> = { apikey: SERVICE_KEY };
  if (!SERVICE_KEY.startsWith('sb_')) headers.Authorization = `Bearer ${SERVICE_KEY}`;
  return headers;
}

async function countRecent(column: 'email' | 'phone', value: string): Promise<number> {
  const since = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();
  const qs = new URLSearchParams({
    select: 'id',
    [column]: `eq.${value}`,
    created_at: `gte.${since}`,
  });
  const res = await fetch(`${SUPABASE_URL}/rest/v1/demo_bookings?${qs}`, { headers: dbHeaders() });
  if (!res.ok) throw new Error(`count failed: ${res.status}`);
  const rows = (await res.json()) as unknown[];
  return rows.length;
}

async function isRateLimited(b: Booking): Promise<boolean> {
  const byEmail = await countRecent('email', b.email);
  const byPhone = await countRecent('phone', b.phone);
  return Math.max(byEmail, byPhone) >= RATE_LIMIT_MAX;
}

async function saveBooking(b: Booking) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/demo_bookings`, {
    method: 'POST',
    headers: { ...dbHeaders(), 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(b),
  });
  if (!res.ok) throw new Error(`insert failed: ${res.status} ${await res.text()}`);
}

async function sendEmail(to: string, subject: string, html: string, text: string, replyTo?: string) {
  if (!RESEND_KEY || !FROM_EMAIL) {
    console.warn('RESEND_API_KEY or DEMO_FROM_EMAIL not set; email skipped');
    return;
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM_EMAIL, to: [to], subject, html, text, reply_to: replyTo }),
  });
  if (!res.ok) throw new Error(`resend failed: ${res.status} ${await res.text()}`);
}

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

async function sendInstituteEmail(b: Booking) {
  const fields: [string, string][] = [
    ['Name', b.name],
    ['Email', b.email],
    ['Phone', b.phone],
    ['Course', b.course],
    ['Source page', b.source_page],
    ['utm_source', b.utm_source],
    ['utm_medium', b.utm_medium],
    ['utm_campaign', b.utm_campaign],
  ];
  const shown = fields.filter(([, v]) => v);
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1a1a1a">
    <h2 style="margin:0 0 12px">New demo class booking</h2>
    <table style="border-collapse:collapse">
      ${shown.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#555">${k}</td><td style="padding:6px 0"><b>${esc(v)}</b></td></tr>`).join('')}
    </table>
  </div>`;
  const text = shown.map(([k, v]) => `${k}: ${v}`).join('\n');
  await sendEmail(ALERT_EMAIL, `New demo booking: ${b.name} (${b.course})`, html, text, b.email);
}

async function sendStudentEmail(b: Booking) {
  const text = [
    `Hi ${b.name},`,
    '',
    `Thank you for booking a free demo class for ${b.course}.`,
    'Our team will contact you shortly.',
    '',
    `Questions? Call or WhatsApp us on ${INSTITUTE_PHONE} or write to ${ALERT_EMAIL}.`,
    '',
    "Let's Study MS",
  ].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1a1a1a;font-size:16px;line-height:1.5">
    <h2 style="color:#0C4136;margin:0 0 16px">Your free demo class is booked</h2>
    <p>Hi ${esc(b.name)},</p>
    <p>Thank you for booking a free demo class for <b>${esc(b.course)}</b>.</p>
    <p>Our team will contact you shortly.</p>
    <p style="margin-top:24px;font-size:14px;color:#555">Questions? Call or WhatsApp us on <b>${INSTITUTE_PHONE}</b> or write to ${ALERT_EMAIL}.</p>
    <p style="font-size:14px;color:#555">Let's Study MS</p>
  </div>`;
  await sendEmail(b.email, 'Your free demo class is booked', html, text, ALERT_EMAIL);
}
