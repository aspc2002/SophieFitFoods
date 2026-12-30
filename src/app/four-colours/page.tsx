import { Photo } from "@/components/Photo";
import { PlateExplorer } from "@/components/PlateExplorer";
import { ButtonLink } from "@/components/ui";
import { colours, plateNote, type ColourKey } from "@/content/colours";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "The four-colour plate: carbs, vegetables, fats and protein | Sophie FitFoods",
  description: "A simple visual guide to a balanced diet for over 40s. See how carbohydrates, vegetables, healthy fats and protein work together on your plate.",
  path: "/four-colours",
});

const theme: Record<ColourKey, { band: string; pale: string; ink: string }> = {
  carbs: { band: "bg-carbs text-ink", pale: "bg-carbs-pale", ink: "text-carbs-ink" },
  vegetables: { band: "bg-vegetables text-white on-dark", pale: "bg-vegetables-pale", ink: "text-vegetables-ink" },
  fats: { band: "bg-fats text-ink", pale: "bg-fats-pale", ink: "text-fats-ink" },
  protein: { band: "bg-[#2a71ae] text-white on-dark", pale: "bg-protein-pale", ink: "text-protein-ink" },
};

export default function FourColoursPage() {
  return (
    <>
      <section className="bg-white pb-16 pt-8 lg:pb-24 lg:pt-12">
        <div className="wrap">
          <div className="mb-10 max-w-3xl lg:mx-auto lg:text-center">
            <h1 className="display text-hero">{"The four-\u2060colour plate."}</h1>
            <p className="mt-5 text-lead lg:mx-auto lg:max-w-[58ch]">
              Orange, green, yellow and blue. Four easy cues that help you understand what goes on your plate, and enjoy it.
            </p>
          </div>
          <PlateExplorer hrefBase="" heading="h2" />
          <p className="mt-12 max-w-[70ch] rounded-lg bg-cream-deep p-5 lg:mx-auto lg:p-6">{plateNote}</p>
        </div>
      </section>

      {colours.map((c) => {
        const t = theme[c.key];
        return (
          <section key={c.key} id={c.key} aria-labelledby={`${c.key}-title`} className={`${t.pale}`}>
            <div className={`${t.band} py-14 lg:py-20`}>
              <div className="wrap grid items-end gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
                <h2 id={`${c.key}-title`} className="display text-[clamp(2.2rem,1.2rem+3.6vw,4.3rem)]">
                  <span className="block font-serif text-[0.5em] font-medium normal-case italic tracking-normal">{c.colour} is for</span>
                  {c.name}
                </h2>
                <p className="text-[clamp(1.15rem,1.05rem+0.5vw,1.4rem)] font-medium leading-normal">{c.lead}</p>
              </div>
            </div>
            <div className="wrap py-14 lg:py-20">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 lg:gap-6">
                {c.foods.map((f) => (
                  <li key={f.name}>
                    <Photo name={f.photo} alt={f.alt} sizes="(min-width: 1024px) 290px, 50vw" className={`aspect-square w-full rounded-lg object-cover ${f.photo === "cottage-cheese-blackberries" ? "object-right" : ""}`} />
                    <h3 className="mt-3 font-serif text-xl font-semibold leading-snug">{f.name}</h3>
                    <p className="text-[0.975rem]">{f.note}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-14 columns-1 gap-14 md:columns-2 lg:mt-16">
                {c.sections.map((s) => (
                  <div key={s.title} className="mb-9 break-inside-avoid">
                    <h3 className="font-serif text-[1.5rem] font-semibold leading-snug">{s.title}</h3>
                    <p className="mt-2">{s.text}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-2 rounded-lg bg-white p-6 mt-9 sm:flex-row sm:gap-8 sm:p-8">
                <h3 className={`shrink-0 font-serif text-[1.4rem] font-semibold leading-snug ${t.ink}`}>Try this</h3>
                <p className="text-lead">{c.tip}</p>
              </div>
            </div>
          </section>
        );
      })}

      <section className="band bg-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Photo name="spiced-chicken-bowl" alt="Spiced grilled chicken strips on green salad leaves with half a lime" sizes="(min-width: 1024px) 600px, 95vw" className="aspect-[3/2] w-full rounded-lg object-cover" />
          <div>
            <h2 className="display text-title">Now put it on a plate.</h2>
            <p className="mt-5 max-w-[52ch] text-lead">Every recipe has a little plate that shows which colours are inside. Start with one that makes you hungry.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/recipes">Explore recipes</ButtonLink>
              <ButtonLink href="/#diet-planner" style="outline">Join the Diet Planner waitlist</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
