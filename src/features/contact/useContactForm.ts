import { useRef, useState, type FocusEvent, type FormEvent } from "react";
import { DeliveryUnconfirmedError } from "./DeliveryUnconfirmedError";
import { sendContactMessage } from "./sendContactMessage";
import { validateContact, type ContactErrors, type ContactField, type ContactValues } from "./validation";

export type SubmitStatus = "idle" | "sending" | "sent" | "failed" | "unconfirmed";

/** A field people never see; only scripts fill it. Named so autofill leaves it alone. */
export const TRAP_FIELD = "contact_trap";

const EMPTY: ContactValues = { name: "", email: "", subject: "", message: "" };

const isField = (name: string): name is ContactField => name in EMPTY;

export function useContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  // A ref, because a second submit can arrive before React re-renders.
  const inFlight = useRef(false);

  const handleChange = (name: ContactField, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    // Once a field shows an error, re-check it as the visitor types.
    setErrors((current) => (current[name] ? { ...current, [name]: validateContact(next)[name] } : current));
    setStatus((current) => (current === "sending" ? current : "idle"));
  };

  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    const { name, value } = event.target as unknown as HTMLInputElement;
    // Tabbing past an empty field is not a mistake yet; submit catches it.
    if (!name || !isField(name) || !value) return;
    setErrors((current) => ({ ...current, [name]: validateContact({ ...values, [name]: value })[name] }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;

    const form = event.currentTarget;
    const trap = form.elements.namedItem(TRAP_FIELD);
    if (trap instanceof HTMLInputElement && trap.value) {
      // Nothing is sent, so nothing is reported as sent.
      setStatus("failed");
      return;
    }
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    inFlight.current = true;
    setStatus("sending");
    try {
      await sendContactMessage(values);
      setValues(EMPTY);
      setStatus("sent");
    } catch (error) {
      // Provider failures can include request details; keep those out of the browser console.
      setStatus(error instanceof DeliveryUnconfirmedError ? "unconfirmed" : "failed");
    } finally {
      inFlight.current = false;
    }
  };

  const reset = () => setStatus("idle");

  return { values, errors, status, handleChange, handleBlur, handleSubmit, reset };
}
