import { validateContact } from "@/lib/validation";
import { contactSender } from "@/server/contact";
import { guard, preflight, reply } from "@/server/guard";

export const runtime = "nodejs";
export const OPTIONS = preflight;

export async function POST(req: Request) {
  const checked = await guard(req, "contact");
  if (!checked.ok) return checked.response;

  const { data, errors } = validateContact(checked.body);
  if (Object.keys(errors).length) return reply(req, 422, { error: "validation", errors });

  const send = contactSender();
  if (!send)
    return reply(req, 503, { error: "not_configured", message: "Our contact form isn’t switched on yet, so your message has not been sent. Please come back soon." });

  try {
    await send(data);
    return reply(req, 200, { status: "sent" });
  } catch (e) {
    console.error("Contact form failed:", e instanceof Error ? e.message : "unknown error");
    return reply(req, 502, { error: "provider", message: "Something went wrong and your message wasn’t sent. Please try again in a few minutes." });
  }
}
