import Link from "next/link";
import { disclaimer } from "@/content/pages";
import { navigation, site } from "@/content/site";
import { CookieSettingsButton } from "./CookieConsent";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Cookie policy", href: "/cookies" },
  { label: "Legal and nutrition notice", href: "/legal" },
  { label: "Photo credits", href: "/photo-credits" },
];

export function Footer() {
  const link = "inline-block py-1.5 text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline";
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-[34ch] text-white/80">Balance over restriction. A simpler, happier way to eat well after 40.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-serif text-lg">Explore</h2>
          <ul className="mt-3">
            {navigation.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}
            <li><Link href="/#diet-planner" className={link}>Join the early-access list</Link></li>
          </ul>
        </nav>
        <nav aria-label="Legal">
          <h2 className="font-serif text-lg">The small print</h2>
          <ul className="mt-3">
            {legal.map((n) => <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>)}
            <CookieSettingsButton className={link} />
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-serif text-lg">Follow Sophie</h2>
          <SocialLinks />
        </div>
      </div>
      <div className="wrap">
      <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-sm text-white/75 md:flex-row md:justify-between md:gap-10">
        <p className="shrink-0">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="max-w-[75ch] md:text-right">{disclaimer.short}</p>
      </div>
      </div>
      <div className="flex h-2" aria-hidden="true">
        <span className="flex-1 bg-carbs" /><span className="flex-1 bg-vegetables" /><span className="flex-1 bg-fats" /><span className="flex-1 bg-protein" />
      </div>
    </footer>
  );
}
