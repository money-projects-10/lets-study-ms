// Demo class booking: all the settings in one place.

// Supabase Edge Function that receives bookings (supabase/functions/demo-booking).
// Both values are public by design: the anon key only allows calling this function.
// The service role key and email keys are secrets and stay on the server.
export const DEMO_ENDPOINT = 'https://jdevuogasotpdaqqkmnf.supabase.co/functions/v1/demo-booking';
export const DEMO_SUPABASE_ANON_KEY = 'sb_publishable_-OXP4jHS9yqFniTFGtkmag_w-qY9keJ';

// Institute contacts (shown to students and used in the WhatsApp link).
export const DEMO_ALERT_EMAIL = 'letsstudy2022bu@gmail.com';
export const DEMO_WHATSAPP_NUMBER = '918777484102'; // digits only, with country code, no +

// Course dropdown. The labels are what gets stored in the sheet.
export const DEMO_COURSES = [
  'Foundation Batch',
  'Semester Batch',
  'M.Sc Mathematics Entrances',
  'M.Tech / Data Science / M.Sc Economics Entrances',
  'Engineering Mathematics',
  'PhD Entrances',
  'Personalised Coaching',
];
