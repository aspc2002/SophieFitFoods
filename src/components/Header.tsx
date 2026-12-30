"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, plannerLink } from "@/content/site";
import { Logo } from "./Logo";
import { buttonClass } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-cream/95 shadow-[0_1px_0_rgb(41_45_42/0.1)] backdrop-blur-sm" : "bg-cream"
      }`}
    >
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined} className="nav-link">
              {item.label}
            </Link>
          ))}
          <Link href={plannerLink.href} className={buttonClass("dark", "!min-h-11 !px-5 !py-2")}>{plannerLink.label}</Link>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-2 grid size-12 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "top-[7px] rotate-45" : "top-0.5"}`} />
            <span className={`absolute left-0 h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "top-[7px] -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>
      <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-cream lg:hidden">
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col pb-8 pt-4">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="border-b border-ink/10 py-4 font-serif text-[1.75rem] leading-tight aria-[current=page]:italic"
            >
              {item.label}
            </Link>
          ))}
          <Link href={plannerLink.href} onClick={() => setOpen(false)} className={buttonClass("dark", "mt-8 w-full")}>
            Join the Diet Planner waitlist
          </Link>
        </nav>
      </div>
    </header>
  );
}
