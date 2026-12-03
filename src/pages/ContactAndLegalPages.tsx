import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, Mail, ShieldCheck } from 'lucide-react';
import { BRAND_CONTACT } from '../data/chillersData';
import {
  ContactFormInput,
  buildContactMailtoHref,
  validateContactSubmission,
} from '../utils/chillersLogic';
import { useAgeGate } from '../context/AgeGateContext';

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  topic: 'General Brand Inquiry',
  message: '',
  popiaConsent: false,
};

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [preparedMailtoHref, setPreparedMailtoHref] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateContactSubmission(form);
    if (!result.valid) {
      setErrors(result.errors);
      setPreparedMailtoHref(null);
      const fieldOrder: Array<{ key: keyof ContactFormInput; id: string }> = [
        { key: 'name', id: 'contact-name' },
        { key: 'email', id: 'contact-email' },
        { key: 'topic', id: 'contact-topic' },
        { key: 'message', id: 'contact-message' },
        { key: 'popiaConsent', id: 'contact-popia' },
      ];
      const firstInvalid = fieldOrder.find((item) => Boolean(result.errors[item.key]));
      if (firstInvalid) {
        window.requestAnimationFrame(() => {
          document.getElementById(firstInvalid.id)?.focus();
        });
      }
      return;
    }
    setErrors({});
    setPreparedMailtoHref(buildContactMailtoHref(form, BRAND_CONTACT.email));
    window.requestAnimationFrame(() => {
      document.getElementById('contact-draft-status')?.focus();
    });
  };

  const preparedSubject = `[Chillers Punch] ${form.topic.trim()}`;

  return (
    <div className="bg-[#f7f6f2]">
      <section
        data-focus-surface="dark"
        className="border-b border-white/15 bg-[#0b0b0d] px-4 py-14 text-white sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <p className="font-mono-spec text-xs font-semibold tracking-widest text-[#f7c61f] uppercase">
            Hit Us Up · Official Contact
          </p>
          <h1 tabIndex={-1} className="font-display mt-2 text-5xl font-extrabold uppercase sm:text-6xl">
            Hit Us Up
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300">
            Reach out regarding distribution, retail partnerships, media requests, or product
            inquiries.
          </p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="border border-[#0b0b0d]/20 bg-white p-4 sm:p-8">
              <h2 className="font-display text-3xl font-extrabold text-[#0b0b0d] uppercase [overflow-wrap:anywhere]">
                Direct Channels
              </h2>
              <div className="mt-5 space-y-4 text-sm text-[#3a3a42]">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#e8561a]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-bold text-[#0b0b0d]">Official Email</p>
                    <a
                      href={`mailto:${BRAND_CONTACT.email}`}
                      className="[overflow-wrap:anywhere] font-semibold text-[#135796] underline underline-offset-4"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                  </div>
                </div>
                <div className="border-t border-[#0b0b0d]/15 pt-4">
                  <p className="font-bold text-[#0b0b0d]">Direct Email Preparation</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4b4b53]">
                    This form validates your details and POPIA consent locally, then prepares a
                    formatted inquiry for your email application. Submitting the form does not send
                    an email automatically—you will review and send the message directly from your
                    own email client to{' '}
                    <a
                      href={`mailto:${BRAND_CONTACT.email}`}
                      className="[overflow-wrap:anywhere] font-semibold text-[#135796] underline"
                    >
                      {BRAND_CONTACT.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="border border-[#0b0b0d]/20 bg-white p-4 sm:p-8">
              {preparedMailtoHref ? (
                <div role="status" className="py-2">
                  <div className="border-l-4 border-[#c81d34] bg-[#fff6ed] p-4">
                    <div className="flex items-start gap-3 text-[#c81d34]">
                      <AlertCircle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <h2
                          id="contact-draft-status"
                          tabIndex={-1}
                          className="font-display text-3xl font-extrabold text-[#0b0b0d] uppercase [overflow-wrap:anywhere]"
                        >
                          Email Draft Ready — Not Sent Yet
                        </h2>
                        <p className="mt-1 text-sm font-bold text-[#0b0b0d]">
                          Your message has not been sent. No automated transmission occurred.
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#3a3a42]">
                      To complete your inquiry, open your email application below to review and send
                      this prepared message directly to <strong className="[overflow-wrap:anywhere]">{BRAND_CONTACT.email}</strong>.
                    </p>
                  </div>

                  <dl className="mt-6 space-y-3 border border-[#0b0b0d]/15 bg-[#f7f6f2] p-4 text-sm">
                    <div>
                      <dt className="font-mono-spec text-xs font-bold text-[#4b4b53] uppercase">
                        Recipient
                      </dt>
                      <dd className="[overflow-wrap:anywhere] font-semibold text-[#0b0b0d]">{BRAND_CONTACT.email}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-spec text-xs font-bold text-[#4b4b53] uppercase">
                        Subject
                      </dt>
                      <dd className="font-semibold text-[#0b0b0d]">{preparedSubject}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-spec text-xs font-bold text-[#4b4b53] uppercase">
                        Sender
                      </dt>
                      <dd className="[overflow-wrap:anywhere] text-[#0b0b0d]">
                        {form.name.trim()} ({form.email.trim()})
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono-spec text-xs font-bold text-[#4b4b53] uppercase">
                        Prepared Message
                      </dt>
                      <dd className="mt-1 whitespace-pre-wrap [overflow-wrap:anywhere] text-[#2b2b33]">
                        {form.message.trim()}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedMailtoHref}
                      className="inline-flex min-h-[48px] max-w-full items-center gap-2 bg-[#0b0b0d] px-4 sm:px-6 py-3 text-sm font-bold text-white uppercase transition-colors hover:bg-[#e8561a] hover:text-[#0b0b0d]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Open Email App to Send
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setPreparedMailtoHref(null);
                        window.requestAnimationFrame(() => {
                          document.getElementById('contact-name')?.focus();
                        });
                      }}
                      className="min-h-[48px] cursor-pointer bg-[#f7c61f] px-5 py-2.5 text-xs font-bold text-[#0b0b0d] uppercase transition-colors hover:bg-[#e8561a]"
                    >
                      Edit Draft
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setErrors({});
                        setPreparedMailtoHref(null);
                        window.requestAnimationFrame(() => {
                          document.getElementById('contact-name')?.focus();
                        });
                      }}
                      className="min-h-[48px] cursor-pointer border border-[#0b0b0d]/25 bg-white px-5 py-2.5 text-xs font-bold text-[#0b0b0d] uppercase hover:bg-[#f7f6f2]"
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="border-l-4 border-[#c81d34] bg-[#fff3f5] p-3.5 text-xs font-semibold text-[#0b0b0d]"
                    >
                      Please correct {Object.keys(errors).length} highlighted{' '}
                      {Object.keys(errors).length === 1 ? 'field' : 'fields'} below before
                      preparing your email draft.
                    </div>
                  )}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-[#0b0b0d] uppercase"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      required
                      autoComplete="name"
                      maxLength={100}
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="mt-1.5 min-h-[44px] min-w-0 w-full max-w-full border border-[#0b0b0d]/25 bg-[#f7f6f2] px-3.5 text-sm text-[#0b0b0d]"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1 text-xs font-semibold text-[#c81d34]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-[#0b0b0d] uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      required
                      autoComplete="email"
                      maxLength={254}
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="mt-1.5 min-h-[44px] min-w-0 w-full max-w-full border border-[#0b0b0d]/25 bg-[#f7f6f2] px-3.5 text-sm text-[#0b0b0d]"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1 text-xs font-semibold text-[#c81d34]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-bold text-[#0b0b0d] uppercase"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      required
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      aria-invalid={Boolean(errors.topic)}
                      aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
                      className="mt-1.5 min-h-[44px] min-w-0 w-full max-w-full border border-[#0b0b0d]/25 bg-[#f7f6f2] px-3.5 text-sm text-[#0b0b0d]"
                    >
                      <option value="General Brand Inquiry">General Brand Inquiry</option>
                      <option value="Stockist & Trade Inquiry">Stockist &amp; Trade Inquiry</option>
                      <option value="Events & Sponsorships">Events &amp; Sponsorships</option>
                      <option value="Privacy & POPIA Request">Privacy &amp; POPIA Request</option>
                    </select>
                    {errors.topic && (
                      <p
                        id="contact-topic-error"
                        role="alert"
                        className="mt-1 text-xs font-semibold text-[#c81d34]"
                      >
                        {errors.topic}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[#0b0b0d] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      maxLength={1200}
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-1.5 min-w-0 w-full max-w-full border border-[#0b0b0d]/25 bg-[#f7f6f2] p-3.5 text-sm text-[#0b0b0d]"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1 text-xs font-semibold text-[#c81d34]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#3a3a42]">
                      <input
                        id="contact-popia"
                        required
                        type="checkbox"
                        checked={form.popiaConsent}
                        onChange={(e) => setForm({ ...form, popiaConsent: e.target.checked })}
                        aria-invalid={Boolean(errors.popiaConsent)}
                        aria-describedby={errors.popiaConsent ? 'contact-popia-error' : undefined}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[#0b0b0d]"
                      />
                      <span>
                        I consent to my inquiry details being prepared for direct email
                        correspondence in alignment with South African POPIA standards.
                      </span>
                    </label>
                    {errors.popiaConsent && (
                      <p
                        id="contact-popia-error"
                        role="alert"
                        className="mt-1 text-xs font-semibold text-[#c81d34]"
                      >
                        {errors.popiaConsent}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="min-h-[48px] max-w-full cursor-pointer bg-[#0b0b0d] px-4 sm:px-6 py-3 text-sm font-bold text-white uppercase transition-colors hover:bg-[#e8561a] hover:text-[#0b0b0d]"
                  >
                    Prepare Direct Email
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ResponsibleDrinkingPage: React.FC = () => {
  const { isEligible, resetAgeVerification } = useAgeGate();
  const navigate = useNavigate();

  const handleVerificationAction = () => {
    resetAgeVerification();
    if (!isEligible) {
      navigate('/');
    }
  };

  return (
    <div className="bg-[#f7f6f2] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl border border-[#0b0b0d]/20 bg-white p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0b0b0d]/20 pb-6">
          <div>
            <p className="font-mono-spec text-xs font-bold text-[#c81d34] uppercase">
              South African Alcohol Compliance · 18+
            </p>
            <h1 tabIndex={-1} className="font-display mt-1 text-4xl font-extrabold text-[#0b0b0d] uppercase sm:text-5xl">
              Responsible Drinking
            </h1>
          </div>
          <img
            src="/assets/official/aware-org.webp"
            alt="Aware.org.za — Not for persons under 18"
            className="h-14 w-auto object-contain"
          />
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#2b2b33] sm:text-base">
          <p className="font-bold text-[#0b0b0d]">
            DRINK RESPONSIBLY. NOT FOR PERSONS UNDER THE AGE OF 18.
          </p>
          <p>
            Chillers Punch spirit coolers (Peach &amp; Mango, Ice Citrus Twist, and Mzansi Sunrise)
            contain 5% alcohol by volume and are strictly intended for adults aged 18 and over.
            Chillers Punch Tequila Sunrise Zero Alcohol is a non-alcoholic (0.0% Alc/Vol) option
            and carries a high-caffeine advisory on packaging.
          </p>
          <p>
            We support the Advertising Regulatory Board (ARB) of South Africa alcohol marketing
            standards and Aware.org.za initiatives against underage drinking, binge drinking, and
            drinking and driving.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#0b0b0d]/15 pt-6">
          <a
            href={BRAND_CONTACT.awareOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center border-2 border-[#0b0b0d] bg-[#0b0b0d] px-5 py-2.5 text-xs font-bold text-white uppercase"
          >
            Visit Aware.org.za
          </a>
          <a
            href={BRAND_CONTACT.arbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center border-2 border-[#0b0b0d] bg-white px-5 py-2.5 text-xs font-bold text-[#0b0b0d] uppercase"
          >
            View ARB SA Codes
          </a>
          <button
            type="button"
            onClick={handleVerificationAction}
            className="inline-flex min-h-[44px] cursor-pointer items-center border border-[#0b0b0d]/40 px-4 py-2.5 text-xs font-semibold text-[#3a3a42] hover:border-[#0b0b0d] hover:text-[#0b0b0d]"
          >
            {isEligible ? 'Reset 18+ Age Verification' : 'Return to 18+ Verification'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => {
  const { isEligible } = useAgeGate();

  return (
    <div className="bg-[#f7f6f2] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl border border-[#0b0b0d]/20 bg-white p-6 sm:p-10">
        <div className="flex items-center gap-2 text-[#135796]">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          <span className="font-mono-spec text-xs font-bold uppercase">
            Privacy &amp; POPIA Compliance
          </span>
        </div>
        <h1 tabIndex={-1} className="font-display mt-2 text-4xl font-extrabold text-[#0b0b0d] uppercase sm:text-5xl">
          Privacy Policy
        </h1>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#2b2b33] sm:text-base">
          <p>
            This notice describes the behaviour of this independent website concept. The brand’s approved privacy policy and responsible-party details must be confirmed before any official launch.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>No unnecessary personal data collection:</strong> The 18+ age affirmation does
              not ask for your date of birth, name, or identification number—it stores only a
              session-scoped eligibility flag in your browser until the session ends.
            </li>
            <li>
              <strong>External services:</strong> Google Fonts are requested when the page loads. The YouTube player is loaded only when you choose to watch. These services may receive technical information such as your IP address and browser details.
            </li>
            <li>
              <strong>Email inquiries:</strong> The contact form prepares a draft locally; it does not send or store your inquiry on a server. Your email application handles transmission if you choose to send it. For questions about the brand, the supplied contact is{' '}
              <a
                href={`mailto:${BRAND_CONTACT.email}`}
                className="font-bold text-[#135796] underline"
              >
                {BRAND_CONTACT.email}
              </a>
              .
            </li>
          </ul>
          <p className="border-t border-[#0b0b0d]/15 pt-4 text-xs text-[#4b4b53]">
            Your motion preference is also stored for the browser session. This concept does not include its own analytics or contact submission service. For the official privacy policy, visit the existing brand website.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {isEligible ? (
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center border-2 border-[#0b0b0d] bg-[#f7c61f] px-5 py-2.5 text-xs font-bold text-[#0b0b0d] uppercase"
            >
              Prepare an inquiry
            </Link>
          ) : (
            <>
              <a
                href={`mailto:${BRAND_CONTACT.email}?subject=${encodeURIComponent('[Chillers Punch] Privacy & POPIA Inquiry')}`}
                className="inline-flex min-h-[44px] items-center border-2 border-[#0b0b0d] bg-[#f7c61f] px-5 py-2.5 text-xs font-bold text-[#0b0b0d] uppercase"
              >
                Email inquiry
              </a>
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center border-2 border-[#0b0b0d] bg-white px-5 py-2.5 text-xs font-bold text-[#0b0b0d] uppercase"
              >
                Return to 18+ Verification
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
