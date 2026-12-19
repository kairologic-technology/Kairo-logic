import { enquirySchema } from "@/lib/enquiry-validation";
import { processEnquiry } from "@/lib/enquiry-service";

const json = (
  body: unknown,
  status = 200,
  extra: Record<string, string> = {},
) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extra },
  });

// ponytail: in-memory limit is per server instance, so it slows bots rather than
// stopping a distributed flood. Move to Vercel KV / Upstash if spam becomes real.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin)
    return json({ error: "Please submit this form from the website." }, 403);
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip))
    return json(
      { error: "Too many enquiries. Please try again in a few minutes." },
      429,
      { "Retry-After": "600" },
    );
  if (!request.headers.get("content-type")?.includes("application/json"))
    return json({ error: "Unsupported request format." }, 415);
  if (Number(request.headers.get("content-length") || 0) > 16000)
    return json({ error: "The enquiry is too long." }, 413);

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > 12000)
      return json({ error: "The enquiry is too long." }, 413);
    raw = JSON.parse(text);
  } catch {
    return json({ error: "Please check the form and try again." }, 400);
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success)
    return json(
      { error: parsed.error.issues[0]?.message || "Please check the form." },
      400,
    );

  const data = parsed.data;

  // Process mailing and permanent storage (Google Sheets / Email / Console)
  const result = await processEnquiry({
    id: data.id,
    name: data.name,
    email: data.email,
    organisation: data.organisation,
    message: data.message,
    timestamp: new Date().toISOString(),
  });

  if (!result.emailSent && !result.sheetsSaved)
    return json(
      {
        error:
          "We could not send your enquiry right now. Please try again shortly.",
      },
      502,
    );

  return json({ ok: true }, 201);
}
