import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Cookie policy | Sophie FitFoods",
  description: "Which cookies the Sophie FitFoods website uses, what they do and how to control them.",
  path: "/cookies",
});

const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie policy" intro={analytics ? "We only use optional cookies if you say yes." : "This website doesn’t currently set any cookies of its own, so there is no banner to click away."}>
      <h2>What cookies are</h2>
      <p>Cookies are small files that a website saves on your device. Some websites need them to work. Others use them to measure visits or show advertising. Similar tools, such as your browser’s local storage, follow the same rules.</p>

      <h2>What we use</h2>
      <p>Our waitlist invitation uses two small entries in your browser’s storage. <strong>sff-waitlist-closed</strong> remembers that you closed it, and is deleted when you close the site. <strong>sff-waitlist-joined</strong> remembers that you joined, so we stop inviting you, and stays until you clear your browser data. Neither contains your name or email address.</p>
      {analytics ? (
        <>
          <ul>
            <li><strong>sff-cookie-choice</strong> (local storage, necessary): remembers whether you accepted or refused analytics. It stays until you clear your browser data.</li>
            <li><strong>_ga and _ga_*</strong> (Google Analytics, optional): tell visitors apart so we can see which pages are useful. They last up to two years and are only set if you accept.</li>
          </ul>
          <p>You can change your mind at any time with the “Cookie settings” link at the bottom of every page.</p>
        </>
      ) : (
        <>
          <p className="mt-4">We don’t use analytics, advertising or social media tracking cookies. Our fonts and pictures are stored on our own website, so loading a page doesn’t send requests to advertising or font companies.</p>
          <p>We count visits with Cloudflare Web Analytics, which doesn’t use cookies or your browser’s storage.</p>
          <p>Our hosting provider may use strictly necessary cookies to keep the service secure.</p>
          <p>If we add optional cookies in future, we will ask first. They will stay off unless you accept, and refusing will be just as easy.</p>
        </>
      )}

      <h2>Links to other websites</h2>
      <p>If you follow a link to another website, such as a social network, its own cookie policy applies.</p>

      <h2>Controlling cookies in your browser</h2>
      <p>You can view, block and delete cookies in your browser’s privacy settings. For how we handle personal data, read our <Link href="/privacy" className="text-link">privacy policy</Link>.</p>
    </LegalPage>
  );
}
