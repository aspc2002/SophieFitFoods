import { Photo } from "@/components/Photo";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { ButtonLink } from "@/components/ui";
import { about } from "@/content/pages";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "About Sophie | Sophie FitFoods",
  description: "Meet Sophie and read about her relaxed, balanced approach to food, carbohydrates and healthy eating after 40.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="wrap grid items-center gap-10 pb-16 pt-6 md:grid-cols-[1fr_0.95fr] lg:gap-20 lg:pb-24 lg:pt-10">
        <div>
          <h1 className="display text-hero">{about.title}</h1>
          <p className="mt-7 max-w-[34ch] font-serif text-[clamp(1.3rem,1.1rem+0.9vw,1.75rem)] italic leading-[1.4]">{about.intro}</p>
        </div>
        <PortraitPlaceholder id="sophie-about" className="aspect-[4/5] w-full md:max-h-[42rem]" />
      </section>

      <section className="band bg-white">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          {about.sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-serif text-[2.1rem] font-semibold leading-tight">{s.title}</h2>
              <div className="prose-text mt-5 text-lead">{s.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <Photo name="roasted-carrots" alt="Whole roasted carrots in a black cast-iron pan" sizes="(min-width: 1024px) 50vw, 100vw" className="h-[60vw] max-h-[30rem] w-full object-cover lg:h-full lg:max-h-none" />
        <div className="px-[clamp(1.25rem,4vw,2.5rem)] py-16 lg:max-w-[40rem] lg:py-28 lg:pl-20">
          <h2 className="font-serif text-[2.1rem] font-semibold leading-tight">{about.after40.title}</h2>
          <div className="prose-text mt-5 text-lead">{about.after40.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <section className="band bg-carbs">
        <div className="wrap grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <h2 className="display text-title">{about.carbs.title}</h2>
          <div>
            <div className="prose-text text-lead">{about.carbs.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <ButtonLink href="/four-colours#carbs" className="mt-8">More about carbohydrates</ButtonLink>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap max-w-[52rem]">
          <h2 className="font-serif text-[2.1rem] font-semibold leading-tight">My story</h2>
          <div className="prose-text mt-5 text-lead">
            {(about.story.length ? about.story : [about.storyPending]).map((p) => <p key={p}>{p}</p>)}
          </div>
          <blockquote className="mt-14 border-t border-ink/20 pt-12">
            <p className="font-serif text-[clamp(1.6rem,1.2rem+2vw,2.6rem)] italic leading-[1.25]">{about.closing.text}</p>
            <footer className="mt-5 font-serif text-2xl font-semibold">{about.closing.signature}</footer>
          </blockquote>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/recipes">Explore recipes</ButtonLink>
            <ButtonLink href="/#diet-planner" style="outline">Join the Diet Planner list</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
