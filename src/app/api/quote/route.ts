import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { saveLead } from "@/lib/leads";

const hits = new Map<string, { count: number; reset: number }>();
const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"]);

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
  const fields: Record<string, string> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === "string") fields[key] = value.trim().slice(0, 2000);
  }

  if (!fields.name || !fields.email || !fields.phone || !fields.suburb || !fields.service || fields.consent !== "yes") {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const photos: { name: string; bytes: Buffer }[] = [];
  for (const value of form.getAll("photos")) {
    if (!(value instanceof File) || value.size === 0) continue;
    if (photos.length >= 8) break;
    if (value.size > 8 * 1024 * 1024) {
      return NextResponse.json({ error: "Each photograph must be 8MB or smaller" }, { status: 400 });
    }
    if (value.type && !allowed.has(value.type)) {
      return NextResponse.json({ error: "Unsupported photograph type" }, { status: 400 });
    }
    photos.push({ name: value.name, bytes: Buffer.from(await value.arrayBuffer()) });
  }

  const lead = await saveLead(fields, photos);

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
      subject: `New Fencing.au enquiry ${lead.reference}`,
      text: JSON.stringify(lead.fields, null, 2),
    });
    if (fields.email) {
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: fields.email,
        subject: `Fencing.au enquiry ${lead.reference}`,
        text: `Thank you. Your quotation request ${lead.reference} has been received.`,
      });
    }
  }

  return NextResponse.json({ ok: true, reference: lead.reference });
}
