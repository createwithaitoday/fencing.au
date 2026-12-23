import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { availableDays, saveBooking } from "@/lib/bookings";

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
  return current.count <= 6;
}

export async function GET(request: NextRequest) {
  const area = request.nextUrl.searchParams.get("area") || "Melbourne";
  return NextResponse.json(availableDays(area));
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") || "local";
  if (!rateLimit(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const form = await request.formData();
  const fields: Record<string, string> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === "string") fields[key] = value.trim().slice(0, 2000);
  }
  if (fields.company) return NextResponse.json({ error: "Rejected" }, { status: 400 });

  const required = ["name", "email", "phone", "address", "suburb", "state", "postcode", "area", "service", "date", "time", "consent"];
  if (required.some((key) => !fields[key]) || fields.consent !== "yes") {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const photos: { name: string; bytes: Buffer }[] = [];
  for (const value of form.getAll("photos")) {
    if (!(value instanceof File) || value.size === 0) continue;
    if (photos.length >= 8) break;
    if (value.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Each photograph must be 8MB or smaller" }, { status: 400 });
    if (value.type && !allowed.has(value.type)) return NextResponse.json({ error: "Unsupported photograph type" }, { status: 400 });
    photos.push({ name: value.name, bytes: Buffer.from(await value.arrayBuffer()) });
  }

  try {
    const booking = await saveBooking(fields, photos);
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
        subject: `Site inspection ${booking.reference}`,
        text: JSON.stringify(booking.fields, null, 2),
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: fields.email,
        subject: `Fencing.au inspection ${booking.reference}`,
        text: `Your free site inspection request ${booking.reference} has been received. Preferred days: ${fields.date}. We will attend at the next available opportunity and do not allocate a set appointment time. An inspection does not automatically constitute a formal quotation.`,
      });
    }
    return NextResponse.json({ ok: true, reference: booking.reference, date: fields.date, time: fields.time, area: fields.area });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save booking" }, { status: 409 });
  }
}
