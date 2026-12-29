import type { ReactNode } from "react";
import { site } from "@/content/site";

export function LegalPage({ title, intro, children, dated = true }: { title: string; intro?: string; children: ReactNode; dated?: boolean }) {
  return (
    <div className="wrap pb-24 pt-8 lg:pt-12">
      <div className="max-w-[72ch]">
        <h1 className="font-serif text-[clamp(2.2rem,1.6rem+2.4vw,3.4rem)] font-semibold leading-tight">{title}</h1>
        {dated && <p className="mt-3 text-ink-soft">Last updated {site.legal.policiesUpdated}</p>}
        {intro && <p className="mt-6 text-lead">{intro}</p>}
        <div className="legal">{children}</div>
      </div>
    </div>
  );
}

/** Business details from site.ts. Missing ones are clearly marked rather than invented. */
export function OwnerDetails() {
  const { ownerName, taxId, postalAddress, contactEmail } = site.legal;
  const rows: [string, string, boolean][] = [
    ["Owner", ownerName, true],
    ["Tax ID (NIF)", taxId, false],
    ["Address", postalAddress, true],
    ["Email", contactEmail, true],
  ];
  const missing = rows.some(([, v, required]) => required && !v);
  return (
    <>
      <ul>
        <li>Trading name: {site.name}</li>
        {rows.map(([k, v, required]) => (v || required) && <li key={k}>{k}: {v || "to be added before launch"}</li>)}
      </ul>
      {missing && <p className="rounded-md bg-fats-pale px-4 py-3">This website is being prepared for launch. Full business details will appear here before any sign-ups open.</p>}
    </>
  );
}
