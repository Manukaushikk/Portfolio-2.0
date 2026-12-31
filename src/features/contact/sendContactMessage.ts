import { DeliveryUnconfirmedError } from "./DeliveryUnconfirmedError";
import type { ContactValues } from "./validation";

export const SEND_TIMEOUT_MS = 20_000;

/** Sends a contact request to the site's own API, which holds the email credentials. */
export async function sendContactMessage(values: ContactValues): Promise<void> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: controller.signal,
    });
    if (response.status === 504) throw new DeliveryUnconfirmedError();
    if (!response.ok) throw new Error(`Contact request failed with status ${response.status}`);
  } catch (error) {
    if (controller.signal.aborted) throw new DeliveryUnconfirmedError();
    throw error;
  } finally {
    window.clearTimeout(timer);
  }
}
