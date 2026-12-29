import Link from "next/link";
import { colourByKey } from "@/content/colours";
import { categoryLabels, formatMinutes, type Recipe } from "@/content/recipes";
import { Photo } from "./Photo";
import { PlateMark } from "./Plate";

export const coloursLabel = (r: Recipe) => `Contains ${r.colours.map((c) => colourByKey[c].name.toLowerCase()).join(", ")}`;

export function RecipeCard({ recipe: r, heading: H = "h3", sizes, priority }: {
  recipe: Recipe; heading?: "h2" | "h3"; sizes?: string; priority?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift focus-within:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Photo name={r.photo} alt={r.alt} priority={priority} sizes={sizes ?? "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
      </div>
      <PlateMark show={r.colours} title={coloursLabel(r)} className="relative -mt-8 mr-4 size-16 self-end drop-shadow-sm" />
      <div className="-mt-7 flex flex-1 flex-col px-5 pb-6">
        <p className="pr-20 text-[0.925rem] font-medium text-ink-soft">{categoryLabels[r.categories[0]]}</p>
        <H className="mt-2 font-serif text-[1.4rem] font-semibold leading-[1.2]">
          <Link href={`/recipes/${r.slug}`} className="after:absolute after:inset-0">{r.title}</Link>
        </H>
        <p className="mt-2 flex-1 text-[0.985rem] leading-relaxed">{r.description}</p>
        <p className="mt-4 flex items-center gap-2 text-[0.925rem] text-ink-soft">
          <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8" /><path d="M10 5.5V10l3 2" /></svg>
          <span>Prep {formatMinutes(r.prepMinutes)}{r.cookMinutes > 0 && `, cook ${formatMinutes(r.cookMinutes)}`}</span>
        </p>
      </div>
    </article>
  );
}
