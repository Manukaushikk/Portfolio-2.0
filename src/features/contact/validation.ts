export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates the required fields before handing a message to the email provider. */
export function validateContact({ name, email, subject, message }: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!name.trim()) errors.name = "Enter your name";
  if (!email.trim()) errors.email = "Enter your email address";
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter a valid email address";
  if (!subject.trim()) errors.subject = "Enter a subject";
  if (!message.trim()) errors.message = "Enter a message";
  return errors;
}
