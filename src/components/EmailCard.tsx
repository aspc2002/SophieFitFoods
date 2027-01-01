"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { buttonClass } from "./ui";

/** Shown instead of the contact form while the form has nowhere to send messages. */
export function EmailCard() {
  const email = site.legal.contactEmail;
  const [copied, setCopied] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied("Copied. Now paste it into a new email.");
    } catch {
      setCopied("Your browser didn’t allow that. Please select the address above and copy it.");
    }
  }

  return (
    <section aria-labelledby="email-sophie" className="min-w-0 rounded-lg bg-white p-6 shadow-card sm:p-10">
      <h2 id="email-sophie" className="display text-3xl">Write to Sophie</h2>
      <p className="mt-4 text-lead">The button opens a new email to Sophie. If nothing opens, copy the address into your own email.</p>
      <p className="mt-6 select-all font-serif text-[clamp(1rem,0.5rem+2.6vw,1.6rem)] [overflow-wrap:anywhere] font-semibold">{email}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={`mailto:${email}?subject=${encodeURIComponent("Hello from your website")}`} className={buttonClass("dark")}>Email Sophie</a>
        <button type="button" onClick={copy} className={buttonClass("outline")}>Copy address</button>
      </div>
      <p role="status" className="mt-4 min-h-6">{copied}</p>
      <p className="text-[0.9rem] text-ink-soft">Please don’t include private medical information.</p>
    </section>
  );
}
