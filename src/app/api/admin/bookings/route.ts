import { NextRequest, NextResponse } from "next/server";
import { updateBooking } from "@/lib/bookings";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || body.key !== password) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }
  const booking = await updateBooking(body.reference, body.status, body.date, body.time);
  return NextResponse.json({ ok: true, booking });
}
