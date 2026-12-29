import { useState, type FormEvent } from "react";
import { sendContactMessage } from "./sendContactMessage";
import { validateContact, type ContactErrors, type ContactValues } from "./validation";

export type SubmitStatus = "idle" | "sending" | "sent" | "failed";

const EMPTY: ContactValues = { name: "", email: "", subject: "", message: "" };

export function useContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleChange = (name: keyof ContactValues, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus((current) => (current === "sending" ? current : "idle"));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const honeypot = form.elements.namedItem("company");
    if (honeypot instanceof HTMLInputElement && honeypot.value) {
      setValues(EMPTY);
      setStatus("sent");
      return;
    }
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await sendContactMessage(values);
      setValues(EMPTY);
      setStatus("sent");
    } catch {
      // Provider failures can include request details; keep those out of the browser console.
      setStatus("failed");
    }
  };

  return { values, errors, status, handleChange, handleSubmit };
}
