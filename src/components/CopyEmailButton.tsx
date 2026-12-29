import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

type CopyState = "idle" | "copied" | "unavailable";

/** Copies the configured public email address and announces the actual result. */
export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("unavailable");
    }
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => setState("idle"), 2400);
  };

  return (
    <div>
      <Button
        variant="secondary"
        size="sm"
        label="Copy email address"
        icon={state === "copied" ? <Check aria-hidden /> : <Copy aria-hidden />}
        onClick={copyEmail}
      >
        {state === "copied" ? "Copied" : "Copy email"}
      </Button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied" ? "Email address copied to clipboard" : state === "unavailable" ? "Clipboard unavailable. Use the email link." : ""}
      </span>
    </div>
  );
}
