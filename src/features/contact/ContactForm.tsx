import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { profile } from "@/config/profile";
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
      <div className="space-y-2">
        <TextInput label="Full name" htmlName="name" autoComplete="name" isRequired isReadOnly={sending} value={values.name} onChange={(value) => handleChange("name", value)} status={errors.name ? { type: "error", message: errors.name } : undefined} />
      </div>

      <div className="space-y-2">
        <TextInput label="Email" htmlName="email" type="email" autoComplete="email" isRequired isReadOnly={sending} value={values.email} onChange={(value) => handleChange("email", value)} status={errors.email ? { type: "error", message: errors.email } : undefined} />
      </div>

      <div className="space-y-2">
        <TextInput label="Subject" htmlName="subject" autoComplete="off" isRequired isReadOnly={sending} value={values.subject} onChange={(value) => handleChange("subject", value)} status={errors.subject ? { type: "error", message: errors.subject } : undefined} />
      </div>

      <div className="space-y-2">
        <TextArea label="Message" htmlName="message" rows={5} isRequired isReadOnly={sending} value={values.message} onChange={(value) => handleChange("message", value)} placeholder="Tell me about your project or opportunity" status={errors.message ? { type: "error", message: errors.message } : undefined} />
      </div>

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
