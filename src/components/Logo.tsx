import Link from "next/link";
import { PlateMark } from "./Plate";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Sophie FitFoods, home">
      <PlateMark className="size-9 shrink-0" />
      <span className="whitespace-nowrap font-serif text-[1.35rem] font-semibold leading-none tracking-[-0.01em]">
        Sophie <span className="italic font-medium">FitFoods</span>
      </span>
    </Link>
  );
}
