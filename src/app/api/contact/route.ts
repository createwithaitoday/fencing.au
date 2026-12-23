import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { saveLead } from "@/lib/leads";

const hits = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string) {
  const now = Date.now();
  const current = hits.get(ip);
  if (!current || current.reset < now) {
    hits.set(ip, { count: 1, reset: now + 15 * 60 * 1000 });
    return true;
  }
  current.count += 1;
  return current.count <= 8;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const form = await request.formData();
  const fields: Record<string, string> = {
    service: "Quick contact",
    name: String(form.get("name") || "").trim().slice(0, 200),
    phone: String(form.get("phone") || "").trim().slice(0, 80),
    email: String(form.get("email") || "").trim().slice(0, 200),
    suburb: String(form.get("suburb") || "").trim().slice(0, 120),
    notes: String(form.get("notes") || "").trim().slice(0, 2000),
    consent: String(form.get("consent") || ""),
  };

  if (!fields.name || !fields.phone || !fields.email || !fields.suburb || !fields.notes || fields.consent !== "yes") {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const lead = await saveLead(fields, []);

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.LEAD_NOTIFY_TO) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.LEAD_NOTIFY_TO,
      subject: `New Fencing.au quick contact ${lead.reference}`,
      text: JSON.stringify(lead.fields, null, 2),
    });
  }

  return NextResponse.json({ ok: true, reference: lead.reference });
}
