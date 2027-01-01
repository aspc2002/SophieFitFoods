"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { contactFormUrl, site } from "@/content/site";
import { validateContact, type ContactInput } from "@/lib/validation";
import { BotTrap, Field, FormMessage } from "./fields";
import { buttonClass } from "./ui";
import { formsConnected, useForm } from "./useForm";

export function ContactForm() {
  const { state, errors, message, onSubmit, clear } = useForm<ContactInput>({
    endpoint: "/api/contact",
    sheetUrl: contactFormUrl,
    read: (f) => ({ name: f.get("name"), email: f.get("email"), subject: f.get("subject"), message: f.get("message") }),
    validate: validateContact,
    notConnected: "Our contact form isn’t switched on yet, so your message has not been sent. Please email " + site.legal.contactEmail + " instead.",
  });
  const done = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === "done") done.current?.focus(); }, [state]);

  if (state === "done") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="rounded-lg bg-white p-8 outline-none sm:p-10">
        <h2 className="display text-3xl">Thank you!</h2>
        <p className="mt-4 text-lead">Your message has been sent. We’ll reply by email as soon as we can.</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Contact Sophie FitFoods" className="relative grid gap-5 rounded-lg bg-white p-6 shadow-card sm:p-9">
      {!formsConnected && !contactFormUrl && <p className="rounded-md bg-fats/25 px-4 py-3">This form isn’t switched on yet. Please email <a className="text-link break-words" href={`mailto:${site.legal.contactEmail}`}>{site.legal.contactEmail}</a> instead.</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" name="name" label="Name" autoComplete="name" maxLength={100} error={errors.name} onChange={() => clear("name")} />
        <Field id="c-email" name="email" type="email" inputMode="email" label="Email" autoComplete="email" maxLength={254} error={errors.email} onChange={() => clear("email")} />
      </div>
      <Field id="c-subject" name="subject" label="Subject" maxLength={150} error={errors.subject} onChange={() => clear("subject")} />
      <Field id="c-message" name="message" label="Message" multiline maxLength={4000} error={errors.message} onChange={() => clear("message")} />
      <BotTrap id="c-website" />
      <button type="submit" disabled={state === "sending"} className={buttonClass("dark", "w-full sm:w-auto sm:justify-self-start")}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <FormMessage>{message}</FormMessage>
      <p className="text-[0.9rem] text-ink-soft">
        We’ll use your details only to reply to you. Please don’t include private medical information. Read our{" "}
        <Link href="/privacy" className="text-link">privacy policy</Link>.
      </p>
    </form>
  );
}
