import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/config/profile";
import { FormField } from "./FormField";
import { useContactForm } from "./useContactForm";

export function ContactForm() {
  const { values, errors, status, handleChange, handleSubmit } = useContactForm();
  const sending = status === "sending";

  return (
    <form noValidate onSubmit={handleSubmit} aria-label="Send a message" className="space-y-5">
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company">Company website</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <FormField id="name" label="Full name" error={errors.name}>
        {(control) => (
          <Input {...control} name="name" autoComplete="name" required readOnly={sending} value={values.name} onChange={handleChange} />
        )}
      </FormField>

      <FormField id="email" label="Email" error={errors.email}>
        {(control) => (
          <Input {...control} name="email" type="email" autoComplete="email" required readOnly={sending} value={values.email} onChange={handleChange} />
        )}
      </FormField>

      <FormField id="subject" label="Subject" error={errors.subject}>
        {(control) => (
          <Input {...control} name="subject" autoComplete="off" required readOnly={sending} value={values.subject} onChange={handleChange} />
        )}
      </FormField>

      <FormField id="message" label="Message" error={errors.message}>
        {(control) => (
          <Textarea {...control} name="message" rows={5} required readOnly={sending} value={values.message} onChange={handleChange} placeholder="Tell me about your project or opportunity" />
        )}
      </FormField>

      <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
        {sending ? <Loader2 aria-hidden className="motion-safe:animate-spin" /> : <Send aria-hidden />}
        {sending ? "Sending" : "Send message"}
      </Button>

      <p role="status" aria-live="polite" className="min-h-5 text-sm">
        {status === "sent" && "Message sent. Thank you, I'll get back to you soon."}
        {status === "failed" && (
          <span className="text-destructive">
            The message could not be sent. Try again, or email{" "}
            <a href={`mailto:${profile.email}`} className="underline">
              {profile.email}
            </a>
            .
          </span>
        )}
      </p>
    </form>
  );
}
