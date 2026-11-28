import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Loader2 } from 'lucide-react';
import { DEMO_COURSES } from '@/data/demo';
import { getUtm, normalizePhone, submitBooking, validateBooking, whatsappLink } from '@/lib/demo';
import { Button } from '@/components/ui/button';

const EMPTY = { name: '', email: '', phone: '', course: '', consent: false, website: '' };

const ERROR_MESSAGES = {
  rate_limited: 'You have already sent a few requests in the last hour. Please try again later, or message us on WhatsApp.',
  invalid: 'Some details look wrong. Please check the form and try again.',
};

const inputClass = (hasError) =>
  `w-full rounded-xl border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
    hasError ? 'border-red-600' : 'border-border'
  }`;

const FieldError = ({ id, message }) =>
  message ? (
    <p id={id} className="mt-1.5 text-sm text-red-700">
      {message}
    </p>
  ) : null;

// The booking form. Used on /demo and inside the popup opened by the CTA buttons.
const DemoBookingForm = ({ defaultCourse = '', sourcePage = '/demo', onClose }) => {
  const [values, setValues] = useState({ ...EMPTY, course: defaultCourse });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | done | error
  const [serverError, setServerError] = useState('');
  const [done, setDone] = useState(null);

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setServerError('');

    // Honeypot: a real visitor never fills this. Pretend success and do nothing.
    if (values.website) {
      setDone({ name: values.name.trim(), course: values.course });
      setStatus('done');
      return;
    }

    const found = validateBooking(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const firstBad = ['name', 'email', 'phone', 'course', 'consent'].find((k) => found[k]);
      document.getElementById(`demo-${firstBad}`)?.focus();
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: `+91${normalizePhone(values.phone)}`,
      course: values.course,
      consent: true,
      source_page: sourcePage,
      ...getUtm(),
    };

    setStatus('submitting');
    try {
      await submitBooking(payload);
      setDone({ name: payload.name, course: payload.course });
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setServerError(
        ERROR_MESSAGES[err.code] ||
          'Something went wrong and your request was not sent. Please try again, or message us on WhatsApp.'
      );
    }
  };

  if (status === 'done' && done) {
    const message = `Hi, I just booked a free demo class for ${done.course}. My name is ${done.name}.`;
    return (
      <div role="status" className="text-center py-6">
        <CheckCircle2 size={56} className="mx-auto text-primary" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-black uppercase tracking-tight text-foreground">Thank you, {done.name}!</h2>
        <p className="mt-3 text-muted-foreground">Our team will contact you shortly.</p>
        <p className="mt-2 text-sm text-muted-foreground">Course: {done.course}</p>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white hover:opacity-90"
        >
          <MessageCircle size={18} aria-hidden="true" /> Message us on WhatsApp
        </a>
        {onClose && (
          <div className="mt-4">
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
          </div>
        )}
      </div>
    );
  }

  const submitting = status === 'submitting';

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5" aria-busy={submitting}>
      {serverError && (
        <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="demo-name" className="block text-sm font-bold mb-1.5">
          Full name <span aria-hidden="true">*</span>
        </label>
        <input
          id="demo-name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={update('name')}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'demo-name-err' : undefined}
          className={inputClass(errors.name)}
        />
        <FieldError id="demo-name-err" message={errors.name} />
      </div>

      <div>
        <label htmlFor="demo-email" className="block text-sm font-bold mb-1.5">
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id="demo-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={values.email}
          onChange={update('email')}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'demo-email-err' : undefined}
          className={inputClass(errors.email)}
        />
        <FieldError id="demo-email-err" message={errors.email} />
      </div>

      <div>
        <label htmlFor="demo-phone" className="block text-sm font-bold mb-1.5">
          WhatsApp number <span aria-hidden="true">*</span>
        </label>
        <div className="flex gap-2">
          <span className="flex items-center rounded-xl border border-border bg-muted px-3 text-sm font-semibold text-muted-foreground" aria-hidden="true">
            +91
          </span>
          <input
            id="demo-phone"
            type="tel"
            autoComplete="tel-national"
            inputMode="numeric"
            placeholder="10-digit mobile number"
            value={values.phone}
            onChange={update('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'demo-phone-err' : undefined}
            className={`${inputClass(errors.phone)} flex-1`}
          />
        </div>
        <FieldError id="demo-phone-err" message={errors.phone} />
      </div>

      <div>
        <label htmlFor="demo-course" className="block text-sm font-bold mb-1.5">
          Course you are interested in <span aria-hidden="true">*</span>
        </label>
        <select
          id="demo-course"
          value={values.course}
          onChange={update('course')}
          aria-invalid={!!errors.course}
          aria-describedby={errors.course ? 'demo-course-err' : undefined}
          className={inputClass(errors.course)}
        >
          <option value="">Select a course</option>
          {DEMO_COURSES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <FieldError id="demo-course-err" message={errors.course} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-muted-foreground cursor-pointer">
          <input
            id="demo-consent"
            type="checkbox"
            checked={values.consent}
            onChange={update('consent')}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? 'demo-consent-err' : undefined}
            className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]"
          />
          <span>I agree to be contacted about classes on WhatsApp and email. *</span>
        </label>
        <FieldError id="demo-consent-err" message={errors.consent} />
      </div>

      {/* Honeypot: hidden from people and screen readers, bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="demo-website">Leave this field empty</label>
        <input id="demo-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={update('website')} />
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full h-12 text-base font-bold bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {submitting ? (
          <>
            <Loader2 size={18} className="mr-2 animate-spin" aria-hidden="true" /> Booking your demo...
          </>
        ) : (
          'Book my free demo class'
        )}
      </Button>
    </form>
  );
};

export default DemoBookingForm;
