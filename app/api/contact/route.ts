import nodemailer from "nodemailer";
import { normalizeDigits, validateContact, type ContactInput } from "@/lib/contact";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MIN_FILL_MS = 3000;
const attempts = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  attempts.set(key, recent);
  return recent.length > RATE_LIMIT;
}

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function smtpTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT ?? 465);
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

const autoReply = {
  fa: {
    subject: "پیام شما دریافت شد | نوویکس",
    body: (name: string) =>
      `${name} عزیز، سلام\n\nاز اینکه با نوویکس تماس گرفتید سپاس‌گزاریم. پیام شما دریافت شد و ظرف یک روز کاری با قدم‌های بعدی به شما پاسخ می‌دهیم.\n\nاگر در این فاصله نکته‌ای برای افزودن دارید، کافی است به همین ایمیل پاسخ دهید.\n\nبا احترام،\nتیم نوویکس`,
  },
  en: {
    subject: "We've received your message | NOVIX",
    body: (name: string) =>
      `Hello ${name},\n\nThank you for contacting NOVIX. We've received your message and will reply within one business day with the next steps.\n\nIf you'd like to add anything in the meantime, simply reply to this email.\n\nWarm regards,\nThe NOVIX team`,
  },
};

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const startedAt = Number(body.startedAt);
  const looksAutomated = text(body.website, 200) !== "" || !startedAt || Date.now() - startedAt < MIN_FILL_MS;
  if (looksAutomated) {
    return Response.json({ ok: true });
  }

  const input: ContactInput = {
    name: text(body.name, 120).trim(),
    email: text(body.email, 254).trim(),
    phone: normalizeDigits(text(body.phone, 40)).trim(),
    company: text(body.company, 80).trim(),
    service: text(body.service, 40),
    budget: text(body.budget, 80),
    message: text(body.message, 2000).trim(),
    consent: body.consent === true,
  };
  const locale = body.locale === "en" ? "en" : "fa";

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const transport = smtpTransport();
  if (!transport) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] SMTP not configured; submission received:", { ...input, locale });
      return Response.json({ ok: true });
    }
    console.error("[contact] SMTP is not configured");
    return Response.json({ ok: false }, { status: 503 });
  }

  const to = process.env.CONTACT_TO ?? process.env.SMTP_USER!;
  const from = process.env.CONTACT_FROM ?? process.env.SMTP_USER!;
  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ["Phone", input.phone || "—"],
    ["Company", input.company || "—"],
    ["Service", input.service || "—"],
    ["Budget", input.budget || "—"],
    ["Language", locale],
  ];

  try {
    await transport.sendMail({
      from,
      to,
      replyTo: input.email,
      subject: `New project enquiry — ${input.name}`,
      text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${input.message}`,
      html: `<table>${rows
        .map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(v)}</td></tr>`)
        .join("")}</table><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`,
    });

    const reply = autoReply[locale];
    await transport
      .sendMail({ from, to: input.email, subject: reply.subject, text: reply.body(input.name) })
      .catch((error) => console.warn("[contact] auto-reply failed", error));
  } catch (error) {
    console.error("[contact] sending failed", error);
    return Response.json({ ok: false }, { status: 502 });
  }

  return Response.json({ ok: true });
}
