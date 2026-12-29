import { RecipeFinder } from "@/components/RecipeFinder";
import { JsonLd, SectionHeading } from "@/components/ui";
import { recipes } from "@/content/recipes";
import { absolute, pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Healthy recipes for balanced eating after 40 | Sophie FitFoods",
  description: "Simple, healthy recipes with wholegrains, vegetables, healthy fats and protein. Search by ingredient or browse high-fibre, high-protein and vegetarian ideas.",
  path: "/recipes",
});

export default function RecipesPage() {
  return (
    <div className="wrap pb-24 pt-8 lg:pt-12">
      <SectionHeading as="h1" title="Recipes worth looking forward to." className="mb-10 max-w-3xl">
        Everyday cooking with colour, flavour and a bit of everything. The little plate on each card shows which of the four colours are inside.
      </SectionHeading>
      <RecipeFinder />
      <div className="mt-16 max-w-[75ch] border-t border-ink/20 pt-6 text-[0.975rem] text-ink-soft">
        <h2 className="font-serif text-xl font-semibold text-ink">About our filters</h2>
        <p className="mt-2">
          “High protein” and “Fibre-rich” mean that ingredients known for protein or fibre play a leading part in the recipe. “Carb-conscious” means carbohydrates are a smaller part of the dish, or easy to adjust.
          These are cooking categories, not nutritional measurements. If you count carbohydrates for medical reasons, please work them out from your own ingredients and portions.
        </p>
      </div>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "ItemList",
        itemListElement: [...recipes].sort((a, b) => b.order - a.order).map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.title, url: absolute(`/recipes/${r.slug}`) })),
      }} />
    </div>
  );
}
