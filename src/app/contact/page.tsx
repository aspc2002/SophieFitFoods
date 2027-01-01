import { ContactForm } from "@/components/ContactForm";
import { Photo } from "@/components/Photo";
import { SocialLinks } from "@/components/SocialLinks";
import { disclaimer } from "@/content/pages";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Contact | Sophie FitFoods",
  description: "Say hello to Sophie FitFoods. Ask a question, share a recipe idea or get in touch about working together.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="wrap grid gap-12 pb-24 pt-8 lg:grid-cols-[0.85fr_1fr] lg:gap-20 lg:pt-12">
      <div>
        <h1 className="display text-hero">Say hello.</h1>
        <p className="mt-6 max-w-[46ch] text-lead">
          A question about a recipe, an idea for something you’d like to see, or just a photo-worthy dinner to tell us about? We’d love to hear from you.
        </p>
        {site.legal.contactEmail && (
          <p className="mt-6 text-lead">Email Sophie at <a className="text-link break-words" href={`mailto:${site.legal.contactEmail}`}>{site.legal.contactEmail}</a>.</p>
        )}
        <Photo name="table-setting" alt="Forks tied with string on brown paper, beside a dish of pepper" sizes="(min-width: 1024px) 500px, 95vw" className="mt-9 hidden aspect-[3/2] w-full rounded-lg object-cover lg:block" />
        <h2 className="mb-3 mt-9 font-serif text-xl font-semibold">Find us on social media</h2>
        <SocialLinks />
      </div>
      <div>
        <ContactForm />
        <p className="mt-6 text-[0.95rem] text-ink-soft">{disclaimer.short} For questions about your own health, please speak to your doctor or a registered dietitian.</p>
      </div>
    </div>
  );
}
