"use client";

import { FormEvent, useEffect, useState } from "react";
import { colours } from "@/data/colours";

const steps = ["Details", "Property", "Area", "Requirements", "Appointment", "Confirm"];
const areas = ["Melbourne", "Brisbane", "Sydney"];

export function BookingWizard() {
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<FileList | null>(null);
  const [dates, setDates] = useState<string[]>([]);
  const [preferredDays, setPreferredDays] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    suburb: "",
    state: "VIC",
    postcode: "",
    area: "Melbourne",
    service: "",
    length: "",
    colour: "",
    height: "",
    notes: "",
    date: "",
    time: "Next available",
    consent: "",
    company: "",
  });

  function update(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  useEffect(() => {
    fetch(`/api/book-inspection/?area=${encodeURIComponent(form.area)}`)
      .then((response) => response.json())
      .then((data) => setDates(data.dates || []))
      .catch(() => setDates([]));
    setPreferredDays([]);
    setForm((current) => ({ ...current, date: "", time: "Next available" }));
  }, [form.area]);

  function toggleDay(date: string) {
    setPreferredDays((current) => {
      const next = current.includes(date) ? current.filter((item) => item !== date) : [...current, date].sort();
      setForm((formState) => ({ ...formState, date: next.join(", "), time: "Next available" }));
      return next;
    });
  }

  const canContinue =
    (step === 0 && form.name && form.email && form.phone) ||
    (step === 1 && form.address && form.suburb && form.state && form.postcode) ||
    (step === 2 && form.area) ||
    (step === 3 && form.service) ||
    (step === 4 && preferredDays.length > 0) ||
    (step === 5 && form.consent === "yes") ||
    step > 5;

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    if (files) Array.from(files).forEach((file) => payload.append("photos", file));
    const response = await fetch("/api/book-inspection/", { method: "POST", body: payload });
    const data = await response.json();
    if (!response.ok) {
      setStatus("error");
      setError(data.error || "The booking could not be saved.");
      return;
    }
    setReference(data.reference);
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className="border border-[var(--line)] bg-[var(--paper)] p-6">
        <h2 className="text-3xl">Inspection request received</h2>
        <p className="mt-3">Reference {reference}. Preferred days: {form.date} for {form.area}.</p>
        <p className="mt-3">The inspection is complimentary. We will attend at the next available opportunity and do not allocate a set appointment time. This request does not automatically constitute a formal quotation or guarantee installation availability.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-[var(--line)] bg-[var(--paper)] p-6 md:p-8">
      <ol className="booking-steps">
        {steps.map((label, index) => (
          <li key={label} className={index <= step ? "text-[var(--copper-dark)]" : "text-[var(--eucalyptus)]"}>{index + 1}. {label}</li>
        ))}
      </ol>
      <input className="hidden" tabIndex={-1} autoComplete="off" value={form.company} onChange={(event) => update("company", event.target.value)} />

      {step === 0 ? (
        <div className="grid gap-4">
          <h2 className="text-3xl">Customer details</h2>
          <label className="field">Full name<input value={form.name} onChange={(event) => update("name", event.target.value)} /></label>
          <label className="field">Email<input type="email" value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
          <label className="field">Mobile<input value={form.phone} onChange={(event) => update("phone", event.target.value)} /></label>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-4">
          <h2 className="text-3xl">Property location</h2>
          <label className="field">Street address<input value={form.address} onChange={(event) => update("address", event.target.value)} /></label>
          <label className="field">Suburb<input value={form.suburb} onChange={(event) => update("suburb", event.target.value)} /></label>
          <label className="field">State
            <select value={form.state} onChange={(event) => update("state", event.target.value)}>
              <option>VIC</option><option>QLD</option><option>NSW</option>
            </select>
          </label>
          <label className="field">Postcode<input value={form.postcode} onChange={(event) => update("postcode", event.target.value)} /></label>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-4">
          <h2 className="text-3xl">Service area</h2>
          {areas.map((area) => (
            <label key={area} className="flex items-center gap-3 border border-[var(--line)] p-3">
              <input type="radio" checked={form.area === area} onChange={() => update("area", area)} />
              {area}
            </label>
          ))}
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-4">
          <h2 className="text-3xl">Fencing requirements</h2>
          {["New Colorbond fence", "Colorbond fence replacement", "Colorbond gate", "Fence and gate", "Other Colorbond fencing enquiry"].map((service) => (
            <label key={service} className="flex items-center gap-3 border border-[var(--line)] p-3">
              <input type="radio" checked={form.service === service} onChange={() => update("service", service)} />
              {service}
            </label>
          ))}
          <label className="field">Approximate fence length<input value={form.length} onChange={(event) => update("length", event.target.value)} /></label>
          <label className="field">Preferred colour
            <select value={form.colour} onChange={(event) => update("colour", event.target.value)}>
              <option value="">Select a colour</option>
              {colours.filter((colour) => colour.official).map((colour) => <option key={colour.slug}>{colour.name}</option>)}
            </select>
          </label>
          <label className="field">Approximate fence height<input value={form.height} onChange={(event) => update("height", event.target.value)} /></label>
          <label className="field">Additional information<textarea value={form.notes} onChange={(event) => update("notes", event.target.value)} /></label>
          <label className="field">Photographs<input type="file" accept="image/*" multiple onChange={(event) => setFiles(event.target.files)} /></label>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="grid gap-4">
          <h2 className="text-3xl">Preferred inspection days</h2>
          <p>Site inspections are complimentary. We do not offer set appointment times. Select the days that suit you, and we will attend at the next available opportunity in {form.area}.</p>
          <div className="booking-days">
            {dates.map((date) => (
              <label key={date} className="booking-day">
                <input type="checkbox" checked={preferredDays.includes(date)} onChange={() => toggleDay(date)} />
                {date}
              </label>
            ))}
          </div>
        </div>
      ) : null}

      {step === 5 ? (
        <div>
          <h2 className="text-3xl">Confirm the inspection</h2>
          <p className="mt-3">{form.name} · {form.suburb} · {form.area} · Preferred days: {form.date}</p>
          <p className="mt-3">We will attend at the next available opportunity. A set appointment time is not allocated for this complimentary visit.</p>
          <label className="mt-4 flex items-start gap-3">
            <input type="checkbox" checked={form.consent === "yes"} onChange={(event) => update("consent", event.target.checked ? "yes" : "")} />
            I agree that Fencing.au may use these details to arrange a free site inspection and contact me. I understand the inspection is not automatically a formal quotation.
          </label>
        </div>
      ) : null}

      {status === "error" ? <p className="mt-4 text-[var(--copper-dark)]">{error}</p> : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {step > 0 ? <button type="button" className="btn btn-line" onClick={() => setStep((value) => value - 1)}>Back</button> : null}
        {step < 5 ? (
          <button type="button" className="btn btn-copper" disabled={!canContinue} onClick={() => setStep((value) => value + 1)}>Continue</button>
        ) : (
          <button type="submit" className="btn btn-copper" disabled={!canContinue || status === "sending"}>{status === "sending" ? "Sending" : "Confirm booking"}</button>
        )}
      </div>
    </form>
  );
}
