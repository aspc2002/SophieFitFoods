import { consent } from "@/content/site";
import { validateNewsletter } from "@/lib/validation";
import { guard, preflight, reply } from "@/server/guard";
import { newsletterProvider } from "@/server/newsletter";

export const runtime = "nodejs";
export const OPTIONS = preflight;

export async function POST(req: Request) {
  const checked = await guard(req, "newsletter");
  if (!checked.ok) return checked.response;

  const { data, errors } = validateNewsletter(checked.body);
  if (Object.keys(errors).length) return reply(req, 422, { error: "validation", errors });

  // The visitor must have agreed to the wording we have on record, not an older copy of the page.
  if (checked.body.consentVersion !== consent.version)
    return reply(req, 409, { error: "outdated", message: "This page has been updated. Please refresh it and try again." });

  const provider = newsletterProvider();
  if (!provider)
    return reply(req, 503, { error: "not_configured", message: "The early-access list isn’t open just yet, so your details have not been saved. Please come back soon." });

  try {
    const status = await provider.subscribe({
      firstName: data.firstName,
      email: data.email,
      consentText: consent.text,
      consentVersion: consent.version,
      consentAt: new Date().toISOString(),
      source: "website-early-access",
    });
    if (status === "blocked")
      return reply(req, 409, { error: "blocked", message: "We couldn’t add this address automatically. Please send us a message through the contact page." });
    return reply(req, 200, { status });
  } catch (e) {
    console.error("Newsletter signup failed:", e instanceof Error ? e.message : "unknown error");
    return reply(req, 502, { error: "provider", message: "Something went wrong on our side and you haven’t been added yet. Please try again in a few minutes." });
  }
}
