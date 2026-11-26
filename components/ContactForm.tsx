"use client";

import { useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import { GoldRule } from "./GoldRule";
import { Reveal } from "./Reveal";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const tErrors = useTranslations("contact.errors");
  const locale = useLocale();
  const prefersReduced = useReducedMotion();

  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(true);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      subject: String(data.get("subject") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
      locale,
      website: String(data.get("website") ?? ""),
    };

    const errors: Record<string, string> = {};
    if (!payload.name) errors.name = tErrors("nameRequired");
    if (!payload.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payload.email))
      errors.email = tErrors("emailRequired");
    if (!payload.subject) errors.subject = tErrors("subjectRequired");
    if (!payload.message) errors.message = tErrors("messageRequired");
    else if (payload.message.length < 10)
      errors.message = tErrors("messageShort");

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      className="relative bg-bone-200 text-ink-900"
      data-ground="bone"
    >
      <div className="relative mx-auto max-w-edition px-6 py-24 md:px-10 md:py-32">
        <div className="grid grid-cols-1 gap-y-14 md:grid-cols-12 md:gap-x-10">
          <aside className="md:col-span-4">
            <p className="caps-sm text-gold-400">N° 06</p>
            <GoldRule className="mt-3 w-16" />
            <Reveal
              as="h2"
              className="mt-6 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] tracking-[-0.015em] text-ink-900"
            >
              <em className="italic">{t("title")}</em>
            </Reveal>
            <Reveal
              as="p"
              delay={0.08}
              className="mt-6 max-w-[42ch] font-serif text-[1rem] leading-[1.7] text-ink-900/80"
            >
              {t("subtitle")}
            </Reveal>
          </aside>

          <div className="md:col-span-8">
            {status === "success" ? (
              <motion.div
                initial={prefersReduced ? {} : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
                className="relative pt-6"
              >
                <GoldRule className="mb-8" />
                <p className="caps-sm text-gold-400">
                  {t("title")}
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] tracking-[-0.01em] text-ink-900">
                  <em className="italic">{t("successTitle")}</em>
                </h3>
                <p className="mt-6 max-w-[52ch] font-serif text-[1.05rem] leading-[1.75] text-ink-900/85">
                  {t("successBody")}
                </p>
              </motion.div>
            ) : (
              <motion.form
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: prefersReduced ? 0 : 0.07,
                      delayChildren: prefersReduced ? 0 : 0.05,
                    },
                  },
                }}
                onSubmit={onSubmit}
                noValidate
                className="relative"
              >
                {/* Honeypot */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "-9999px",
                    width: 1,
                    height: 1,
                    overflow: "hidden",
                  }}
                >
                  <label>
                    Leave this field empty
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
                  <FieldItem prefersReduced={prefersReduced}>
                    <Field
                      id="name"
                      name="name"
                      label={t("nameLabel")}
                      autoComplete="name"
                      error={fieldErrors.name}
                      required
                    />
                  </FieldItem>
                  <FieldItem prefersReduced={prefersReduced}>
                    <Field
                      id="email"
                      name="email"
                      type="email"
                      label={t("emailLabel")}
                      autoComplete="email"
                      error={fieldErrors.email}
                      required
                    />
                  </FieldItem>
                  <FieldItem prefersReduced={prefersReduced}>
                    <Field
                      id="phone"
                      name="phone"
                      type="tel"
                      label={t("phoneLabel")}
                      autoComplete="tel"
                    />
                  </FieldItem>
                  <FieldItem prefersReduced={prefersReduced}>
                    <Field
                      id="subject"
                      name="subject"
                      label={t("subjectLabel")}
                      error={fieldErrors.subject}
                      required
                    />
                  </FieldItem>
                </div>
                <FieldItem prefersReduced={prefersReduced} className="mt-10 block">
                  <Field
                    id="message"
                    name="message"
                    label={t("messageLabel")}
                    multiline
                    error={fieldErrors.message}
                    required
                  />
                </FieldItem>

                <motion.label
                  variants={{
                    hidden: prefersReduced
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 14, filter: "blur(3px)" },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] },
                    },
                  }}
                  className="mt-10 flex cursor-pointer items-start gap-3 font-serif text-[0.95rem] leading-[1.55] text-ink-900/80"
                >
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-[0.35em] h-4 w-4 cursor-pointer appearance-none border border-gold-400/70 bg-bone-100 checked:border-gold-300 checked:bg-gold-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-bone-200"
                    required
                  />
                  <span>{t("consent")}</span>
                </motion.label>

                <motion.div
                  variants={{
                    hidden: prefersReduced
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 16, filter: "blur(4px)" },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: { duration: 1, ease: [0.19, 1, 0.22, 1] },
                    },
                  }}
                  className="mt-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10"
                >
                  <button
                    type="submit"
                    disabled={status === "submitting" || !consent}
                    className="caps-lg group relative inline-flex items-center gap-4 bg-ink-900 px-9 py-4 text-bone-100 transition-colors duration-500 ease-quill hover:bg-ink-800 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-bone-200 disabled:cursor-not-allowed disabled:bg-ink-900/45"
                  >
                    <span>
                      {status === "submitting" ? t("sending") : t("submit")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1.5"
                    >
                      →
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 -bottom-[3px] h-px bg-gold-300"
                    />
                  </button>

                  {status === "error" && (
                    <div className="font-serif text-[0.95rem] leading-[1.55] text-ink-900/90">
                      <strong className="block font-display text-[1.05rem] italic text-ink-900">
                        {t("errorTitle")}
                      </strong>
                      <span>{t("errorBody")}</span>
                    </div>
                  )}
                </motion.div>
              </motion.form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldItem({
  children,
  prefersReduced,
  className,
}: {
  children: ReactNode;
  prefersReduced: boolean | null;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: prefersReduced
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 18, filter: "blur(4px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.9, ease: [0.19, 1, 0.22, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type FieldProps = {
  id: string;
  name: string;
  label: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
  required?: boolean;
  error?: string;
};

function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  multiline,
  required,
  error,
}: FieldProps) {
  const shared =
    "peer block w-full border-0 border-b border-ink-900/25 bg-transparent px-0 py-3 font-serif text-[1.05rem] leading-[1.6] text-ink-900 placeholder-transparent transition-colors duration-500 ease-quill focus:outline-none";

  return (
    <div className="group relative pt-6">
      <label
        htmlFor={id}
        className="caps-sm absolute left-0 top-0 block text-ink-900/60 transition-all duration-500 ease-quill group-focus-within:-translate-y-0.5 group-focus-within:text-gold-400"
      >
        {label}
        {required && <span aria-hidden="true" className="ml-1 text-gold-400">*</span>}
      </label>
      <div className="relative">
        {multiline ? (
          <textarea
            id={id}
            name={name}
            rows={6}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={`${shared} resize-none`}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={shared}
          />
        )}
        {/* Gold underline that draws in on focus */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold-300 transition-transform duration-500 ease-quill peer-focus:scale-x-100"
        />
      </div>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 font-serif text-[0.85rem] italic text-gold-500"
        >
          {error}
        </p>
      )}
    </div>
  );
}
