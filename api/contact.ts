import { validateContact, type ContactValues } from "../src/features/contact/validation.js";

/** Fixed on the server, so a request can never choose who receives the email. */
const RECIPIENT = "manurwr15@gmail.com";
/** Resend's test sender. It delivers only to the address that owns the Resend account. */
const DEFAULT_SENDER = "Portfolio contact <onboarding@resend.dev>";
const MAX_BODY_CHARS = 10_000;
const PROVIDER_TIMEOUT_MS = 10_000;

const reply = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, { status });

/** Name, email and subject end up in mail headers, so they are kept to one line. */
const singleLine = (value: string) => value.replace(/[\r\n\t]+/g, " ").trim();

const isFromAnotherSite = (request: Request) => {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== request.headers.get("host");
  } catch {
    return true;
  }
};

async function readValues(request: Request): Promise<ContactValues | null> {
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) return null;
    const { name, email, subject, message } = JSON.parse(text) as Record<string, unknown>;
    if (typeof name !== "string" || typeof email !== "string" || typeof subject !== "string" || typeof message !== "string") return null;
    return { name: singleLine(name), email: singleLine(email), subject: singleLine(subject), message: message.trim() };
  } catch {
    return null;
  }
}

/** POST /api/contact: validates a contact request and emails it through Resend. */
export async function POST(request: Request): Promise<Response> {
  if (isFromAnotherSite(request)) return reply(403, "Forbidden");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, "Send JSON");

  const values = await readValues(request);
  if (!values || Object.keys(validateContact(values)).length) return reply(400, "Invalid message");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return reply(503, "Email delivery is not configured");
  }

  const { name, email, subject, message } = values;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_SENDER,
        to: [RECIPIENT],
        reply_to: email,
        subject: `Portfolio: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
    });
    if (response.ok) return reply(200);
    // The status is enough to diagnose; the body can repeat what the visitor typed.
    console.error(`Resend rejected the message with status ${response.status}`);
    return reply(502, "The email provider rejected the message");
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    console.error(timedOut ? "Resend timed out" : "Resend could not be reached");
    return reply(timedOut ? 504 : 502, "The email provider did not respond");
  }
}
