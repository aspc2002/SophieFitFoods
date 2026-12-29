import { createHash } from "node:crypto";
import { addRecord, inOrder, readRecords } from "./file-store";

export interface Signup {
  firstName: string;
  email: string;
  consentText: string;
  consentVersion: string;
  consentAt: string;
  source: string;
}

/** subscribed: on the list. pending: a confirmation email has been sent. blocked: unsubscribed before. */
export type SignupResult = "subscribed" | "pending" | "blocked";

export interface NewsletterProvider {
  subscribe(signup: Signup): Promise<SignupResult>;
}

const env = (name: string) => process.env[name]?.trim() || "";

async function call(url: string, method: string, headers: Record<string, string>, body?: object) {
  const res = await fetch(url, {
    method,
    headers: { Accept: "application/json", "Content-Type": "application/json", ...headers },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok, status: res.status, data };
}

/** Logs what went wrong without writing anyone's email address to the logs. */
const failure = (provider: string, status: number, data: Record<string, unknown>) =>
  new Error(`${provider} returned ${status} (${String(data.code ?? data.title ?? "no code")})`);

function brevo(apiKey: string, listId: number): NewsletterProvider {
  const api = "https://api.brevo.com/v3";
  const headers = { "api-key": apiKey };
  return {
    async subscribe(s) {
      const attributes = {
        FIRSTNAME: s.firstName,
        CONSENT_AT: s.consentAt,
        CONSENT_VERSION: s.consentVersion,
        CONSENT_TEXT: s.consentText,
        SIGNUP_SOURCE: s.source,
      };

      // Recommended: Brevo emails a confirmation link and adds the person once they click it.
      const templateId = Number(env("BREVO_DOI_TEMPLATE_ID"));
      const redirectionUrl = env("BREVO_DOI_REDIRECT_URL");
      if (templateId && redirectionUrl) {
        const r = await call(`${api}/contacts/doubleOptinConfirmation`, "POST", headers, {
          email: s.email, attributes, includeListIds: [listId], templateId, redirectionUrl,
        });
        if (!r.ok) throw failure("Brevo", r.status, r.data);
        return "pending";
      }

      const created = await call(`${api}/contacts`, "POST", headers, { email: s.email, attributes, listIds: [listId] });
      if (created.ok) return "subscribed";
      if (created.data.code !== "duplicate_parameter") throw failure("Brevo", created.status, created.data);

      // Already a contact. Respect an earlier unsubscribe, otherwise refresh their details.
      const contact = `${api}/contacts/${encodeURIComponent(s.email)}`;
      const existing = await call(contact, "GET", headers);
      if (!existing.ok) throw failure("Brevo", existing.status, existing.data);
      if (existing.data.emailBlacklisted) return "blocked";
      const updated = await call(contact, "PUT", headers, { attributes, listIds: [listId] });
      if (!updated.ok) throw failure("Brevo", updated.status, updated.data);
      return "subscribed";
    },
  };
}

function mailchimp(apiKey: string, audienceId: string): NewsletterProvider {
  const region = apiKey.split("-").pop();
  const headers = { Authorization: `Basic ${Buffer.from(`any:${apiKey}`).toString("base64")}` };
  return {
    async subscribe(s) {
      const hash = createHash("md5").update(s.email.toLowerCase()).digest("hex");
      const url = `https://${region}.api.mailchimp.com/3.0/lists/${encodeURIComponent(audienceId)}/members/${hash}`;
      const r = await call(url, "PUT", headers, {
        email_address: s.email,
        status_if_new: "pending",
        merge_fields: { FNAME: s.firstName, CONSENTAT: s.consentAt, CONSENTVER: s.consentVersion, SOURCE: s.source },
      });
      if (!r.ok) throw failure("Mailchimp", r.status, r.data);
      if (r.data.status === "subscribed") return "subscribed";
      if (r.data.status === "pending") return "pending";
      // Previously unsubscribed: ask them to confirm again by email.
      const again = await call(url, "PATCH", headers, { status: "pending" });
      return again.ok ? "pending" : "blocked";
    },
  };
}

const fileProvider: NewsletterProvider = {
  subscribe: (s) =>
    inOrder<SignupResult>(async () => {
      const existing = await readRecords<Signup>("newsletter");
      if (!existing.some((r) => r.email === s.email)) await addRecord("newsletter", s);
      return "subscribed";
    }),
};

/** Returns null when no provider is set up, so the site can say so honestly. */
export function newsletterProvider(): NewsletterProvider | null {
  switch (env("NEWSLETTER_PROVIDER").toLowerCase()) {
    case "brevo": {
      const list = Number(env("BREVO_LIST_ID"));
      return env("BREVO_API_KEY") && list ? brevo(env("BREVO_API_KEY"), list) : null;
    }
    case "mailchimp":
      return /-[a-z]+\d+$/.test(env("MAILCHIMP_API_KEY")) && env("MAILCHIMP_AUDIENCE_ID")
        ? mailchimp(env("MAILCHIMP_API_KEY"), env("MAILCHIMP_AUDIENCE_ID"))
        : null;
    case "file":
      return fileProvider;
    default:
      return null;
  }
}
