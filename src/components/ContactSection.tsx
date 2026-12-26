import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/clubData';
import { MagneticButton, MaskedHeading, VAULT_EASE } from './MotionPrimitives';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  membership: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  membership?: string;
  message?: string;
}

export function ContactSection({
  selectedMembership,
  prefillMessage,
}: {
  selectedMembership: string;
  prefillMessage?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    membership: selectedMembership || 'PRO',
    message: prefillMessage || '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedMembership) {
      setForm((prev) => ({ ...prev, membership: selectedMembership }));
    }
  }, [selectedMembership]);

  useEffect(() => {
    if (prefillMessage) {
      setForm((prev) => ({ ...prev, message: prefillMessage }));
    }
  }, [prefillMessage]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?\d{10,14}$/.test(cleanPhone)) {
      next.phone = 'Enter a valid 10–14 digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.membership) {
      next.membership = 'Please choose an interested membership plan.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#0D0D0D] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-[#C6FF00] uppercase">
              08. Visit & Enquire
            </p>
            <MaskedHeading
              lines={['Connect With the Vault.']}
              className="font-display text-5xl font-extrabold tracking-[0.01em] text-white uppercase leading-[0.94] sm:text-6xl lg:text-7xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A0A0A0]">
            Book a concept walkthrough or preview our client-side form
            validation flow. Demo mode only—no enquiries leave your browser.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Contact details + dark architectural map placeholder */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="divide-y divide-white/10 border-y border-white/10">
              <div className="flex items-start gap-4 py-5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C6FF00]" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#A0A0A0] uppercase">
                    Club Address
                  </p>
                  <p className="mt-1 text-sm text-white">
                    {CONTACT_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-[#CCCCCC]">
                    {CONTACT_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C6FF00]" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#A0A0A0] uppercase">
                    Phone (Placeholder)
                  </p>
                  <p className="font-mono-tabular mt-1 text-sm text-white">
                    {CONTACT_INFO.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#C6FF00]" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#A0A0A0] uppercase">
                    Email (Placeholder)
                  </p>
                  <p className="mt-1 text-sm text-white">{CONTACT_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C6FF00]" />
                <div className="w-full">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#A0A0A0] uppercase">
                    Opening Hours
                  </p>
                  <div className="mt-1.5 space-y-1">
                    {CONTACT_INFO.hours.map((item) => (
                      <div
                        key={item.day}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-[#CCCCCC]">{item.day}</span>
                        <span className="font-mono-tabular text-xs text-white">
                          {item.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Styled Architectural Map Placeholder */}
            <div className="vault-grid-pattern relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border border-white/15 bg-[#111111] p-5">
              {/* Abstract vector street lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 220"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
              >
                <path
                  d="M0 160 L160 120 L250 135 L400 70"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M90 0 L130 220"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  fill="none"
                />
                <path
                  d="M270 0 L240 220"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  fill="none"
                />
                <path
                  d="M0 60 L400 95"
                  stroke="#C6FF00"
                  strokeWidth="1.2"
                  strokeDasharray="6 6"
                  fill="none"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-[0.12em] text-[#A0A0A0] uppercase">
                <span>Google Maps Preview Placeholder</span>
                <span className="font-mono-tabular text-white/75">
                  {CONTACT_INFO.coordinates}
                </span>
              </div>

              <div className="relative z-10 flex items-center gap-3 self-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6FF00]/60 bg-[#080808]/90 text-[#C6FF00]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="border border-white/15 bg-[#080808]/90 px-3 py-1.5 backdrop-blur-sm">
                  <p className="font-display text-sm font-bold tracking-[0.06em] text-white uppercase">
                    IronVault Flagship
                  </p>
                  <p className="text-[11px] text-[#A0A0A0]">
                    Embed slot for live client map
                  </p>
                </div>
              </div>

              <div className="relative z-10 text-[11px] text-[#A0A0A0]">
                Indiranagar, Bengaluru · Demo location pin
              </div>
            </div>
          </div>

          {/* Right: Validated Enquiry Form */}
          <motion.form
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: VAULT_EASE }}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col justify-between border border-white/12 bg-[#141414] p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div>
              <h3 className="font-display text-3xl font-extrabold tracking-[0.02em] text-white uppercase">
                Membership Enquiry Form
              </h3>
              <p className="mt-1.5 text-xs text-[#A0A0A0]">
                All fields are validated client-side. Demo notice: submitting
                displays instant confirmation without transmitting data to a
                server.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-medium tracking-[0.08em] text-[#CCCCCC] uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Rohan Kulkarni"
                    className={`w-full border bg-[#0B0B0B] px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#C6FF00] focus:outline-none ${
                      errors.fullName ? 'border-red-500/80' : 'border-white/15'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-medium tracking-[0.08em] text-[#CCCCCC] uppercase"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98000 00000"
                    className={`w-full border bg-[#0B0B0B] px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#C6FF00] focus:outline-none ${
                      errors.phone ? 'border-red-500/80' : 'border-white/15'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium tracking-[0.08em] text-[#CCCCCC] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full border bg-[#0B0B0B] px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#C6FF00] focus:outline-none ${
                      errors.email ? 'border-red-500/80' : 'border-white/15'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="membership"
                    className="mb-2 block text-xs font-medium tracking-[0.08em] text-[#CCCCCC] uppercase"
                  >
                    Interested Membership
                  </label>
                  <select
                    id="membership"
                    value={form.membership}
                    onChange={(e) => updateField('membership', e.target.value)}
                    className={`w-full border bg-[#0B0B0B] px-4 py-3.5 text-sm text-white transition-colors focus:border-[#C6FF00] focus:outline-none ${
                      errors.membership ? 'border-red-500/80' : 'border-white/15'
                    }`}
                  >
                    <option value="STARTER">Starter — ₹999/month (Demo)</option>
                    <option value="PRO">Pro — ₹1,999/month (Recommended)</option>
                    <option value="ELITE">Elite — ₹2,999/month (Demo)</option>
                    <option value="PERSONAL">1-on-1 Personal Training Enquiry</option>
                  </select>
                  {errors.membership && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.membership}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-medium tracking-[0.08em] text-[#CCCCCC] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Share your training goals, preferred workout hours, or questions about the demo..."
                  className={`w-full resize-none border bg-[#0B0B0B] px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#C6FF00] focus:outline-none ${
                    errors.message ? 'border-red-500/80' : 'border-white/15'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-3 border border-[#C6FF00]/50 bg-[#C6FF00]/10 p-4 text-sm text-white"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF00]" />
                  <div>
                    <p className="font-semibold text-[#C6FF00]">
                      Demo Validation Passed
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#E0E0E0]">
                      Thanks, {form.fullName.trim()}. Because this is a frontend
                      client demo by Axentra Technologies with no backend
                      connected, your {form.membership} enquiry was not actually
                      sent or stored.
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  className="group inline-flex min-h-[52px] items-center gap-3 bg-[#C6FF00] px-8 py-3.5 text-xs font-bold tracking-[0.12em] text-[#080808] uppercase transition-colors hover:bg-[#D8FF4A]"
                >
                  <span>Validate & Preview Submission</span>
                  <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => {
                    setForm({
                      fullName: '',
                      phone: '',
                      email: '',
                      membership: 'PRO',
                      message: '',
                    });
                    setErrors({});
                    setSubmitted(false);
                  }}
                  className="text-xs font-medium tracking-[0.08em] text-[#A0A0A0] uppercase transition-colors hover:text-white"
                >
                  Clear Form
                </button>
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
