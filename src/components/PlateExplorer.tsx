"use client";

import Link from "next/link";
import { useState } from "react";
import { colours, type ColourKey } from "@/content/colours";
import { Plate } from "./Plate";

const colourText: Record<ColourKey, string> = {
  carbs: "text-carbs-ink", vegetables: "text-vegetables-ink", fats: "text-fats-ink", protein: "text-protein-ink",
};
const colourBg: Record<ColourKey, string> = {
  carbs: "bg-carbs", vegetables: "bg-vegetables", fats: "bg-fats", protein: "bg-protein",
};

/** Grid positions mirror each colour's place on the plate. */
const place: Record<ColourKey, string> = {
  carbs: "lg:col-start-1 lg:row-start-1 lg:text-right",
  vegetables: "lg:col-start-3 lg:row-start-1",
  fats: "lg:col-start-1 lg:row-start-2 lg:text-right",
  protein: "lg:col-start-3 lg:row-start-2",
};

export function PlateExplorer({ hrefBase = "/four-colours", heading: H = "h3" }: { hrefBase?: string; heading?: "h2" | "h3" }) {
  const [active, setActive] = useState<ColourKey | null>(null);
  const on = (key: ColourKey) => ({ onMouseEnter: () => setActive(key), onMouseLeave: () => setActive(null) });

  return (
    <div className="grid items-center gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-[1fr_minmax(0,36rem)_1fr] lg:grid-rows-2">
      <div className="sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <Plate
          id="explorer"
          active={active}
          className="mx-auto w-full max-w-[36rem]"
          wrap={(key, children) => {
            const c = colours.find((x) => x.key === key)!;
            return (
              <Link href={`${hrefBase}#${key}`} aria-label={`${c.name}: ${c.colour.toLowerCase()} section`} {...on(key)} onFocus={() => setActive(key)} onBlur={() => setActive(null)}>
                {children}
              </Link>
            );
          }}
        />
      </div>
      {colours.map((c) => (
        <div key={c.key} {...on(c.key)} className={`${place[c.key]} rounded-lg transition-opacity duration-300 ${active && active !== c.key ? "opacity-50" : ""}`}>
          <H className="font-serif text-[1.7rem] font-semibold leading-tight">
            <span className={`mr-2.5 inline-block size-4 rounded-full ${colourBg[c.key]} lg:hidden`} aria-hidden="true" />
            {c.name}
          </H>
          <p className="mt-2">{c.summary}</p>
          <p className={`mt-2 text-[0.975rem] font-medium ${colourText[c.key]}`}>{c.examples.join(", ")}</p>
        </div>
      ))}
    </div>
  );
}
