import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  dark: "bg-ink text-white hover:bg-vegetables-ink",
  outline: "border border-ink/70 text-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-cream-deep",
};
const base =
  "inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 text-center text-[0.8125rem] font-semibold uppercase leading-tight tracking-[0.07em] transition duration-200 active:translate-y-px disabled:cursor-wait disabled:opacity-70";

export type ButtonStyle = keyof typeof styles;

export const buttonClass = (style: ButtonStyle = "dark", extra = "") => `${base} ${styles[style]} ${extra}`;

export function ButtonLink({ href, style, className, children }: { href: string; style?: ButtonStyle; className?: string; children: ReactNode }) {
  return <Link href={href} className={buttonClass(style, className)}>{children}</Link>;
}

export function SectionHeading({ title, children, as: Tag = "h2", className = "", id }: {
  title: string; children?: ReactNode; as?: "h1" | "h2"; className?: string; id?: string;
}) {
  return (
    <div className={className}>
      <Tag id={id} className="display text-title">{title}</Tag>
      {children && <div className="mt-5 max-w-[60ch] text-lead">{children}</div>}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
