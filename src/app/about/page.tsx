import { Photo } from "@/components/Photo";
import { SocialLinks } from "@/components/SocialLinks";
import { ButtonLink } from "@/components/ui";
import { about } from "@/content/pages";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "About Sophie | Sophie FitFoods",
  description: "Meet Sophie, a French health coach in Spain, and read her story and her balanced approach to food, carbohydrates and eating well after 40.",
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
        <Photo name="sophie" priority alt="Sophie, smiling gently, with long wavy brown hair and a mustard top, in a wooden kitchen" sizes="(min-width: 30rem) 30rem, 100vw" className="aspect-[4/5] w-full max-w-[30rem] rounded-lg object-cover object-top md:justify-self-end" />
      </section>

      <section className="band bg-white">
        <div className="wrap grid gap-6 lg:grid-cols-[0.6fr_1fr] lg:gap-20">
          <h2 className="display text-title">{about.story.title}</h2>
          <div className="prose-text max-w-[62ch] text-lead">{about.story.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </div>
      </section>

      <section className="on-dark band bg-vegetables text-white">
        <div className="wrap">
          <h2 className="display max-w-[18ch] text-title">{about.different.title}</h2>
          <p className="mt-7 max-w-[34ch] font-serif text-[clamp(1.4rem,1.1rem+1.2vw,2rem)] italic leading-[1.35]">{about.different.lead}</p>
          <div className="mt-9 gap-16 text-lead lg:columns-2">
            {about.different.paragraphs.map((p) => <p key={p} className="mb-5 break-inside-avoid">{p}</p>)}
          </div>
          <p className="mt-4 max-w-[60ch] border-t border-white/35 pt-6 text-lead font-semibold">{about.different.closing}</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          {about.sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-serif text-[2.1rem] font-semibold leading-tight">{s.title}</h2>
              <div className="prose-text mt-5 text-lead">{s.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid bg-white lg:grid-cols-2">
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
          <blockquote>
            <p className="font-serif text-[clamp(1.6rem,1.2rem+2vw,2.6rem)] italic leading-[1.25]">{about.closing.text}</p>
            <footer className="mt-5 font-serif text-2xl font-semibold">{about.closing.signature}</footer>
          </blockquote>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/recipes">Explore recipes</ButtonLink>
            <ButtonLink href="/#diet-planner" style="outline">Join the Diet Planner waitlist</ButtonLink>
          </div>
          <h2 className="mt-12 border-t border-ink/20 pt-8 font-serif text-[1.45rem] font-semibold">Follow me on social media</h2>
          <SocialLinks className="mt-4" />
        </div>
      </section>
    </>
  );
}
