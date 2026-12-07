"use client";

import { ContactForm } from "@/registry/contact-form";

// functions can't be passed from a server component, hence this wrapper
export function ContactDemo() {
  return <ContactForm onSubmit={() => new Promise((resolve) => setTimeout(resolve, 600))} />;
}
