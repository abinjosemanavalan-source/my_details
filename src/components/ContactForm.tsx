import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

type FormStatus = 'idle' | 'sending' | 'success' | 'error' | 'mailto-opened';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim() ?? '';
const formAccessKey = import.meta.env.VITE_FORM_ACCESS_KEY?.trim() ?? '';
const isBackendConfigured = Boolean(formEndpoint);

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot) return;

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    if (!isBackendConfigured) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
      setStatus('mailto-opened');
      setFeedback(
        'Your email app was opened with a pre-filled message. No form backend is configured on this deployment yet.'
      );
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      const payload: Record<string, string> = {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      };
      if (formAccessKey) {
        payload.access_key = formAccessKey;
      }

      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setStatus('success');
      setFeedback('Message sent. Thank you for reaching out — Abin will reply soon.');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        `Unable to send your message right now. Please email ${PROFILE.contact.email} directly.`
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {!isBackendConfigured ? (
        <div className="flex items-start gap-2.5 rounded-2xl border border-[#368BFF]/25 bg-[#368BFF]/[0.08] px-4 py-3 text-xs leading-relaxed text-[#CBDDFB]">
          <Mail className="w-4 h-4 shrink-0 mt-0.5 text-[#6BAAFF]" aria-hidden="true" />
          <span>
            Direct email mode: submitting this form opens your email client with a pre-filled draft to{' '}
            <strong className="font-medium text-[#F5F7FF]">{PROFILE.contact.email}</strong> until a form service is configured via{' '}
            <code className="font-mono-tech text-[11px]">VITE_FORM_ENDPOINT</code>.
          </span>
        </div>
      ) : null}

      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-[#D6DDF0] mb-2">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          placeholder="Your name"
          className="w-full min-h-[48px] px-4 rounded-2xl bg-[#07090F]/70 border border-white/14 text-sm text-[#F5F7FF] placeholder:text-[#788299] focus:border-[#368BFF] focus:outline-none transition-colors"
        />
        {errors.name ? (
          <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-[#FF8A8A]">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-[#D6DDF0] mb-2">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          placeholder="you@example.com"
          className="w-full min-h-[48px] px-4 rounded-2xl bg-[#07090F]/70 border border-white/14 text-sm text-[#F5F7FF] placeholder:text-[#788299] focus:border-[#368BFF] focus:outline-none transition-colors"
        />
        {errors.email ? (
          <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-[#FF8A8A]">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#D6DDF0] mb-2">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell me about the project, role, or idea..."
          className="w-full px-4 py-3 rounded-2xl bg-[#07090F]/70 border border-white/14 text-sm text-[#F5F7FF] placeholder:text-[#788299] focus:border-[#368BFF] focus:outline-none transition-colors resize-y"
        />
        {errors.message ? (
          <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-[#FF8A8A]">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#368BFF] hover:bg-[#4997FF] text-sm font-medium text-[#F5F7FF] border border-[#6BAAFF]/40 shadow-[0_10px_32px_rgba(54,139,255,0.3)] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>
          {status === 'sending'
            ? 'Sending...'
            : isBackendConfigured
              ? 'Send Message'
              : 'Open Pre-filled Email'}
        </span>
      </button>

      {feedback ? (
        <div
          role={status === 'error' ? 'alert' : 'status'}
          className={`flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm ${
            status === 'success'
              ? 'bg-emerald-500/12 border border-emerald-400/30 text-emerald-200'
              : status === 'error'
                ? 'bg-rose-500/12 border border-rose-400/30 text-rose-200'
                : 'bg-[#368BFF]/12 border border-[#368BFF]/30 text-[#D8E7FF]'
          }`}
        >
          {status === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-300" aria-hidden="true" />
          ) : status === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-300" aria-hidden="true" />
          ) : (
            <Mail className="w-4 h-4 shrink-0 mt-0.5 text-[#6BAAFF]" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      ) : null}
    </form>
  );
}