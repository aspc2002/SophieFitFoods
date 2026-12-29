import { PlateMark } from "@/components/Plate";
import { ButtonLink } from "@/components/ui";

export const metadata = { title: { absolute: "Page not found | Sophie FitFoods" }, robots: { index: false } };

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[65vh] flex-col items-start justify-center py-20">
      <PlateMark show={[]} className="size-28" />
      <h1 className="display mt-8 text-title">This plate is empty.</h1>
      <p className="mt-4 max-w-[45ch] text-lead">The page you’re looking for has moved or doesn’t exist. There’s plenty more in the kitchen.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row"><ButtonLink href="/recipes">Explore recipes</ButtonLink><ButtonLink href="/" style="outline">Go to the homepage</ButtonLink></div>
    </div>
  );
}
