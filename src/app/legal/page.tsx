import Link from "next/link";
import { LegalPage, OwnerDetails } from "@/components/LegalPage";
import { disclaimer } from "@/content/pages";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Legal and nutrition notice | Sophie FitFoods",
  description: "Who runs Sophie FitFoods, how you can use this website, and why its nutrition content is general education and not medical advice.",
  path: "/legal",
});

export default function LegalNoticePage() {
  return (
    <LegalPage title="Legal and nutrition notice">
      <h2 id="nutrition">Nutrition disclaimer</h2>
      {disclaimer.full.map((p) => <p key={p}>{p}</p>)}

      <h2>Who runs this website</h2>
      <OwnerDetails />

      <h2>Using this website</h2>
      <p>You’re welcome to read, cook from and share links to this website for personal use. Please ask before republishing our text, the Sophie FitFoods name or the four-colour plate illustration. Photographs belong to their photographers and are listed on our <Link href="/photo-credits" className="text-link">photo credits</Link> page.</p>
      <p>We take care to keep the content accurate and up to date, but we can’t guarantee that it is complete or right for your circumstances. We aren’t responsible for the content of other websites we link to.</p>
    </LegalPage>
  );
}
