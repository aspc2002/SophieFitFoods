"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/$/, "");
/** A static copy of the site has no server, so forms need the address of one that does. */
export const formsConnected = !process.env.NEXT_PUBLIC_STATIC_EXPORT || Boolean(API_BASE);
const base = API_BASE || (process.env.NEXT_PUBLIC_BASE_PATH ?? "");

type State = "idle" | "sending" | "done";

interface Options<T> {
  endpoint: string;
  /** Send to this Google Apps Script link instead of the site's own server. */
  sheetUrl?: string;
  read: (form: FormData) => Record<string, unknown>;
  validate: (raw: Record<string, unknown>) => { errors: Partial<Record<keyof T, string>> };
  notConnected: string;
}

export function useForm<T>({ endpoint, sheetUrl, read, validate, notConnected }: Options<T>) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<string>();
  const opened = useRef(0);
  useEffect(() => { opened.current = performance.now(); }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = read(fd);

    const showErrors = (found: Partial<Record<keyof T, string>>) => {
      setErrors(found);
      const first = Object.keys(found)[0];
      if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return Boolean(first);
    };

    setMessage("");
    if (showErrors(validate(raw).errors)) return;
    if (!formsConnected && !sheetUrl) return setMessage(notConnected);

    setState("sending");
    try {
      const res = await fetch(sheetUrl || `${base}${endpoint}`, {
        method: "POST",
        // Apps Script can't answer the extra permission request browsers make before sending JSON to another site.
        headers: { "Content-Type": sheetUrl ? "text/plain;charset=utf-8" : "application/json" },
        body: JSON.stringify({ ...raw, website: fd.get("website"), elapsed: Math.round(performance.now() - opened.current) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.status) {
        setResult(data.status);
        setState("done");
        return;
      }
      if (data.errors) showErrors(data.errors);
      else setMessage(data.message ?? "Something went wrong. Please try again in a few minutes.");
    } catch {
      setMessage("We couldn’t reach the server. Please check your connection and try again.");
    }
    setState("idle");
  }

  const clear = (name: keyof T) => errors[name] && setErrors({ ...errors, [name]: undefined });
  return { state, errors, message, result, onSubmit, clear };
}
