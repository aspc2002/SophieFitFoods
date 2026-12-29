"use client";

import { categoryLabels, type Category } from "@/content/recipes";

export type Filter = "all" | Category;
export type Sort = "newest" | "a-z";

const filters: [Filter, string][] = [["all", "All recipes"], ...(Object.entries(categoryLabels) as [Category, string][])];

interface Props {
  filter: Filter; setFilter: (f: Filter) => void;
  query: string; setQuery: (q: string) => void;
  sort: Sort; setSort: (s: Sort) => void;
}

export function RecipeFilters({ filter, setFilter, query, setQuery, sort, setSort }: Props) {
  return (
    <form role="search" aria-label="Find a recipe" onSubmit={(e) => e.preventDefault()}>
      <div className="grid gap-4 sm:grid-cols-[1fr_14rem]">
        <div>
          <label htmlFor="recipe-search" className="mb-1.5 block font-semibold">Search by recipe or ingredient</label>
          <input id="recipe-search" type="search" className="field" placeholder="Try chickpeas or avocado" value={query} onChange={(e) => setQuery(e.target.value)} autoComplete="off" />
        </div>
        <div>
          <label htmlFor="recipe-sort" className="mb-1.5 block font-semibold">Sort by</label>
          <select id="recipe-sort" className="field" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="newest">Newest</option>
            <option value="a-z">A to Z</option>
          </select>
        </div>
      </div>
      <div role="group" aria-label="Filter recipes" className="mt-5 flex flex-wrap gap-2">
        {filters.map(([key, label]) => (
          <button key={key} type="button" className="chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>{label}</button>
        ))}
      </div>
    </form>
  );
}
