"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { consent, waitlistSheetUrl } from "@/content/site";
import { validateNewsletter, type NewsletterInput } from "@/lib/validation";
import { SocialLinks } from "./SocialLinks";
import { BotTrap, Field, FieldError, FormMessage } from "./fields";
import { buttonClass } from "./ui";
import { formsConnected, useForm } from "./useForm";

/** Set once someone has really joined, so the pop-up stops inviting them. */
export const JOINED = "sff-waitlist-joined";

/** `inPopup` drops the card styling and gives the fields their own ids, as the homepage has both. */
export function NewsletterSignup({ inPopup = false }: { inPopup?: boolean }) {
  const id = inPopup ? "pop" : "nl";
  const { state, errors, message, result, onSubmit, clear } = useForm<NewsletterInput>({
    endpoint: "/api/newsletter",
    sheetUrl: waitlistSheetUrl,
    read: (f) => ({ firstName: f.get("firstName"), email: f.get("email"), consent: f.get("consent") === "on", consentVersion: consent.version, page: location.pathname }),
    validate: validateNewsletter,
    notConnected: "The waitlist isn’t open just yet, so your details have not been saved. Please come back soon.",
  });
  const done = useRef<HTMLDivElement>(null);
  useEffect(() => { 
    if (state !== "done") return;
    done.current?.focus();
    try { localStorage.setItem(JOINED, "1"); } catch {}
  }, [state]);

  if (state === "done") {
    return (
      <div ref={done} tabIndex={-1} role="status" className={`self-start rounded-lg bg-white text-ink outline-none ${inPopup ? "" : "p-8 sm:p-10"}`}>
        {result === "pending" ? (
          <>
            <h3 className="display text-3xl">Almost there!</h3>
            <p className="mt-4 text-lead">Please check your inbox and click the link in our email to confirm your place on the list. If you can’t see it, look in your spam folder.</p>
          </>
        ) : (
          <>
            <h3 className="display text-3xl">You’re on the list!</h3>
            <p className="mt-4 text-lead">Thank you for joining Sophie FitFoods. We’ll be in touch with the latest news about Sophie’s Diet Planner.</p>
            <p className="mt-6 font-semibold">Follow Sophie while you wait:</p>
            <SocialLinks className="mt-3" />
          </>
        )}
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Join the waitlist" className={`relative grid content-start self-start rounded-lg bg-white text-ink ${inPopup ? "gap-4" : "gap-5 p-6 sm:p-9"}`}>
      {!formsConnected && !waitlistSheetUrl && (
        <p className="rounded-md bg-fats/25 px-4 py-3">The list opens very soon. You can look around now, and come back to sign up.</p>
      )}
      <Field id={`${id}-first-name`} name="firstName" label="First name" autoComplete="given-name" maxLength={60} error={errors.firstName} onChange={() => clear("firstName")} />
      <Field id={`${id}-email`} name="email" type="email" inputMode="email" label="Email address" autoComplete="email" maxLength={254} error={errors.email} onChange={() => clear("email")} />
      <div>
        <div className="flex items-start gap-3">
          <input
            id={`${id}-consent`} name="consent" type="checkbox" onChange={() => clear("consent")}
            aria-required aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
            className="mt-0.5 size-6 shrink-0 accent-vegetables"
          />
          <label htmlFor={`${id}-consent`} className="text-[0.95rem] leading-snug">{consent.text}</label>
        </div>
        <FieldError id={`${id}-consent`} error={errors.consent} />
      </div>
      <BotTrap id={`${id}-website`} />
      <button type="submit" disabled={state === "sending"} className={buttonClass("dark", "w-full")}>
        {state === "sending" ? "Joining…" : "Join the waitlist"}
      </button>
      <FormMessage>{message}</FormMessage>
      <p className="text-[0.9rem] text-ink-soft">
        We’ll only use your details to send these emails. Every email has an unsubscribe link. Read our{" "}
        <Link href="/privacy" className="text-link">privacy policy</Link>.
      </p>
    </form>
  );
}
