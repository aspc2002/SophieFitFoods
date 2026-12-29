import type { ContactInput } from "@/lib/validation";
import { addRecord, inOrder } from "./file-store";

const env = (name: string) => process.env[name]?.trim() || "";

export type ContactSender = (message: ContactInput) => Promise<void>;

/** Sends contact messages with Brevo's email service, or saves them to a file when testing. */
export function contactSender(): ContactSender | null {
  const provider = env("CONTACT_PROVIDER").toLowerCase();

  if (provider === "brevo") {
    const [apiKey, to, from] = [env("BREVO_API_KEY"), env("CONTACT_TO_EMAIL"), env("CONTACT_FROM_EMAIL")];
    if (!apiKey || !to || !from) return null;
    return async (m) => {
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          sender: { name: "Sophie FitFoods website", email: from },
          to: [{ email: to }],
          replyTo: { name: m.name, email: m.email },
          subject: `Website: ${m.subject}`,
          textContent: `From: ${m.name} <${m.email}>\nSubject: ${m.subject}\n\n${m.message}`,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`Brevo returned ${res.status}`);
    };
  }

  if (provider === "file") return (m) => inOrder(() => addRecord("contact", { ...m, at: new Date().toISOString() }));
  return null;
}
