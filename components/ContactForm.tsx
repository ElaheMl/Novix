"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import type { Dictionary, Locale } from "@/content/types";
import { validateContact, type ContactErrors, type ContactField, type ContactInput } from "@/lib/contact";
import { withBasePath } from "@/lib/paths";
import { SELECT_SERVICE_EVENT } from "@/lib/scroll";
import { ArrowIcon } from "./Icon";

interface Props {
  locale: Locale;
  form: Dictionary["contact"]["form"];
  services: { id: string; title: string }[];
  requiredLabel: string;
}

type Status = "idle" | "invalid" | "sending" | "success" | "failure" | "rateLimited";

const emptyInput: ContactInput = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  consent: false,
};

const fieldOrder: ContactField[] = ["name", "email", "phone", "company", "service", "budget", "message", "consent"];

function openMailClient(values: ContactInput, locale: Locale) {
  const lines = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Phone: ${values.phone}` : "",
    values.company ? `Company: ${values.company}` : "",
    values.service ? `Service: ${values.service}` : "",
    values.budget ? `Budget: ${values.budget}` : "",
    `Language: ${locale}`,
    "",
    values.message,
  ].filter(Boolean);

  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`NOVIX enquiry — ${values.name}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

export function ContactForm({ locale, form, services, requiredLabel }: Props) {
  const [values, setValues] = useState<ContactInput>(emptyInput);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onSelect(event: Event) {
      const id = (event as CustomEvent<string>).detail;
      setValues((current) => ({ ...current, service: id }));
    }
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, []);

  function update<K extends keyof ContactInput>(key: K, value: ContactInput[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key as ContactField]) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  }

  function validateField(field: ContactField) {
    const fieldError = validateContact(values)[field];
    setErrors((current) => ({ ...current, [field]: fieldError }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = fieldOrder.find((field) => found[field]);
    if (firstInvalid) {
      setStatus("invalid");
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const honeypot = (formRef.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
    try {
      const response = await fetch(withBasePath("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale, website: honeypot, startedAt: startedAt.current }),
      });
      if (response.ok) {
        setStatus("success");
        setValues(emptyInput);
      } else if (response.status === 404 || response.status === 405 || response.status === 501) {
        openMailClient(values, locale);
        setStatus("idle");
      } else {
        setStatus(response.status === 429 ? "rateLimited" : "failure");
      }
    } catch {
      try {
        openMailClient(values, locale);
        setStatus("idle");
      } catch {
        setStatus("failure");
      }
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const errorText = (field: ContactField) => {
    const code = errors[field];
    return code ? form.errors[code] : null;
  };

  const fieldProps = (field: ContactField) => ({
    id: `contact-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    onBlur: () => validateField(field),
  });

  const renderError = (field: ContactField) =>
    errorText(field) ? (
      <p id={`contact-${field}-error`} className="field-error">
        {errorText(field)}
      </p>
    ) : null;

  if (status === "success") {
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={statusRef}>
        <span className="form-success-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p>{form.success}</p>
      </div>
    );
  }

  const requiredMark = (
    <span className="required-mark" aria-hidden="true" title={requiredLabel}>
      *
    </span>
  );

  const fieldLine = <span className="field-line" aria-hidden="true" />;

  const renderChoices = (field: "service" | "budget", options: { value: string; label: string }[]) => (
    <fieldset className="field field-wide choice-field">
      <legend>{form[field]}</legend>
      <div className="choices">
        {[...options, { value: "not-sure", label: form.notSure }].map((option) => (
          <label key={option.value} className="choice">
            <input
              type="radio"
              name={field}
              value={option.value}
              checked={values[field] === option.value}
              onChange={() => update(field, option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <form ref={formRef} className="contact-form" noValidate onSubmit={onSubmit}>
      <div className="form-grid">
        <div className="field float-field">
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            required
            placeholder=" "
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
          />
          <label htmlFor="contact-name">
            {form.name} {requiredMark}
          </label>
          {fieldLine}
          {renderError("name")}
        </div>

        <div className="field float-field">
          <input
            {...fieldProps("email")}
            type="email"
            dir="ltr"
            autoComplete="email"
            inputMode="email"
            required
            placeholder=" "
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
          />
          <label htmlFor="contact-email">
            {form.email} {requiredMark}
          </label>
          {fieldLine}
          {renderError("email")}
        </div>

        <div className="field float-field">
          <input
            {...fieldProps("phone")}
            type="tel"
            dir="ltr"
            autoComplete="tel"
            inputMode="tel"
            placeholder=" "
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
          <label htmlFor="contact-phone">{form.phone}</label>
          {fieldLine}
          {renderError("phone")}
        </div>

        <div className="field float-field">
          <input
            {...fieldProps("company")}
            type="text"
            autoComplete="organization"
            maxLength={80}
            placeholder=" "
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
          />
          <label htmlFor="contact-company">{form.company}</label>
          {fieldLine}
        </div>

        {renderChoices(
          "service",
          services.map((service) => ({ value: service.id, label: service.title })),
        )}

        {renderChoices(
          "budget",
          form.budgetRanges.map((range) => ({ value: range, label: range })),
        )}

        <div className="field field-wide float-field">
          <textarea
            {...fieldProps("message")}
            rows={4}
            required
            maxLength={2000}
            placeholder={form.messagePlaceholder}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
          />
          <label htmlFor="contact-message">
            {form.message} {requiredMark}
          </label>
          {fieldLine}
          {renderError("message")}
        </div>

        <div className="field field-wide field-check">
          <input
            {...fieldProps("consent")}
            type="checkbox"
            required
            checked={values.consent}
            onChange={(e) => update("consent", e.target.checked)}
            onBlur={undefined}
          />
          <label htmlFor="contact-consent">
            {form.consentPrefix}
            <button type="button" className="text-link" data-open-dialog="privacy-dialog">
              {form.consentLink}
            </button>
            {form.consentSuffix}
          </label>
          {renderError("consent")}
        </div>

        <div className="honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="form-footer">
        <button type="submit" className="btn btn-gold btn-lg form-submit" disabled={status === "sending"}>
          {status === "sending" ? form.sending : form.submit}
          <ArrowIcon />
        </button>
        <div className="form-status" role="alert" tabIndex={-1} ref={statusRef}>
          {status === "invalid" && form.errors.summary}
          {status === "failure" && form.failure}
          {status === "rateLimited" && form.rateLimited}
        </div>
      </div>
    </form>
  );
}
