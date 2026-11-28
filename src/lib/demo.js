import { DEMO_ENDPOINT, DEMO_SUPABASE_ANON_KEY, DEMO_WHATSAPP_NUMBER } from '@/data/demo';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];
const UTM_STORE = 'demo_utm';

// Save UTM tags from the landing URL, so they survive page changes until a booking is sent.
export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search);
    const found = {};
    UTM_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) found[key] = value.slice(0, 100);
    });
    if (Object.keys(found).length) sessionStorage.setItem(UTM_STORE, JSON.stringify(found));
  } catch {
    // Storage can be blocked (private mode). Bookings still work without UTM tags.
  }
}

export function getUtm() {
  try {
    return JSON.parse(sessionStorage.getItem(UTM_STORE) || '{}');
  } catch {
    return {};
  }
}

// Keep only the 10 digits of an Indian mobile number (drops +91, 0, spaces and dashes).
export function normalizePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

export function validateBooking(values) {
  const errors = {};
  const name = values.name.trim();
  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!/^[6-9]\d{9}$/.test(normalizePhone(values.phone))) errors.phone = 'Enter a 10-digit Indian mobile number.';
  if (!values.course) errors.course = 'Choose the course you are interested in.';
  if (!values.consent) errors.consent = 'Please tick the box to agree to be contacted.';
  return errors;
}

export async function submitBooking(payload) {
  const res = await fetch(DEMO_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: DEMO_SUPABASE_ANON_KEY,
      Authorization: `Bearer ${DEMO_SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify(payload),
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    // Not JSON: treated as a failure below.
  }
  if (!res.ok || !data?.ok) {
    const error = new Error(data?.error || 'request_failed');
    error.code = data?.error || 'request_failed';
    throw error;
  }
  return data;
}

export function whatsappLink(message) {
  return `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
