import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildMailtoUrl, buildWhatsappUrl, SITE_CONFIG } from '../data/siteConfig';

const PROJECT_TYPE_OPTIONS = [
  'Video Editing',
  'Motion Graphics',
  'Color Grading',
  'Social Media Content',
  'REAL ESTATE EDITS',
  '3D & MOTION GRAPHICS',
  'CINEMATIC STORY EDITS',
  'AI-GENERATED EDITS',
  'PRESENTER-LED & INTERVIEW CONTENT',
  'MUSIC & TRANSITION EDITS',
  'PRODUCT EDITS',
  'Other Inquiry',
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactProps {
  selectedProjectType: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'unconfigured'; message: string }
  | { status: 'error'; message: string };

export function Contact({ selectedProjectType }: ContactProps) {
  const prefersReducedMotion = useReducedMotion();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<string>('Video Editing');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [emailBackendConfigured, setEmailBackendConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    if (selectedProjectType) {
      setProjectType(selectedProjectType);
    }
  }, [selectedProjectType]);

  useEffect(() => {
    let active = true;
    fetch('/api/contact/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && typeof data?.configured === 'boolean') {
          setEmailBackendConfigured(data.configured);
        }
      })
      .catch(() => {
        // Leave null if unreachable; submit handler handles failure honestly.
      });
    return () => {
      active = false;
    };
  }, []);

  const validateForm = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!projectType.trim()) {
      errors.projectType = 'Please select a project type.';
    }
    if (message.trim().length < 10) {
      errors.message = 'Please share a brief description of your project (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateForm();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setSubmission({ status: 'idle' });
      return;
    }

    setSubmission({ status: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          projectType,
          message: message.trim(),
        }),
      });

      const payload = await response.json().catch(() => null);

      if (response.ok && payload?.ok) {
        setSubmission({
          status: 'success',
          message: payload.message || 'Thank you! Your message has been sent.',
        });
        setFullName('');
        setEmail('');
        setMessage('');
        setFieldErrors({});
        return;
      }

      if (payload?.fieldErrors && typeof payload.fieldErrors === 'object') {
        setFieldErrors(payload.fieldErrors);
      }

      if (response.status === 503 || payload?.configured === false) {
        setEmailBackendConfigured(false);
        setSubmission({
          status: 'unconfigured',
          message:
            payload?.error ||
            'Automated email delivery is not configured yet. Your message was not submitted—please send it directly via WhatsApp or Email below.',
        });
        return;
      }

      setSubmission({
        status: 'error',
        message:
          payload?.error ||
          'Something went wrong while sending your message. Please use WhatsApp or Email directly below.',
      });
    } catch {
      setSubmission({
        status: 'error',
        message:
          'Unable to reach the server right now. Please send your inquiry directly via WhatsApp, Email, or Phone.',
      });
    }
  };

  const prefilledDraftText = `Hi Purab! My name is ${fullName.trim() || '...'} (${email.trim() || 'no email provided'}).\nProject Type: ${projectType}\n\n${message.trim() || "I'd like to discuss a video editing project with you."}`;
  const draftWhatsappUrl = buildWhatsappUrl(prefilledDraftText);
  const draftMailtoUrl = buildMailtoUrl(
    `Video Editing Inquiry — ${projectType}`,
    prefilledDraftText
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#292929]/70 bg-[#050505] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle neon-green radial glow */}
      <div
        className="pointer-events-none absolute -bottom-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#B8FF32]/10 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-[#B8FF32]/6 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading & Direct Contact Actions */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-[#B8FF32]">
              <span className="h-px w-8 bg-[#B8FF32]" aria-hidden="true" />
              <span>Contact</span>
            </div>

            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
              Let&apos;s Create Something{' '}
              <span className="text-[#B8FF32]">Amazing</span> Together
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[#A3A3A3]">
              Have a project in mind? Let&apos;s turn your ideas into something extraordinary.
            </p>

            {/* Highlighted Direct Action Cards */}
            <div className="mt-9 space-y-4">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#292929] bg-[#151515] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#B8FF32]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0D0D0D] text-[#B8FF32] transition-colors group-hover:bg-[#B8FF32] group-hover:text-[#050505]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A3A3A3]">Call Now</p>
                    <p className="mt-0.5 truncate font-[family-name:var(--font-display)] text-base font-semibold tabular-nums text-white">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#A3A3A3] transition-transform group-hover:translate-x-1 group-hover:text-[#B8FF32]" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl bg-[#B8FF32] p-5 text-[#050505] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#D4FF78]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#050505] text-[#B8FF32]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#050505]/70">WhatsApp Me</p>
                    <p className="mt-0.5 truncate font-[family-name:var(--font-display)] text-base font-bold">
                      Chat directly on WhatsApp
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.contact.emailHref}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#292929] bg-[#151515] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#B8FF32]"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0D0D0D] text-[#B8FF32] transition-colors group-hover:bg-[#B8FF32] group-hover:text-[#050505]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A3A3A3]">Email Me</p>
                    <p className="mt-0.5 truncate font-[family-name:var(--font-display)] text-base font-semibold text-white">
                      {SITE_CONFIG.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#A3A3A3] transition-transform group-hover:translate-x-1 group-hover:text-[#B8FF32]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-[#292929] bg-[#151515] p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-white">
                  Send a Project Inquiry
                </h3>
                {emailBackendConfigured === false && (
                  <p className="text-xs text-[#A3A3A3]">
                    Direct email delivery not configured yet
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-sm font-medium text-white"
                    >
                      Full Name <span className="text-[#B8FF32]">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (fieldErrors.fullName) {
                          setFieldErrors((prev) => ({ ...prev, fullName: '' }));
                        }
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? 'error-full-name' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#0D0D0D] px-4 py-3 text-sm text-white placeholder-[#737373] transition-colors focus:border-[#B8FF32] focus:outline-none ${
                        fieldErrors.fullName ? 'border-red-400' : 'border-[#292929]'
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p id="error-full-name" className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-white"
                    >
                      Email Address <span className="text-[#B8FF32]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: '' }));
                        }
                      }}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#0D0D0D] px-4 py-3 text-sm text-white placeholder-[#737373] transition-colors focus:border-[#B8FF32] focus:outline-none ${
                        fieldErrors.email ? 'border-red-400' : 'border-[#292929]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="error-email" className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-sm font-medium text-white"
                  >
                    Project Type <span className="text-[#B8FF32]">*</span>
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    required
                    value={projectType}
                    onChange={(e) => {
                      setProjectType(e.target.value);
                      if (fieldErrors.projectType) {
                        setFieldErrors((prev) => ({ ...prev, projectType: '' }));
                      }
                    }}
                    className={`mt-2 w-full rounded-xl border bg-[#0D0D0D] px-4 py-3 text-sm text-white transition-colors focus:border-[#B8FF32] focus:outline-none ${
                      fieldErrors.projectType ? 'border-red-400' : 'border-[#292929]'
                    }`}
                  >
                    {PROJECT_TYPE_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#0D0D0D] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.projectType && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.projectType}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-white"
                  >
                    Project Details / Message <span className="text-[#B8FF32]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (fieldErrors.message) {
                        setFieldErrors((prev) => ({ ...prev, message: '' }));
                      }
                    }}
                    placeholder="Tell me about your footage, style references, and timeline..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'error-message' : undefined}
                    className={`mt-2 w-full resize-y rounded-xl border bg-[#0D0D0D] px-4 py-3 text-sm leading-relaxed text-white placeholder-[#737373] transition-colors focus:border-[#B8FF32] focus:outline-none ${
                      fieldErrors.message ? 'border-red-400' : 'border-[#292929]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p id="error-message" className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submission.status === 'submitting'}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#B8FF32] px-7 py-3.5 text-sm font-semibold text-[#050505] transition-all duration-150 hover:bg-[#D4FF78] disabled:opacity-65 cursor-pointer"
                >
                  {submission.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>

                {/* Honest Submission Feedback States */}
                {submission.status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-[#B8FF32]/40 bg-[#0D0D0D] p-4 text-sm text-white"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B8FF32]" aria-hidden="true" />
                    <p>{submission.message}</p>
                  </div>
                )}

                {(submission.status === 'unconfigured' || submission.status === 'error') && (
                  <div
                    role="alert"
                    className="rounded-xl border border-amber-400/40 bg-[#0D0D0D] p-4 text-sm"
                  >
                    <div className="flex items-start gap-3 text-amber-200">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                      <p className="leading-relaxed">{submission.message}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={draftWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#B8FF32] px-4 py-2 text-xs font-semibold text-[#050505] hover:bg-[#D4FF78]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send draft on WhatsApp</span>
                      </a>
                      <a
                        href={draftMailtoUrl}
                        className="inline-flex items-center gap-2 rounded-full border border-[#292929] bg-[#151515] px-4 py-2 text-xs font-semibold text-white hover:border-[#B8FF32] hover:text-[#B8FF32]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
