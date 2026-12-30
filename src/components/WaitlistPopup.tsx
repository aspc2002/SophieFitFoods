"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { waitlistPopup as copy } from "@/content/site";
import { JOINED, NewsletterSignup } from "./NewsletterSignup";
import { Plate } from "./Plate";

/** Session storage empties when the site is closed, so the pop-up returns on the next visit. */
const CLOSED = "sff-waitlist-closed";

function skip() {
  try {
    return Boolean(sessionStorage.getItem(CLOSED) || localStorage.getItem(JOINED));
  } catch {
    return true; // Storage is blocked, so we couldn't remember a "no". Better not to ask on every page.
  }
}

/** Never interrupt someone who is typing, using the menu or answering the cookie question. */
const busy = () =>
  Boolean(document.activeElement?.matches("input, textarea, select") || document.querySelector('[aria-expanded="true"], [aria-label="Cookie choices"]'));

export function WaitlistPopup() {
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState(false);
  const allowed = !copy.notOn.includes(pathname);

  useEffect(() => {
    if (!allowed || skip()) return;
    let timer = window.setTimeout(function show() {
      if (skip()) return;
      if (busy()) timer = window.setTimeout(show, 3000);
      else setOpen(true);
    }, copy.delaySeconds * 1000);
    return () => window.clearTimeout(timer);
  }, [allowed, pathname]);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    title.current?.focus();
  }, [open]);

  const onClose = useCallback(() => {
    try { sessionStorage.setItem(CLOSED, "1"); } catch {}
    setOpen(false);
  }, []);
  const close = () => dialog.current?.close();

  if (!open) return null;
  return (
    <dialog
      ref={dialog} onClose={onClose} aria-labelledby="waitlist-title"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      className="waitlist m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[56rem] overflow-y-auto overscroll-contain rounded-xl bg-white p-0 text-ink"
    >
      <div className="relative grid md:grid-cols-[1fr_1.1fr]">
        <button type="button" onClick={close} aria-label="Close" className="absolute right-2 top-2 z-10 grid size-11 place-items-center rounded-md hover:bg-ink/10">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <div className="relative overflow-hidden bg-carbs p-6 pr-14 sm:p-9 sm:pr-14 md:pb-72 md:pr-9">
          <h2 ref={title} id="waitlist-title" tabIndex={-1} className="font-serif text-[clamp(1.6rem,1.2rem+1.8vw,2.3rem)] font-semibold leading-[1.12] outline-none">{copy.title}</h2>
          <Plate id="waitlist" decorative className="absolute -bottom-36 -right-16 hidden w-[25rem] md:block" />
        </div>
        <div className="grid content-center gap-5 p-6 sm:p-9 md:pt-14">
          <p className="text-lead">{copy.text}</p>
          <NewsletterSignup inPopup />
          <button type="button" onClick={close} className="text-link mx-auto min-h-11 px-3">Close and look around</button>
        </div>
      </div>
    </dialog>
  );
}
