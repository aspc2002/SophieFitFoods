import Link from "next/link";
import { HowToReachUs, LegalPage, OwnerDetails } from "@/components/LegalPage";
import { consent, contactFormUrl, waitlistSheetUrl } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Privacy policy | Sophie FitFoods",
  description: "How Sophie FitFoods collects, uses and protects your personal information, and the rights you have over it.",
  path: "/privacy",
});

/** The contact form only sends anything on a build with a server. */
const contactForm = Boolean(contactFormUrl) || !process.env.NEXT_PUBLIC_STATIC_EXPORT || Boolean(process.env.NEXT_PUBLIC_API_BASE_URL);
const analytics = Boolean(process.env.NEXT_PUBLIC_GA_ID);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" intro="We collect very little, we tell you why, and we never sell your details.">
      <h2>Who is responsible for your data</h2>
      <OwnerDetails />
      <p>Sophie decides how your information is used. For any privacy question, or to have your details removed, send <HowToReachUs />. Please don’t include medical details.</p>

      <h2>What we collect and why</h2>
      <p><strong>The waitlist.</strong> If you join, we collect your first name and email address. We also record the date, the page you used and the wording you agreed to, so that we can show you gave permission. We use this to email you about Sophie’s Diet Planner, recipes and healthy eating ideas.</p>
      <p>The wording is: “{consent.text}”</p>
      <p>The legal basis is your consent (Article 6(1)(a) of the GDPR and UK GDPR, and Article 21 of Spain’s LSSI). The box is never ticked for you.</p>
      {contactForm
        ? <p><strong>The contact form.</strong> We collect your name, email address, subject and message so that we can reply. The legal basis is our legitimate interest in answering people who write to us.{contactFormUrl && " Google passes your message to our email inbox."} Please don’t send us medical details.</p>
        : <p><strong>The contact form.</strong> It isn’t switched on yet, so nothing you type there is sent to us or stored.</p>}
      <p><strong>Emails and social media messages.</strong> If you write to us, we see your email address or profile name and what you write, and use them to reply. The legal basis is our legitimate interest in answering you. Our email is provided by Microsoft Outlook. If you use a social network, its own privacy policy also applies.</p>
      <p><strong>Security.</strong> The company that hosts our website receives your IP address when you visit, and may keep it in technical logs to keep the service secure. The legal basis is our legitimate interest in protecting the website.{contactForm && !contactFormUrl && " When you send a form, our server also uses your IP address briefly to block spam."}</p>
      <p><strong>Visit counts.</strong> We use Cloudflare Web Analytics to see how many visits the site gets, which pages are viewed and where visitors come from. It doesn’t use cookies or store anything on your device, and we only see totals. Your browser sends this information to Cloudflare, which also receives technical information such as your IP address. The legal basis is our legitimate interest in knowing which pages are useful.</p>
      {analytics && <p><strong>Visitor statistics.</strong> If you accept analytics cookies, Google Analytics collects information about how you use the site. The legal basis is your consent. See our <Link href="/cookies" className="text-link">cookie policy</Link>.</p>}

      <h2>Unsubscribing</h2>
      <p>Every email we send to the list will include an unsubscribe link. You can also ask us to remove you at any time, by sending <HowToReachUs />. Tell us the email address you signed up with. It’s free, and doesn’t affect anything we sent before you withdrew your consent.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Mailing list details: until you unsubscribe or ask us to delete them. We may keep a minimal record afterwards so that we don’t email you again, and proof of your consent for as long as the law allows claims to be made.</li>
        <li>Messages to us: up to 12 months after our last reply, unless we need them longer for a legal reason.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We don’t sell or rent personal data. These companies help us run the website:</p>
      <ul>
        <li><strong>GitHub</strong> hosts the website. Read <a className="text-link" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer" target="_blank">GitHub’s privacy statement</a>.</li>
        {waitlistSheetUrl && <li><strong>Google</strong> stores the waitlist in a private Google Sheet. When you join, your browser sends your details directly to Google, which also receives technical information such as your IP address. Read <a className="text-link" href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">Google’s privacy policy</a>.</li>}
        <li><strong>Microsoft</strong> provides our Outlook email. Read <a className="text-link" href="https://privacy.microsoft.com/privacystatement" rel="noopener noreferrer" target="_blank">Microsoft’s privacy statement</a>.</li>
        <li><strong>Cloudflare</strong> counts visits. Read <a className="text-link" href="https://www.cloudflare.com/privacypolicy/" rel="noopener noreferrer" target="_blank">Cloudflare’s privacy policy</a>.</li>
        {analytics && <li><strong>Google Analytics</strong> provides visitor statistics, if you accept them.</li>}
      </ul>
      <p>If we start using a mailing service to send our emails, we’ll add its name here first.</p>
      <p>These companies may handle data outside the UK and European Economic Area, including in the United States. Their privacy pages explain the safeguards they use.</p>

      <h2>Your rights</h2>
      <p>To use any of these rights, send <HowToReachUs />.</p>
      <p>You can ask to see, correct, delete or move your personal data. You can also ask us to limit how we use it, or object to our use of it. Where we rely on consent, you can withdraw it at any time. We don’t make automated decisions about you.</p>
      <p>We will reply within one month. If you’re unhappy with our answer, you can complain to your data protection authority. In Spain this is the <a className="text-link" href="https://www.aepd.es/" rel="noopener noreferrer" target="_blank">Agencia Española de Protección de Datos</a>. In the UK it is the <a className="text-link" href="https://ico.org.uk/make-a-complaint/" rel="noopener noreferrer" target="_blank">Information Commissioner’s Office</a>.</p>

      <h2>Children</h2>
      <p>This website is for adults. We don’t knowingly collect information from anyone under 18.</p>

      <h2>Changes</h2>
      <p>If we change how we use personal data, we’ll update this page and the date at the top. We’ll ask for your consent again if the change requires it.</p>
    </LegalPage>
  );
}
