"use client";

import { useState } from "react";

type Booking = {
  reference: string;
  status: string;
  createdAt: string;
  fields: Record<string, string>;
};

export function AdminBookings({ bookings, adminKey }: { bookings: Booking[]; adminKey: string }) {
  const [items, setItems] = useState(bookings);

  async function update(reference: string, status: string) {
    const response = await fetch("/api/admin/bookings/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: adminKey, reference, status }),
    });
    if (!response.ok) return;
    setItems((current) => current.map((item) => (item.reference === reference ? { ...item, status } : item)));
  }

  return (
    <div className="mt-6 grid gap-4">
      {items.map((booking) => (
        <article key={booking.reference} className="border border-[var(--line)] bg-[var(--paper)] p-4">
          <h2 className="text-2xl">{booking.reference}</h2>
          <p>{booking.fields.name} · {booking.fields.suburb} · {booking.fields.area}</p>
          <p>{booking.fields.date} {booking.fields.time} · {booking.status}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn btn-line" onClick={() => update(booking.reference, "Confirmed")}>Confirm</button>
            <button type="button" className="btn btn-line" onClick={() => update(booking.reference, "Rescheduled")}>Mark rescheduled</button>
            <button type="button" className="btn btn-line" onClick={() => update(booking.reference, "Cancelled")}>Cancel</button>
          </div>
        </article>
      ))}
    </div>
  );
}
