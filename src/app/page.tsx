import { NewsletterSignup } from "@/components/NewsletterSignup";
import { Photo } from "@/components/Photo";
import { Plate } from "@/components/Plate";
import { PlateExplorer } from "@/components/PlateExplorer";
import { PortraitPlaceholder } from "@/components/PortraitPlaceholder";
import { RecipeCard } from "@/components/RecipeCard";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { plateNote } from "@/content/colours";
import { home } from "@/content/pages";
import { recipeBySlug } from "@/content/recipes";

export default function HomePage() {
  const { hero, intro, plate, carbs, counting, after40, recipes, sophie, planner } = home;
  const featured = recipes.featured.map((slug) => recipeBySlug(slug)!);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden lg:grid lg:min-h-[min(46rem,calc(100svh-4.5rem))] lg:grid-cols-2">
        <div className="mx-auto flex w-full max-w-[40rem] flex-col justify-center px-[clamp(1.25rem,4vw,2.5rem)] pb-12 pt-8 lg:mr-0 lg:py-16 lg:pr-24">
          <h1 className="display text-hero">{hero.title}</h1>
          <p className="mt-6 max-w-[52ch] text-lead">{hero.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/four-colours">Discover the four colours</ButtonLink>
            <ButtonLink href="/recipes" style="outline">Explore recipes</ButtonLink>
          </div>
        </div>
        <div className="relative h-[70vw] max-h-[34rem] lg:h-auto lg:max-h-none">
          <Photo name="hero-salmon-chickpea-bowl" priority sizes="(min-width: 1024px) 75vw, 105vw"
            alt="A bowl of smoked salmon, chickpeas, baby spinach and creamy dressing on a pale wooden table"
            className="absolute inset-0 size-full object-cover object-[25%_50%]" />
          <Plate id="hero" decorative className="plate-turn absolute -top-8 right-4 w-28 sm:w-44 lg:-left-28 lg:bottom-12 lg:right-auto lg:top-auto lg:w-56" />
        </div>
      </section>

      {/* Introduction */}
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <p className="rise font-serif text-[clamp(2rem,1.3rem+3vw,3.6rem)] italic leading-[1.12]">
            Stop obsessing over calories. <br className="hidden sm:block" />Start understanding your plate.
          </p>
          <div>
            <h2 className="display text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-tight">{intro.title}</h2>
            <div className="prose-text mt-5 text-lead">{intro.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </div>
      </section>

      {/* The four-colour plate */}
      <section className="band bg-white">
        <div className="wrap">
          <SectionHeading title={plate.title} className="mb-12 max-w-3xl lg:mx-auto lg:mb-16 lg:text-center [&>div]:lg:mx-auto">{plate.text}</SectionHeading>
          <PlateExplorer />
          <div className="mt-14 flex flex-col items-start gap-6 lg:items-center lg:text-center">
            <ButtonLink href="/four-colours">Explore the four colours</ButtonLink>
            <p className="max-w-[68ch] text-[0.95rem] text-ink-soft">{plateNote}</p>
          </div>
        </div>
      </section>

      {/* Carbohydrates */}
      <section className="band bg-carbs">
        <div className="wrap">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="display text-title">{carbs.title}</h2>
              <div className="prose-text mt-6 text-lead">{carbs.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
              <ButtonLink href="/four-colours#carbs" className="mt-8">More about carbohydrates</ButtonLink>
            </div>
            <div className="grid grid-cols-[1.7fr_1fr] gap-3 sm:gap-4">
              <Photo name="potatoes" alt="Golden roast hasselback potatoes with thyme" sizes="(min-width: 1024px) 560px, 95vw" className="row-span-2 size-full rounded-lg object-cover" />
              <Photo name="bread" alt="A rustic loaf of bread, sliced to show the crumb" sizes="(min-width: 1024px) 230px, 40vw" className="aspect-square size-full rounded-lg object-cover object-bottom" />
              <Photo name="chickpeas" alt="Cooked chickpeas in a sieve" sizes="(min-width: 1024px) 330px, 60vw" className="aspect-square size-full rounded-lg object-cover" />
            </div>
          </div>
          <div className="rise mt-12 grid overflow-hidden rounded-lg bg-cream md:grid-cols-[1.35fr_1fr] lg:mt-16">
            {[carbs.often, carbs.sometimes].map((g, i) => (
              <div key={g.title} className={`p-6 sm:p-9 ${i ? "bg-carbs-pale" : ""}`}>
                <h3 className="font-serif text-[1.7rem] font-semibold leading-tight">{g.title}</h3>
                <p className="font-medium text-carbs-ink">{g.subtitle}</p>
                <ul className={`mt-5 grid gap-x-8 ${i ? "" : "sm:grid-cols-2"}`}>
                  {g.items.map((item) => <li key={item} className="border-t border-ink/15 py-2.5">{item}</li>)}
                </ul>
                <p className="mt-4 max-w-[52ch]">{g.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counting carbs */}
      <section id="count-carbs" className="band bg-white">
        <div className="wrap">
          <SectionHeading title={counting.title} className="max-w-3xl">{counting.text}</SectionHeading>
          <ol className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {counting.steps.map((s, i) => (
              <li key={s.title} className="border-t-4 border-carbs pt-5">
                <span aria-hidden="true" className="font-serif text-[2.6rem] font-medium leading-none text-carbs-ink">{i + 1}</span>
                <h3 className="mt-3 font-serif text-[1.45rem] font-semibold leading-snug">{s.title}</h3>
                <p className="mt-2">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-12 flex flex-col items-center gap-x-5 gap-y-2 rounded-lg bg-carbs-pale p-7 text-center font-serif text-[clamp(1.25rem,1.05rem+0.8vw,1.65rem)] font-semibold leading-snug lg:flex-row lg:justify-center">
            <span>{counting.formula.parts[0]}</span><span className="text-carbs-ink">×</span>
            <span>{counting.formula.parts[1]}</span><span className="text-carbs-ink">÷ 100 =</span>
            <span>{counting.formula.result}</span>
          </p>
          <p className="mt-6 max-w-[80ch] text-[0.95rem] text-ink-soft">{counting.note}</p>
          <ButtonLink href="/#diet-planner" className="mt-8">Join the Diet Planner waitlist</ButtonLink>
        </div>
      </section>

      {/* After 40 */}
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading title={after40.title}>{after40.text}</SectionHeading>
            <Photo name="broccoli-almond-bowl" alt="A white bowl of broccoli, grains and almonds beside a linen napkin" sizes="(min-width: 1024px) 520px, 95vw" className="mt-9 aspect-[3/2] w-full rounded-lg object-cover" />
          </div>
          <dl>
            {after40.topics.map((t) => (
              <div key={t.title} className="grid gap-x-8 gap-y-1 border-t border-ink/20 py-6 last:border-b sm:grid-cols-[13rem_1fr]">
                <dt className="font-serif text-[1.45rem] font-semibold leading-snug">{t.title}</dt>
                <dd>{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Recipes */}
      <section className="band bg-cream-deep">
        <div className="wrap">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading title={recipes.title} className="max-w-2xl">{recipes.text}</SectionHeading>
            <ButtonLink href="/recipes" className="shrink-0 self-start md:self-auto">View all recipes</ButtonLink>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((r) => <li key={r.slug}><RecipeCard recipe={r} sizes="(min-width: 1280px) 290px, (min-width: 640px) 50vw, 100vw" /></li>)}
          </ul>
        </div>
      </section>

      {/* Meet Sophie */}
      <section className="band bg-white">
        <div className="wrap grid items-center gap-12 md:grid-cols-[0.85fr_1fr] lg:gap-24">
          <PortraitPlaceholder id="sophie-home" className="aspect-[4/5] w-full max-w-[30rem]" />
          <div>
            <h2 className="display text-title">{sophie.title}</h2>
            <div className="prose-text mt-6 max-w-[55ch] text-lead">{sophie.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <ButtonLink href="/about" style="outline" className="mt-8">More about Sophie</ButtonLink>
          </div>
        </div>
      </section>

      {/* Diet Planner */}
      <section id="diet-planner" className="on-dark band relative overflow-hidden bg-vegetables text-white">
        <Plate id="planner" decorative className="absolute -bottom-52 -left-44 hidden w-[32rem] lg:block" />
        <div className="wrap relative grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="lg:pb-64">
            <h2 className="display text-title">{planner.title}</h2>
            <div className="prose-text mt-6 max-w-[52ch] text-lead">{planner.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="mt-9 max-w-[56ch] border-t border-white/35 pt-7">
              <h3 className="font-serif text-[1.6rem] font-semibold">{planner.philosophy.title}</h3>
              <div className="prose-text mt-3">{planner.philosophy.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            </div>
          </div>
          <NewsletterSignup />
        </div>
      </section>
    </>
  );
}
