export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const LIMITS = {
  name: 80,
  email: 254,
  subject: 120,
  messageMin: 10,
  messageMax: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Checks presence, format and length before handing a message to the email provider. */
export function validateContact(values: ContactValues): ContactErrors {
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = "Enter your name";
  else if (name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters`;

  if (!email) errors.email = "Enter your email address";
  else if (email.length > LIMITS.email || !EMAIL_PATTERN.test(email)) errors.email = "Enter a valid email address";

  if (!subject) errors.subject = "Enter a subject";
  else if (subject.length > LIMITS.subject) errors.subject = `Keep the subject under ${LIMITS.subject} characters`;

  if (!message) errors.message = "Enter a message";
  else if (message.length < LIMITS.messageMin) errors.message = `Write at least ${LIMITS.messageMin} characters`;
  else if (message.length > LIMITS.messageMax) errors.message = `Keep the message under ${LIMITS.messageMax} characters`;

  return errors;
}
