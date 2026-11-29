// Google Apps Script web app that saves enquiries to the sheet and emails Jatin.
// SHEET_SECRET must match the ENQUIRY_SECRET script property in Apps Script.
const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbx1rMPfnlBSXFabNFQPSoe29jMNusWRpfwmJB8RkWM2mn8dJHlfjikuKrSqoxRS9dLhhg/exec";
const SHEET_SECRET = "7ef6960da28986052a2c1943372964e7f7d18fe338703657";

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
    const res = await fetch(SHEET_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...entry, secret: SHEET_SECRET }),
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
