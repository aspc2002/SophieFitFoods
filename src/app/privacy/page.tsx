import Link from "next/link";
import { LegalPage, OwnerDetails } from "@/components/LegalPage";
import { consent, waitlistSheetUrl } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Privacy policy | Sophie FitFoods",
  description: "How Sophie FitFoods collects, uses and protects your personal information, and the rights you have over it.",
  path: "/privacy",
});

const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" intro="We collect very little, we tell you why, and we never sell your details.">
      <h2>Who is responsible for your data</h2>
      <OwnerDetails />
      <p>You can contact us about privacy using the email above or our <Link href="/contact" className="text-link">contact page</Link>.</p>

      <h2>What we collect and why</h2>
      <p><strong>The waitlist.</strong> If you join, we collect your first name and email address. We also record the date, the page you used and the wording you agreed to, so that we can show you gave permission. We use this to email you about Sophie’s Diet Planner, recipes and healthy eating ideas.</p>
      <p>The wording is: “{consent.text}”</p>
      <p>The legal basis is your consent (Article 6(1)(a) of the GDPR and UK GDPR, and Article 21 of Spain’s LSSI). The box is never ticked for you.</p>
      <p><strong>The contact form.</strong> We collect your name, email address, subject and message so that we can reply. The legal basis is our legitimate interest in answering people who write to us, or taking steps at your request before a contract. Please don’t send us medical details.</p>
      <p><strong>Security.</strong> When a form is sent, our server briefly uses your IP address to block spam and repeated attempts. This is held in temporary memory and isn’t added to your contact record. Our hosting provider may also keep standard technical logs, including IP addresses, to keep the service secure. The legal basis is our legitimate interest in protecting the website.</p>
      <p><strong>Visit counts.</strong> We use Cloudflare Web Analytics to see how many visits the site gets, which pages are viewed and where visitors come from. It doesn’t use cookies or store anything on your device, and we only see totals. Your browser sends this information to Cloudflare, which also receives technical information such as your IP address. The legal basis is our legitimate interest in knowing which pages are useful. Read <a className="text-link" href="https://www.cloudflare.com/privacypolicy/" rel="noopener noreferrer" target="_blank">Cloudflare’s privacy policy</a>.</p>
      {analytics && <p><strong>Visitor statistics.</strong> If you accept analytics cookies, Google Analytics collects information about how you use the site. The legal basis is your consent. See our <Link href="/cookies" className="text-link">cookie policy</Link>.</p>}

      <h2>Unsubscribing</h2>
      <p>Every marketing email includes an unsubscribe link, and you can also ask us to remove you. Unsubscribing is free and doesn’t affect anything we sent before you withdrew your consent.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Mailing list details: until you unsubscribe or ask us to delete them. We may keep a minimal record afterwards so that we don’t email you again, and proof of your consent for as long as the law allows claims to be made.</li>
        <li>Contact messages: up to 12 months after our last reply, unless we need them longer for a legal reason.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We use trusted companies to run the website and send emails. They act on our instructions and may only use your details to provide that service. They are our website hosting provider, our email provider, Cloudflare for visit counts{analytics ? ", and Google for visitor statistics if you accept them" : ""}. We don’t sell or rent personal data.</p>
      {waitlistSheetUrl && <p>The waitlist is stored in a private Google Sheet. When you join, your browser sends your details directly to Google, which also receives technical information such as your IP address. Google may process data outside the UK and European Economic Area. Read <a className="text-link" href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">Google’s privacy policy</a>.</p>}
      <p>If a provider handles data outside the UK or European Economic Area, we rely on recognised safeguards, such as an adequacy decision or standard contractual clauses.</p>

      <h2>Your rights</h2>
      <p>You can ask to see, correct, delete or move your personal data. You can also ask us to limit how we use it, or object to our use of it. Where we rely on consent, you can withdraw it at any time. We don’t make automated decisions about you.</p>
      <p>We will reply within one month. If you’re unhappy with our answer, you can complain to your data protection authority. In Spain this is the <a className="text-link" href="https://www.aepd.es/" rel="noopener noreferrer" target="_blank">Agencia Española de Protección de Datos</a>. In the UK it is the <a className="text-link" href="https://ico.org.uk/make-a-complaint/" rel="noopener noreferrer" target="_blank">Information Commissioner’s Office</a>.</p>

      <h2>Children</h2>
      <p>This website is for adults. We don’t knowingly collect information from anyone under 18.</p>

      <h2>Changes</h2>
      <p>If we change how we use personal data, we’ll update this page and the date at the top. We’ll ask for your consent again if the change requires it.</p>
    </LegalPage>
  );
}
