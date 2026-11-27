// Demo class bookings for letsstudyms.com.
//
// SETUP (once):
// 1. Open the Google Sheet the contact form already writes to. Extensions > Apps Script.
// 2. Paste this whole file into that project as a new file (for example "demo-booking").
// 3. In doPost(e) of the existing contact-form code, add these two lines at the very top:
//      const demo = JSON.parse(e.postData.contents || '{}');
//      if (demo.type === 'demo_booking') return handleDemoBooking(demo);
//    (If your doPost already parses the body, reuse that variable instead.)
// 4. Run setupDemoSheet() once from the editor and approve the permissions it asks for.
// 5. Deploy > Manage deployments > edit the existing web app > Version: New version > Deploy.
//    The URL stays the same, so the website keeps working.
// 6. Add the WhatsApp settings (see WHATSAPP SETUP below) under Project Settings > Script Properties.
//
// WHATSAPP SETUP: the alert is sent with an approved template named demo_booking_alert with this body:
//   "New free demo booking: {{1}} wants a demo class for {{2}}. Phone: {{3}}."
// Script Properties needed: WHATSAPP_TOKEN (permanent system-user token) and
// WHATSAPP_PHONE_NUMBER_ID (the ID of the WhatsApp Business number that sends the alerts).
// Without them, bookings still save and emails still send; only the WhatsApp alert is skipped.

const DEMO_SHEET_NAME = 'Demo bookings';
const ALERT_EMAIL = 'letsstudy2022bu@gmail.com';
const INSTITUTE_PHONE = '+91 8777484102';
const WHATSAPP_TO = ['918777484102', '918481819726']; // digits, country code, no +
const WHATSAPP_TEMPLATE = 'demo_booking_alert';
const WHATSAPP_LANG = 'en';
const WHATSAPP_API_VERSION = 'v21.0';
const RATE_LIMIT_MAX = 3; // same phone or email, per window
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const STATUSES = ['new', 'contacted', 'attended', 'enrolled', 'not_interested'];
const HEADERS = [
  'Submitted at', 'Name', 'Email', 'Phone', 'Course', 'Source page',
  'utm_source', 'utm_medium', 'utm_campaign', 'Status', 'Notes',
];
const COURSES = [
  'Foundation Batch',
  'Semester Batch',
  'M.Sc Mathematics Entrances',
  'M.Tech / Data Science / M.Sc Economics Entrances',
  'Engineering Mathematics',
  'PhD Entrances',
  'Personalised Coaching',
];

// Entry point for the website's booking form. Called from doPost (see SETUP step 3).
function handleDemoBooking(data) {
  // Honeypot: bots fill the hidden "website" field. Answer as if it worked, store nothing.
  if (data.website) return json({ ok: true });

  const booking = cleanBooking(data);
  if (!booking) return json({ ok: false, error: 'invalid' });

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sheet = getDemoSheet();
    if (isRateLimited(sheet, booking)) return json({ ok: false, error: 'rate_limited' });
    sheet.appendRow([
      new Date(), booking.name, booking.email, booking.phone, booking.course, booking.source_page,
      booking.utm_source, booking.utm_medium, booking.utm_campaign, 'new', '',
    ]);
  } finally {
    lock.releaseLock();
  }

  // The booking is already saved, so a failed notification must not fail the request. Log and carry on.
  [sendInstituteEmail, sendStudentEmail, sendWhatsAppAlerts].forEach((notify) => {
    try {
      notify(booking);
    } catch (err) {
      console.error(notify.name, err);
    }
  });

  return json({ ok: true });
}

function cleanBooking(d) {
  const clip = (value, max) => String(value || '').replace(/\s+/g, ' ').trim().slice(0, max);
  const name = clip(d.name, 100);
  const email = clip(d.email, 150);
  const digits = String(d.phone || '').replace(/\D/g, '');
  const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  const course = clip(d.course, 120);

  if (name.length < 2) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return null;
  if (!/^[6-9]\d{9}$/.test(local)) return null;
  if (COURSES.indexOf(course) === -1) return null;

  return {
    name,
    email,
    phone: '+91' + local,
    course,
    source_page: clip(d.source_page, 200),
    utm_source: clip(d.utm_source, 100),
    utm_medium: clip(d.utm_medium, 100),
    utm_campaign: clip(d.utm_campaign, 100),
  };
}

function getDemoSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(DEMO_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(DEMO_SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Run once from the editor: creates the tab and adds a Status dropdown.
function setupDemoSheet() {
  const sheet = getDemoSheet();
  const statusCol = HEADERS.indexOf('Status') + 1;
  const rows = Math.max(sheet.getMaxRows() - 1, 1);
  sheet
    .getRange(2, statusCol, rows, 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
}

// Blocks the same phone or email from booking more than RATE_LIMIT_MAX times per hour.
function isRateLimited(sheet, booking) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  const since = Date.now() - RATE_LIMIT_WINDOW_MS;
  // Columns: A timestamp, C email, D phone
  const rows = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
  const count = rows.filter((r) => {
    const when = r[0] instanceof Date ? r[0].getTime() : 0;
    const sameEmail = String(r[2]).toLowerCase() === booking.email.toLowerCase();
    const samePhone = String(r[3]) === booking.phone;
    return when >= since && (sameEmail || samePhone);
  }).length;
  return count >= RATE_LIMIT_MAX;
}

function sendInstituteEmail(b) {
  const fields = [
    ['Name', b.name], ['Email', b.email], ['Phone', b.phone], ['Course', b.course],
    ['Source page', b.source_page], ['utm_source', b.utm_source], ['utm_medium', b.utm_medium], ['utm_campaign', b.utm_campaign],
  ].filter(([, value]) => value);

  MailApp.sendEmail({
    to: ALERT_EMAIL,
    subject: `New demo booking: ${b.name} (${b.course})`,
    body: fields.map(([k, v]) => `${k}: ${v}`).join('\n'),
    htmlBody: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1a1a1a">
      <h2 style="margin:0 0 12px">New demo class booking</h2>
      <table style="border-collapse:collapse">
        ${fields.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#555">${k}</td><td style="padding:6px 0"><b>${escapeHtml(v)}</b></td></tr>`).join('')}
      </table>
      <p style="margin-top:16px"><a href="https://wa.me/${WHATSAPP_TO[0]}?text=${encodeURIComponent('Hi ' + b.name + ', this is Let\'s Study MS about your free demo class for ' + b.course + '.')}">Reply to ${escapeHtml(b.name)} on WhatsApp</a></p>
    </div>`,
    name: "Let's Study MS website",
  });
}

function sendStudentEmail(b) {
  const plain = [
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
    <p>Hi ${escapeHtml(b.name)},</p>
    <p>Thank you for booking a free demo class for <b>${escapeHtml(b.course)}</b>.</p>
    <p>Our team will contact you shortly.</p>
    <p style="margin-top:24px;font-size:14px;color:#555">Questions? Call or WhatsApp us on <b>${INSTITUTE_PHONE}</b> or write to ${ALERT_EMAIL}.</p>
    <p style="font-size:14px;color:#555">Let's Study MS</p>
  </div>`;

  MailApp.sendEmail({
    to: b.email,
    subject: 'Your free demo class is booked',
    body: plain,
    htmlBody: html,
    name: "Let's Study MS",
    replyTo: ALERT_EMAIL,
  });
}

// Template messages are the only kind WhatsApp accepts when the business starts the chat.
function sendWhatsAppAlerts(b) {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('WHATSAPP_TOKEN');
  const phoneId = props.getProperty('WHATSAPP_PHONE_NUMBER_ID');
  if (!token || !phoneId) {
    console.warn('WhatsApp not configured: skipped alert');
    return;
  }

  WHATSAPP_TO.forEach((to) => {
    const res = UrlFetchApp.fetch(`https://graph.facebook.com/${WHATSAPP_API_VERSION}/${phoneId}/messages`, {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: 'Bearer ' + token },
      muteHttpExceptions: true,
      payload: JSON.stringify({
        messaging_product: 'whatsapp',
        to,
        type: 'template',
        template: {
          name: WHATSAPP_TEMPLATE,
          language: { code: WHATSAPP_LANG },
          components: [{
            type: 'body',
            parameters: [
              { type: 'text', text: b.name },
              { type: 'text', text: b.course },
              { type: 'text', text: b.phone },
            ],
          }],
        },
      }),
    });
    if (res.getResponseCode() >= 300) {
      console.error('WhatsApp alert failed for ' + to + ': ' + res.getContentText());
    }
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
