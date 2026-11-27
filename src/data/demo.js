// Demo class booking: all the settings in one place.

// Same Google Apps Script web app the contact form uses. It writes to the same Google Sheet
// (tab "Demo bookings"). The URL is public by design; secrets (WhatsApp token) live in Apps Script.
export const DEMO_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbxPqQRzSOVM1ZaG18WxQn9VyZTOiGliJ5-qOFhK3bP7jpNfA3Q9xtOj_yBjY9R8n0zMEA/exec';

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
