import { LegalPage } from "@/components/LegalPage";
import credits from "@/content/photo-credits.json";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Photo credits | Sophie FitFoods",
  description: "The photographers whose work appears on the Sophie FitFoods website.",
  path: "/photo-credits",
});

export default function CreditsPage() {
  return (
    <LegalPage dated={false} title="Photo credits" intro="Thank you to the photographers who share their work. These photos are used under the Creative Commons Attribution 2.0 licence. We have resized and cropped them. Their use here doesn’t mean the photographers endorse Sophie FitFoods.">
      <h2>Photographs</h2>
      <ul>
        {Object.entries(credits).map(([key, c]) => (
          <li key={key}>
            <a className="text-link" href={c.source} target="_blank" rel="noopener noreferrer">{c.title}</a> by{" "}
            <a className="text-link" href={c.authorUrl} target="_blank" rel="noopener noreferrer">{c.author}</a>,{" "}
            <a className="text-link" href={c.license} target="_blank" rel="noopener noreferrer license">CC BY 2.0</a>
          </li>
        ))}
      </ul>
      <h2>Typefaces and illustration</h2>
      <p>Headings are set in Playfair Display and text in DM Sans, both under the SIL Open Font Licence. The four-colour plate was drawn for Sophie FitFoods.</p>
    </LegalPage>
  );
}
