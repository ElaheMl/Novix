export const contactFields = ["name", "email", "phone", "company", "service", "budget", "message", "consent"] as const;
export type ContactField = (typeof contactFields)[number];

export type ContactErrorCode = "required" | "name" | "email" | "phone" | "messageShort" | "messageLong" | "consent";

export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  consent: boolean;
}

export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = normalizeDigits(input.phone).replace(/[\s()-]/g, "");
  const message = input.message.trim();

  if (!name) errors.name = "required";
  else if (name.length < 2 || name.length > 80) errors.name = "name";

  if (!email) errors.email = "required";
  else if (!EMAIL_PATTERN.test(email) || email.length > 254) errors.email = "email";

  if (phone && !/^\+?\d{7,15}$/.test(phone)) errors.phone = "phone";

  if (!message) errors.message = "required";
  else if (message.length < 20) errors.message = "messageShort";
  else if (message.length > 2000) errors.message = "messageLong";

  if (!input.consent) errors.consent = "consent";

  return errors;
}
