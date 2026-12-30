import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo, largestPhoto } from "@/components/Photo";
import { PlateMark } from "@/components/Plate";
import { RecipeCard, coloursLabel } from "@/components/RecipeCard";
import { ButtonLink, JsonLd } from "@/components/ui";
import { colourByKey, type ColourKey } from "@/content/colours";
import { disclaimer } from "@/content/pages";
import { categoryLabels, formatMinutes, recipeBySlug, recipes, type Recipe } from "@/content/recipes";
import { site } from "@/content/site";
import { absolute, pageMeta } from "@/lib/metadata";
import { asset } from "@/lib/paths";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => recipes.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const r = recipeBySlug((await params).slug);
  if (!r) return {};
  return pageMeta({ title: `${r.title} | Sophie FitFoods`, description: r.description, path: `/recipes/${r.slug}`, image: largestPhoto(r.photo), type: "article" });
}

const dot: Record<ColourKey, string> = { carbs: "bg-carbs", vegetables: "bg-vegetables", fats: "bg-fats", protein: "bg-protein" };

/** The three recipes with the most categories in common. */
const related = (r: Recipe) =>
  recipes
    .filter((x) => x.slug !== r.slug)
    .map((x) => ({ x, score: x.categories.filter((c) => r.categories.includes(c)).length }))
    .sort((a, b) => b.score - a.score || b.x.order - a.x.order)
    .slice(0, 3)
    .map(({ x }) => x);

export default async function RecipePage({ params }: Props) {
  const r = recipeBySlug((await params).slug);
  if (!r) notFound();

  const facts = [
    ["Prep", formatMinutes(r.prepMinutes)],
    ["Cook", formatMinutes(r.cookMinutes)],
    ...(r.extraTime ? [["Plus", r.extraTime]] : []),
    ["Serves", String(r.serves)],
  ];

  return (
    <article className="pb-24">
      <div className="wrap pt-5">
        <nav aria-label="Breadcrumb"><Link href="/recipes" className="text-link inline-block py-2">All recipes</Link></nav>
        <div className="mt-4 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h1 className="font-serif text-[clamp(2.1rem,1.5rem+2.6vw,3.6rem)] font-semibold leading-[1.08]">{r.title}</h1>
            <p className="mt-5 max-w-[50ch] text-lead">{r.description}</p>
            <dl className="mt-7 flex flex-wrap gap-x-9 gap-y-4 border-y border-ink/20 py-4">
              {facts.map(([k, v]) => <div key={k}><dt className="text-[0.925rem] text-ink-soft">{k}</dt><dd className="font-serif text-xl font-semibold">{v}</dd></div>)}
            </dl>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[0.975rem] font-medium" aria-label="Categories">
              {r.categories.map((c) => <li key={c}>{categoryLabels[c]}</li>)}
            </ul>
          </div>
          <Photo name={r.photo} alt={r.alt} priority sizes="(min-width: 1024px) 600px, 95vw" className="aspect-[4/3] w-full rounded-lg object-cover" />
        </div>
      </div>

      <div className="wrap mt-14 grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
        <section aria-labelledby="ingredients" className="self-start rounded-lg bg-white p-6 shadow-card sm:p-8">
          <h2 id="ingredients" className="font-serif text-[1.8rem] font-semibold">Ingredients</h2>
          <ul className="mt-3">
            {r.ingredients.map((x) => <li key={x} className="border-t border-ink/15 py-2.5 first:border-0">{x}</li>)}
          </ul>
        </section>
        <section aria-labelledby="method">
          <h2 id="method" className="font-serif text-[1.8rem] font-semibold">Method</h2>
          <ol className="mt-5 grid gap-6">
            {r.method.map((step, i) => (
              <li key={step} className="grid grid-cols-[2.5rem_1fr] text-lead">
                <span className="font-serif text-[1.7rem] font-semibold leading-tight text-carbs-ink" aria-hidden="true">{i + 1}</span>
                <span className="max-w-[60ch]">{step}</span>
              </li>
            ))}
          </ol>
          {r.tip && <p className="mt-9 max-w-[64ch] rounded-lg bg-fats-pale p-5"><strong className="font-serif text-lg">Tip: </strong>{r.tip}</p>}
        </section>
      </div>

      <section aria-labelledby="on-the-plate" className="mt-16 bg-white py-14">
        <div className="wrap grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14">
          <PlateMark show={r.colours} title={coloursLabel(r)} className="size-40 lg:size-52" />
          <div>
            <h2 id="on-the-plate" className="font-serif text-[1.8rem] font-semibold">On your four-colour plate</h2>
            <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
              {r.colours.map((k) => (
                <li key={k}>
                  <Link href={`/four-colours#${k}`} className="inline-flex items-center gap-2 py-1 font-semibold underline-offset-4 hover:underline">
                    <span className={`size-3.5 rounded-full ${dot[k]}`} aria-hidden="true" />{colourByKey[k].name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 max-w-[60ch] text-lead">{r.balance}</p>
            <p className="mt-4 max-w-[75ch] text-[0.95rem] text-ink-soft">{disclaimer.short} Check labels if you have an allergy or intolerance.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="more" className="wrap mt-16">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <h2 id="more" className="font-serif text-[2rem] font-semibold">You might also like</h2>
          <ButtonLink href="/recipes" style="outline">View all recipes</ButtonLink>
        </div>
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{related(r).map((x) => <li key={x.slug}><RecipeCard recipe={x} /></li>)}</ul>
      </section>

      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"], ["Recipes", "/recipes"], [r.title, `/recipes/${r.slug}`]]
          .map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: absolute(path) })),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Recipe",
        name: r.title, description: r.description, image: [`${site.url}${asset(largestPhoto(r.photo))}`],
        author: { "@type": "Organization", name: site.name, url: absolute("/") },
        prepTime: `PT${r.prepMinutes}M`, cookTime: `PT${r.cookMinutes}M`,
        ...(r.extraTime ? {} : { totalTime: `PT${r.prepMinutes + r.cookMinutes}M` }),
        recipeYield: `${r.serves}`, recipeCategory: categoryLabels[r.categories[0]],
        keywords: r.categories.map((c) => categoryLabels[c].toLowerCase()).join(", "),
        recipeIngredient: r.ingredients,
        recipeInstructions: r.method.map((text) => ({ "@type": "HowToStep", text })),
        ...(r.categories.includes("vegetarian") ? { suitableForDiet: "https://schema.org/VegetarianDiet" } : {}),
      }} />
    </article>
  );
}
