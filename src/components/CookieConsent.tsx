"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "./ui";

/**
 * Cookie consent. The site sets no optional cookies unless NEXT_PUBLIC_GA_ID is filled in.
 * With it filled in, nothing loads until the visitor accepts, and refusing is just as easy.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = "sff-cookie-choice";
const OPEN = "sff-open-cookie-settings";

function loadAnalytics() {
  if (!GA_ID || document.getElementById("ga")) return;
  const s = document.createElement("script");
  s.id = "ga";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.append(s);
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // Google's tag expects the "arguments" object itself.
  // eslint-disable-next-line prefer-rest-params
  function gtag(..._args: unknown[]) { w.dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", GA_ID);
}

function clearAnalyticsCookies() {
  const host = location.hostname.replace(/^www\./, "");
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of ["", `;domain=${host}`, `;domain=.${host}`]) document.cookie = `${name}=;max-age=0;path=/${domain}`;
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const saved = localStorage.getItem(KEY);
    if (saved === "accepted") loadAnalytics();
    if (!saved) setOpen(true);
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    return () => window.removeEventListener(OPEN, show);
  }, []);

  if (!GA_ID || !open) return null;
  const choose = (choice: "accepted" | "refused") => {
    const before = localStorage.getItem(KEY);
    localStorage.setItem(KEY, choice);
    setOpen(false);
    if (choice === "accepted") loadAnalytics();
    else {
      clearAnalyticsCookies();
      if (before === "accepted") location.reload();
    }
  };
  return (
    <section aria-label="Cookie choices" className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-lg bg-white p-6 shadow-[0_12px_40px_rgb(41_45_42/0.22)]">
      <h2 className="font-serif text-xl">May we count your visit?</h2>
      <p className="mt-2 text-[0.95rem]">
        We’d like to use Google Analytics cookies to see which pages are helpful. They stay off unless you accept, and the site works the same either way.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button type="button" className={buttonClass("outline")} onClick={() => choose("refused")}>Refuse</button>
        <button type="button" className={buttonClass("outline")} onClick={() => choose("accepted")}>Accept</button>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return <li><button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN))}>Cookie settings</button></li>;
}
