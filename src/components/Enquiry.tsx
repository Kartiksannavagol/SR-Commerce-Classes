import { useState, type FormEvent } from "react";
import { Phone, MessageCircle, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { BUSINESS, WHATSAPP_HREF } from "../lib/constants";
import Reveal from "./Reveal";

type FormState = {
  name: string;
  phone: string;
  email: string;
  course: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_STATE: FormState = {
  name: "",
  phone: "",
  email: "",
  course: "",
  message: "",
};

export default function Enquiry() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const validate = (values: FormState): FieldErrors => {
    const next: FieldErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!/^[0-9+\s-]{7,15}$/.test(values.phone.trim()))
      next.phone = "Please enter a valid phone number.";
    if (values.email.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    return next;
  };

  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const fieldErrors = validate(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length === 0) {
      setStatus("success");
      setForm(INITIAL_STATE);
    }
  };

  return (
    <section id="enquiry" className="bg-navy-deep py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <p className="eyebrow-inverse mb-4">Admissions</p>
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-[1.1] text-white md:text-5xl">
              Ready to start your commerce journey?
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/65">
              Have questions about courses, batches or admissions? Get in
              touch with our team.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-14">
          <Reveal className="md:col-span-3" delay={100}>
            <div className="rounded-2xl bg-white p-8 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.6)] md:p-10">
              {status === "success" ? (
                <div className="flex flex-col items-center gap-3 py-10 text-center">
                  <CheckCircle2 size={40} strokeWidth={1.5} className="text-emerald-600" />
                  <h3 className="font-[family-name:var(--font-display)] text-2xl text-navy-deep">
                    Enquiry received
                  </h3>
                  <p className="max-w-sm text-sm text-ink/65">
                    Thank you — in a live website, this would notify SR
                    Commerce Classes directly. For this demo, please use Call
                    or WhatsApp to reach the institute right away.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 text-sm font-semibold uppercase tracking-[0.1em] text-navy-deep underline decoration-gold underline-offset-4"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink/60">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange("name")}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={`w-full rounded-lg border bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold ${
                        errors.name ? "border-red-400" : "border-navy/15"
                      }`}
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                        <AlertCircle size={13} /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink/60">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange("phone")}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className={`w-full rounded-lg border bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold ${
                          errors.phone ? "border-red-400" : "border-navy/15"
                        }`}
                        placeholder="Your phone number"
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle size={13} /> {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink/60">
                        Email <span className="normal-case text-ink/35">(optional)</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={`w-full rounded-lg border bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold ${
                          errors.email ? "border-red-400" : "border-navy/15"
                        }`}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                          <AlertCircle size={13} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="course" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink/60">
                      Class / Course
                    </label>
                    <input
                      id="course"
                      type="text"
                      value={form.course}
                      onChange={handleChange("course")}
                      className="w-full rounded-lg border border-navy/15 bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold"
                      placeholder="e.g. Class 12 Commerce, Accountancy"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.1em] text-ink/60">
                      Message <span className="normal-case text-ink/35">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange("message")}
                      className="w-full resize-none rounded-lg border border-navy/15 bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-gold"
                      placeholder="Tell us a little about what you're looking for"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-navy-deep py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-gold hover:text-navy-deep"
                  >
                    Send Enquiry
                    <Send size={15} strokeWidth={2} />
                  </button>
                  <p className="text-center text-[11px] leading-relaxed text-ink/40">
                    Demo form only — not connected to a live enquiry system.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal className="md:col-span-2" delay={180}>
            <div className="flex h-full flex-col justify-center gap-6 rounded-2xl border border-white/10 bg-navy-panel p-8 md:p-10">
              <div>
                <p className="text-sm font-medium text-white/70">Prefer WhatsApp?</p>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-navy-deep transition-opacity hover:opacity-90"
                >
                  <MessageCircle size={17} strokeWidth={2} />
                  WhatsApp Us
                </a>
              </div>

              <div className="ledger-rule" />

              <div>
                <p className="text-sm font-medium text-white/70">Prefer to talk?</p>
                <a
                  href={BUSINESS.phoneHref}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:border-gold-light hover:text-gold-light"
                >
                  <Phone size={17} strokeWidth={2} />
                  Call Now
                </a>
                <p className="mt-3 text-center text-sm text-white/50">
                  {BUSINESS.phoneDisplay}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
