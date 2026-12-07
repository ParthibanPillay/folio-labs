"use client";

import { useId, useState, type FormEvent } from "react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

export type ContactMessage = { name: string; email: string; message: string };

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", maxLength: 100 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "message", label: "Message", type: "textarea", autoComplete: "off", maxLength: 2000 },
] as const;

const fade = { initial: { opacity: 0, y: -4 }, animate: { opacity: 1, y: 0 } };

export function ContactForm({
  onSubmit,
  className,
}: {
  onSubmit: (data: ContactMessage) => void | Promise<void>;
  className?: string;
}) {
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const inputs = fields.map((f) => form.elements.namedItem(f.name) as HTMLInputElement);
    // trim first, so whitespace alone does not satisfy "required"
    inputs.forEach((input) => (input.value = input.value.trim()));

    const invalid = inputs.filter((input) => !input.validity.valid);
    setErrors(Object.fromEntries(invalid.map((i) => [i.name, i.validationMessage])));
    if (invalid.length) {
      setStatus("idle");
      invalid[0].focus();
      return;
    }

    setStatus("sending");
    try {
      await onSubmit(Object.fromEntries(new FormData(form)) as ContactMessage);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed"); // values stay in the form for a retry
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* noValidate: we show the browser's own messages inline instead of in bubbles */}
      <form noValidate onSubmit={submit} className={cn("space-y-4", className)}>
        {fields.map((field) => {
          const Control = field.type === "textarea" ? "textarea" : "input";
          const error = errors[field.name];
          return (
            <div key={field.name}>
              <label htmlFor={`${id}-${field.name}`} className="text-sm font-medium text-foreground">
                {field.label}
              </label>
              <Control
                id={`${id}-${field.name}`}
                name={field.name}
                type={field.type === "textarea" ? undefined : field.type}
                rows={field.type === "textarea" ? 4 : undefined}
                autoComplete={field.autoComplete}
                maxLength={field.maxLength}
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-${field.name}-error` : undefined}
                onChange={(e) => {
                  if (error && e.target.validity.valid) setErrors({ ...errors, [field.name]: "" });
                }}
                className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-base text-foreground pointer-coarse:min-h-11 sm:text-sm focus-visible:outline-2 focus-visible:outline-ring aria-invalid:border-destructive"
              />
              {error && (
                <motion.p {...fade} id={`${id}-${field.name}-error`} className="mt-1 text-sm text-destructive">
                  {error}
                </motion.p>
              )}
            </div>
          );
        })}

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-md bg-primary px-4 py-2 text-sm pointer-coarse:min-h-11 font-medium text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>

        {/* always mounted, so screen readers announce changes */}
        <div role="status" className="text-sm">
          {status === "sent" && (
            <motion.p {...fade} className="text-foreground">Thanks, your message was sent.</motion.p>
          )}
          {status === "failed" && (
            <motion.p {...fade} className="text-destructive">Your message was not sent. Please try again.</motion.p>
          )}
        </div>
      </form>
    </MotionConfig>
  );
}
