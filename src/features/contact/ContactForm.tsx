import { useEffect, useRef } from "react";
import { Mail, Send } from "lucide-react";
import { relay } from "@lucasmarkes/hairline";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { HairlineFigure } from "@/components/HairlineFigure";
import { Button } from "@/components/ui/button";
import { profile } from "@/config/profile";
import { TRAP_FIELD, useContactForm } from "./useContactForm";
import { LIMITS, type ContactField, type ContactValues } from "./validation";

/** Carries what the visitor typed into their own mail app when the form cannot deliver it. */
const mailtoDraft = ({ subject, message }: ContactValues) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

export function ContactForm() {
  const { values, errors, status, handleChange, handleBlur, handleSubmit, reset } = useContactForm();
  const sending = status === "sending";
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
    if (status === "idle" && restoreFocus.current) {
      restoreFocus.current = false;
      formRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus();
    }
  }, [status]);

  const field = (name: ContactField) => ({
    htmlName: name,
    value: values[name],
    onChange: (value: string) => handleChange(name, value),
    status: errors[name] ? { type: "error" as const, message: errors[name] } : undefined,
    statusVariant: "detached" as const,
    isRequired: true,
    isReadOnly: sending,
  });

  if (status === "sent") {
    return (
      <div className="contact-form-panel">
        <div ref={successRef} tabIndex={-1} className="contact-success" aria-labelledby="contact-success-title">
          <HairlineFigure figure={relay} label="A message path branching from one point" className="hairline-figure" />
          <h3 id="contact-success-title" className="display-type text-3xl leading-tight">{"Message sent. Thank you, I'll get back to you soon."}</h3>
          <Button variant="secondary" label="Send another message" onClick={() => { restoreFocus.current = true; reset(); }} />
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form-panel">
      <form ref={formRef} noValidate onSubmit={handleSubmit} onBlur={handleBlur} aria-label="Send a message" aria-busy={sending} className="contact-form">
        <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
          <input name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <TextInput label="Full name" autoComplete="name" placeholder="Jane Doe" {...field("name")} />
        <TextInput label="Email" type="email" autoComplete="email" placeholder="jane@company.com" {...field("email")} />
        <div className="contact-form-wide">
          <TextInput label="Subject" autoComplete="off" placeholder="Frontend role on your team" {...field("subject")} />
        </div>
        <div className="contact-form-wide">
          <TextArea label="Message" rows={5} maxLength={LIMITS.messageMax} placeholder="What are you building, and where could I help?" {...field("message")} />
        </div>

        {(status === "failed" || status === "unconfirmed") && (
          <div role="alert" className="contact-failure contact-form-wide">
            <p>
              {status === "failed"
                ? "The message could not be sent. Your text is still here, so you can try again or email "
                : "Delivery could not be confirmed. Before sending again, you may prefer to email "}
              <a href={`mailto:${profile.email}`} className="detail-link">{profile.email}</a>.
            </p>
            <Button variant="secondary" size="sm" label="Open in email app" icon={<Mail aria-hidden />} href={mailtoDraft(values)} />
          </div>
        )}

        <div className="contact-form-wide grid">
          <Button type="submit" size="lg" label="Send message" icon={<Send aria-hidden />} isLoading={sending} className="contact-submit" />
        </div>
      </form>
    </div>
  );
}
