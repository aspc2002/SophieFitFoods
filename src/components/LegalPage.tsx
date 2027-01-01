import Link from "next/link";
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

/** Who runs the site. Until business details are added in site.ts, it says plainly that there is no business yet. */
export function OwnerDetails() {
  const { ownerName, taxId, postalAddress, contactEmail } = site.legal;
  const rows = [["Owner", ownerName], ["Tax ID (NIF)", taxId], ["Address", postalAddress], ["Email", contactEmail]].filter(([, v]) => v);
  return (
    <>
      <p>{site.name} is a personal project run by Sophie, who lives in Spain. You can read more on the <Link href="/about" className="text-link">About page</Link>.</p>
      {!ownerName && <p>It isn’t a registered business, and nothing is sold on this website at the moment. We’ll add full business details here before anything goes on sale.</p>}
      {rows.length > 0 && <ul>{rows.map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul>}
    </>
  );
}

/** The ways to reach Sophie that really work today. */
export function HowToReachUs() {
  const email = site.legal.contactEmail;
  const links = site.social.filter((s) => s.url);
  return (
    <>
      {email && <>an email to <a className="text-link" href={`mailto:${email}`}>{email}</a>, or </>}
      a private message on{" "}
      {links.map((s, i) => (
        <span key={s.name}>{i > 0 && " or "}<a className="text-link" href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></span>
      ))}
    </>
  );
}
