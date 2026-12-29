"use client";

import { useMemo, useState } from "react";
import { categoryLabels, recipes, type Category } from "@/content/recipes";
import { RecipeCard } from "./RecipeCard";
import { RecipeFilters, type Filter, type Sort } from "./RecipeFilters";
import { buttonClass } from "./ui";

/** Ignores capitals, accents and spelling variants, so "yogurt" finds "yoghurt". */
const plain = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/yogurt/g, "yoghurt").replace(/zucchini/g, "courgette").replace(/eggplant/g, "aubergine").replace(/houmous/g, "hummus");

const index = recipes.map((r) => ({ recipe: r, text: plain([r.title, ...r.ingredients].join(" ")) }));

export function RecipeFinder() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("newest");

  const results = useMemo(() => {
    const words = plain(query).split(/\s+/).filter(Boolean);
    return index
      .filter(({ recipe, text }) => (filter === "all" || recipe.categories.includes(filter)) && words.every((w) => text.includes(w)))
      .map(({ recipe }) => recipe)
      .sort((a, b) => (sort === "newest" ? b.order - a.order : a.title.localeCompare(b.title, "en")));
  }, [filter, query, sort]);

  const reset = () => { setFilter("all"); setQuery(""); };

  return (
    <>
      <RecipeFilters {...{ filter, setFilter, query, setQuery, sort, setSort }} />
      <p role="status" className="mb-5 mt-8 text-ink-soft">
        {results.length} {results.length === 1 ? "recipe" : "recipes"}
        {filter !== "all" && ` in ${categoryLabels[filter as Category]}`}
        {query.trim() && ` for “${query.trim()}”`}
      </p>
      {results.length ? (
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((r, i) => <li key={r.slug}><RecipeCard recipe={r} heading="h2" priority={i < 3} /></li>)}
        </ul>
      ) : (
        <div className="rounded-lg bg-white px-6 py-14 text-center">
          <h2 className="font-serif text-2xl">Nothing on the menu for that yet</h2>
          <p className="mx-auto mt-2 max-w-[45ch]">Try a different ingredient, such as “lentils” or “salmon”, or go back to the full collection.</p>
          <button type="button" onClick={reset} className={buttonClass("dark", "mt-6")}>Show all recipes</button>
        </div>
      )}
    </>
  );
}
