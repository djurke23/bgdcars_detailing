import { NextResponse } from "next/server";
import sr from "@/messages/sr.json";
import { bookingSchema, formatBookingMessage } from "@/lib/booking";

/**
 * Slanje upita za termin na email.
 * Provajder se bira env varijablom BOOKING_PROVIDER = "resend" | "formspree" (vidi .env.example).
 */
export async function POST(request: Request) {
  const provider = process.env.BOOKING_PROVIDER;
  if (provider !== "resend" && provider !== "formspree") {
    return NextResponse.json({ error: "Email booking is not configured" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.issues.map((i) => i.path.join(".")) }, { status: 400 });
  }

  const data = parsed.data;
  // Poruka za studio je uvek na srpskom
  const f = sr.contact.form;
  const text = formatBookingMessage(
    data,
    { ...f.message, sizes: { small: f.sizeSmall, medium: f.sizeMedium, large: f.sizeLarge } },
    "sr",
  ).replace(/\*/g, "");
  const subject = `Novi upit za termin — ${data.name} (${data.car})`;

  try {
    if (provider === "resend") {
      const apiKey = process.env.RESEND_API_KEY;
      const to = process.env.BOOKING_TO_EMAIL;
      const from = process.env.RESEND_FROM;
      if (!apiKey || !to || !from) throw new Error("Resend env vars missing");
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject, text, ...(data.email ? { reply_to: data.email } : {}) }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    } else {
      const formId = process.env.FORMSPREE_FORM_ID;
      if (!formId) throw new Error("FORMSPREE_FORM_ID missing");
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, message: text, _subject: subject, ...(data.email ? { _replyto: data.email } : {}) }),
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}: ${await res.text()}`);
    }
  } catch (error) {
    console.error("[booking]", error);
    return NextResponse.json({ error: "Sending failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
