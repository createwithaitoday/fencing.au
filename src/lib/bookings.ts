import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { inspectionAvailability } from "@/data/availability";

export type BookingRecord = {
  id: string;
  reference: string;
  status: "New" | "Confirmed" | "Rescheduled" | "Cancelled";
  createdAt: string;
  fields: Record<string, string>;
  photos: string[];
};

const bookingsDir = path.join(process.cwd(), "data", "runtime", "bookings");
const uploadsDir = path.join(process.cwd(), "data", "runtime", "uploads");

export async function listBookings() {
  try {
    const files = (await readdir(bookingsDir)).filter((file) => file.endsWith(".json"));
    return Promise.all(files.map(async (file) => JSON.parse(await readFile(path.join(bookingsDir, file), "utf8")) as BookingRecord));
  } catch {
    return [];
  }
}

export function availableSlots(area: string, bookings: BookingRecord[]) {
  const slots: { date: string; time: string; timezone: string }[] = [];
  const timezone = inspectionAvailability.timezoneByArea[area as keyof typeof inspectionAvailability.timezoneByArea] || "Australia/Sydney";
  const taken = new Set(
    bookings
      .filter((booking) => booking.status !== "Cancelled" && booking.fields.area === area)
      .map((booking) => `${booking.fields.date}|${booking.fields.time}`),
  );

  for (let offset = 1; offset <= inspectionAvailability.daysAhead; offset += 1) {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    if (!inspectionAvailability.weekdays.includes(date.getDay() as 1 | 2 | 3 | 4 | 5)) continue;
    const iso = date.toISOString().slice(0, 10);
    for (const time of inspectionAvailability.slots) {
      if (!taken.has(`${iso}|${time}`)) slots.push({ date: iso, time, timezone });
    }
  }
  return slots;
}

export async function saveBooking(fields: Record<string, string>, photos: { name: string; bytes: Buffer }[]) {
  await mkdir(bookingsDir, { recursive: true });
  await mkdir(uploadsDir, { recursive: true });
  const existing = await listBookings();
  const clash = existing.find(
    (booking) =>
      booking.status !== "Cancelled" &&
      booking.fields.area === fields.area &&
      booking.fields.date === fields.date &&
      booking.fields.time === fields.time,
  );
  if (clash) {
    throw new Error("That appointment time is no longer available.");
  }

  const id = randomUUID();
  const reference = `FB-${id.slice(0, 8).toUpperCase()}`;
  const savedPhotos: string[] = [];
  for (const photo of photos) {
    const safe = photo.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filename = `${reference}-${safe}`;
    await writeFile(path.join(uploadsDir, filename), photo.bytes);
    savedPhotos.push(filename);
  }

  const record: BookingRecord = {
    id,
    reference,
    status: "New",
    createdAt: new Date().toISOString(),
    fields,
    photos: savedPhotos,
  };
  await writeFile(path.join(bookingsDir, `${reference}.json`), JSON.stringify(record, null, 2));
  return record;
}

export async function updateBooking(reference: string, status: BookingRecord["status"], date?: string, time?: string) {
  const file = path.join(bookingsDir, `${reference}.json`);
  const record = JSON.parse(await readFile(file, "utf8")) as BookingRecord;
  record.status = status;
  if (date) record.fields.date = date;
  if (time) record.fields.time = time;
  await writeFile(file, JSON.stringify(record, null, 2));
  return record;
}
