import { emailConfig } from "@/config/email";
import type { ContactValues } from "./validation";

/** Sends a contact request through the configured EmailJS template. */
export async function sendContactMessage(values: ContactValues): Promise<void> {
  const { serviceId, templateId, publicKey } = emailConfig;
  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS is not configured");
  }

  // Loaded on first send so visitors who never use the form do not download it.
  const { default: emailjs } = await import("emailjs-com");
  await emailjs.send(serviceId, templateId, {
    name: values.name.trim(),
    email: values.email.trim(),
    from_name: values.name.trim(),
    reply_to: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  }, publicKey);
}
