import { enquirySchema } from "@/lib/validations/enquiry";
import { createRateLimiter } from "@/lib/rate-limit";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 8_000;
const allowSubmission = createRateLimiter(60_000, 4);

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function hasValidOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");

  if (!origin || !host) return true;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function clientIdentifier(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const candidate = forwardedFor?.split(",")[0]?.trim();
  return candidate && candidate.length <= 100 ? candidate : "unknown";
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
    return jsonResponse({ error: "Ожидается JSON-запрос." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "Слишком большой запрос." }, 413);
  }

  if (!hasValidOrigin(request)) {
    return jsonResponse({ error: "Источник запроса не прошёл проверку." }, 403);
  }

  let rawBody: unknown;
  try {
    const bodyText = await request.text();
    if (new TextEncoder().encode(bodyText).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: "Слишком большой запрос." }, 413);
    }
    rawBody = JSON.parse(bodyText) as unknown;
  } catch {
    return jsonResponse({ error: "Некорректный JSON." }, 400);
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse(
      {
        error: "Проверьте заполнение полей.",
        issues: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      400,
    );
  }

  // Silently accept honeypot submissions without storing them.
  if (parsed.data.website.trim().length > 0) {
    return jsonResponse({ success: true }, 201);
  }

  if (!allowSubmission(clientIdentifier(request))) {
    return jsonResponse({ error: "Слишком много попыток. Попробуйте позже." }, 429);
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return jsonResponse(
      { error: "Форма ещё не подключена к базе данных. Напишите нам другим способом." },
      503,
    );
  }

  const { error } = await supabase.from("enquiries").insert({
    name: parsed.data.name,
    contact: parsed.data.contact,
    service: parsed.data.service,
    brief: parsed.data.brief,
  });

  if (error) {
    return jsonResponse(
      { error: "Не удалось сохранить заявку. Попробуйте позже." },
      500,
    );
  }

  return jsonResponse({ success: true }, 201);
}
