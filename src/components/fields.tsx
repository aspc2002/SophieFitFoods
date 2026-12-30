"use client";

import { useEffect, useRef } from "react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

type Shared = { id: string; label: string; error?: string };
type Props = Shared &
  (({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>) | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>));

export function Field({ id, label, error, multiline, ...props }: Props) {
  const shared = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    "aria-required": true,
    className: "field",
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-semibold">{label}</label>
      {multiline ? (
        <textarea rows={6} {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)} {...shared} />
      ) : (
        <input {...(props as InputHTMLAttributes<HTMLInputElement>)} {...shared} />
      )}
      <FieldError id={id} error={error} />
    </div>
  );
}

export const FieldError = ({ id, error }: { id: string; error?: string }) =>
  error ? <p id={`${id}-error`} className="mt-1.5 text-[0.95rem] font-medium text-error">{error}</p> : null;

/** Hidden from people and screen readers. Only bots fill it in. */
export const BotTrap = ({ id }: { id: string }) => (
  <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
    <label htmlFor={id}>Leave this empty</label>
    <input id={id} name="website" type="text" tabIndex={-1} autoComplete="off" />
  </div>
);

/** Scrolls itself into view, so nobody on a small screen misses it. */
export function FormMessage({ children }: { children?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (children) box.current?.scrollIntoView({ block: "nearest" }); }, [children]);
  return (
    <div ref={box} role="alert" className="scroll-my-4">
      {children && <p className="rounded-md bg-[#fbeae6] px-4 py-3 font-medium text-error">{children}</p>}
    </div>
  );
}
