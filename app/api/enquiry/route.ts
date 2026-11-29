const FIELDS = {
  firstName: 100,
  lastName: 100,
  email: 200,
  company: 200,
  service: 100,
  message: 5000,
} as const;
type Field = keyof typeof FIELDS;

export async function POST(request: Request) {
  const url = process.env.ENQUIRY_SHEET_URL;
  const secret = process.env.ENQUIRY_SHEET_SECRET;
  if (!url || !secret) {
    console.error("Enquiry form: ENQUIRY_SHEET_URL or ENQUIRY_SHEET_SECRET is not set.");
    return Response.json({ ok: false }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  // Hidden field that people never see; bots that fill it in are quietly ignored.
  if (body.website) return Response.json({ ok: true });

  const entry = {} as Record<Field, string>;
  for (const [field, max] of Object.entries(FIELDS) as [Field, number][]) {
    entry[field] = String(body[field] ?? "").trim().slice(0, max);
  }
  const required: Field[] = ["firstName", "lastName", "email", "service", "message"];
  if (required.some((f) => !entry[f]) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...entry, secret }),
      redirect: "follow",
    });
    const result = await res.json().catch(() => null);
    if (!res.ok || !result?.ok) throw new Error(`Sheet replied ${res.status}: ${JSON.stringify(result)}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Enquiry form: could not save to Google Sheet.", error);
    return Response.json({ ok: false }, { status: 502 });
  }
}
