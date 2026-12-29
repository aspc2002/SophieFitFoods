/** Shared protection for the form endpoints: origin check, size limit, rate limit and bot traps. */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = Number(process.env.FORM_RATE_LIMIT) || 8;
const MAX_BYTES = 20_000;
const MIN_FILL_MS = 1500;

// Kept in memory only and never written to disk. Each server instance keeps its own count.
const hits = new Map<string, number[]>();

const allowedOrigins = () => (process.env.ALLOWED_ORIGINS ?? "").split(",").map((o) => o.trim().replace(/\/$/, "")).filter(Boolean);

function corsHeaders(req: Request): Record<string, string> {
  const origin = req.headers.get("origin");
  return origin && allowedOrigins().includes(origin)
    ? { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", Vary: "Origin" }
    : {};
}

export const reply = (req: Request, status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...corsHeaders(req) } });

export const preflight = (req: Request) => new Response(null, { status: 204, headers: corsHeaders(req) });

function originAllowed(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  if (allowedOrigins().includes(origin)) return true;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

function rateLimited(key: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, times] of hits) if (now - times[times.length - 1] > WINDOW_MS) hits.delete(k);
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  hits.set(key, [...recent, now]);
  return false;
}

type Checked = { ok: true; body: Record<string, unknown> } | { ok: false; response: Response };

export async function guard(req: Request, form: string): Promise<Checked> {
  const stop = (status: number, error: string, message: string): Checked => ({ ok: false, response: reply(req, status, { error, message }) });

  if (!originAllowed(req)) return stop(403, "origin", "This form can’t be used from another website.");
  if (!req.headers.get("content-type")?.includes("application/json")) return stop(415, "type", "Unexpected form format.");

  const text = await req.text();
  if (text.length > MAX_BYTES) return stop(413, "size", "That message is too long.");
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return stop(400, "json", "We couldn’t read that form. Please try again.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return stop(400, "json", "We couldn’t read that form. Please try again.");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(`${form}:${ip}`)) return stop(429, "rate", "Too many attempts. Please wait a few minutes and try again.");

  // Bot traps: a hidden field people never see, and a minimum time to fill in the form.
  // The reply doesn't claim success, because nothing is stored.
  const data = body as Record<string, unknown>;
  const elapsed = Number(data.elapsed);
  if (data.website || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS)
    return stop(400, "spam", "That didn’t go through. Please wait a moment and try again.");

  return { ok: true, body: data };
}
