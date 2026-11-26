"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";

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
      // Honeypot field; must stay empty for submission to proceed.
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

  if (status === "success") {
    return (
      <motion.div
        initial={prefersReduced ? {} : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
        className="border border-brass-300/40 bg-parchment-50/70 p-8 md:p-10"
      >
        <p className="caps-sm text-brass-300">{t("title")}</p>
        <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] text-ink-900">
          <em className="italic">{t("successTitle")}</em>
        </h2>
        <p className="mt-6 max-w-[48ch] font-serif text-[1.05rem] leading-[1.75] text-ink-900/85">
          {t("successBody")}
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      initial={prefersReduced ? {} : { opacity: 0, y: 24 }}
      whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0, margin: "0px 0px 9999px 0px" }}
      transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
      onSubmit={onSubmit}
      noValidate
      className="relative"
    >
      <p className="caps-sm text-brass-300">{t("title")}</p>
      <p className="mt-4 max-w-[48ch] font-serif text-[1rem] leading-[1.7] text-ink-900/70">
        {t("subtitle")}
      </p>

      {/* Honeypot — kept visually hidden but present in the DOM. */}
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

      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
        <Field
          id="name"
          name="name"
          label={t("nameLabel")}
          autoComplete="name"
          error={fieldErrors.name}
          required
        />
        <Field
          id="email"
          name="email"
          type="email"
          label={t("emailLabel")}
          autoComplete="email"
          error={fieldErrors.email}
          required
        />
        <Field
          id="phone"
          name="phone"
          type="tel"
          label={t("phoneLabel")}
          autoComplete="tel"
        />
        <Field
          id="subject"
          name="subject"
          label={t("subjectLabel")}
          error={fieldErrors.subject}
          required
        />
      </div>
      <div className="mt-8">
        <Field
          id="message"
          name="message"
          label={t("messageLabel")}
          multiline
          error={fieldErrors.message}
          required
        />
      </div>

      <label className="mt-8 flex cursor-pointer items-start gap-3 font-serif text-[0.95rem] leading-[1.6] text-ink-900/75">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-[0.3em] h-4 w-4 cursor-pointer appearance-none border border-brass-300/60 bg-parchment-50 checked:border-brass-300 checked:bg-brass-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-brass-300 focus-visible:ring-offset-2 focus-visible:ring-offset-parchment-100"
          required
        />
        <span>{t("consent")}</span>
      </label>

      <div className="mt-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
        <button
          type="submit"
          disabled={status === "submitting" || !consent}
          className="caps group relative inline-flex items-center gap-4 border border-ink-900 bg-ink-900 px-8 py-4 text-parchment-100 transition-colors duration-500 ease-quill hover:bg-ink-800 focus:outline-none focus-visible:ring-1 focus-visible:ring-brass-300 focus-visible:ring-offset-2 focus-visible:ring-offset-parchment-100 disabled:cursor-not-allowed disabled:border-ink-900/40 disabled:bg-ink-900/40"
        >
          <span>{status === "submitting" ? t("sending") : t("submit")}</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-500 ease-quill group-hover:translate-x-1 group-disabled:translate-x-0"
          >
            →
          </span>
        </button>

        {status === "error" && (
          <div className="font-serif text-[0.95rem] leading-[1.5] text-ink-900/85">
            <strong className="block font-display text-[1.05rem] italic text-ink-900">
              {t("errorTitle")}
            </strong>
            <span>{t("errorBody")}</span>
          </div>
        )}
      </div>
    </motion.form>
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
  const sharedClasses =
    "block w-full border-0 border-b border-brass-300/40 bg-transparent px-0 py-2 font-serif text-[1.05rem] text-ink-900 placeholder-transparent transition-colors duration-500 ease-quill focus:border-ink-900 focus:outline-none";

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="caps-sm block text-ink-900/60"
      >
        {label}
        {required && <span className="ml-1 text-brass-300">·</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={6}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`mt-3 resize-none ${sharedClasses}`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`mt-3 ${sharedClasses}`}
        />
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-2 font-serif text-[0.9rem] italic text-ink-900/80"
        >
          {error}
        </p>
      )}
    </div>
  );
}
