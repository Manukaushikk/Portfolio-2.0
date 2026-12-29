import { emailConfig } from "@/config/email";
import { DeliveryUnconfirmedError } from "./DeliveryUnconfirmedError";
import type { ContactValues } from "./validation";

export const SEND_TIMEOUT_MS = 20_000;

/** Name and subject can end up in mail headers, so they are kept to one line. */
const singleLine = (value: string) => value.replace(/[\r\n\t]+/g, " ").trim();

/** Sends a contact request through the configured EmailJS template. */
export async function sendContactMessage(values: ContactValues): Promise<void> {
  const { serviceId, templateId, publicKey } = emailConfig;
  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS is not configured");
  }

  // Loaded on first send so visitors who never use the form do not download it.
  const { default: emailjs } = await import("emailjs-com");
  const name = singleLine(values.name);
  const email = values.email.trim();
  const request = emailjs.send(serviceId, templateId, {
    name,
    email,
    from_name: name,
    reply_to: email,
    subject: singleLine(values.subject),
    message: values.message.trim(),
  }, publicKey);

  let timer: number | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => reject(new DeliveryUnconfirmedError()), SEND_TIMEOUT_MS);
  });
  try {
    await Promise.race([request, timeout]);
  } finally {
    window.clearTimeout(timer);
  }
}
