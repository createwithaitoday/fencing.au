"use client";

import { FormEvent, useState } from "react";

export function QuickContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    const response = await fetch("/api/contact/", { method: "POST", body: data });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      setStatus("error");
      return;
    }
    setReference(payload.reference || "");
    setStatus("done");
    form.reset();
  }

  if (status === "done") {
    return (
      <div className="contact-success">
        <h2>Enquiry received</h2>
        <p>Your quick contact reference is {reference}. We will reply using the details you sent.</p>
      </div>
    );
  }

  return (
    <form className="quick-contact" onSubmit={onSubmit}>
      <label className="field">
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label className="field">
        Phone
        <input name="phone" required autoComplete="tel" />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="field">
        Suburb
        <input name="suburb" required />
      </label>
      <label className="field">
        How can we help?
        <textarea name="notes" rows={4} required />
      </label>
      <label className="contact-consent">
        <input type="checkbox" name="consent" value="yes" required />
        I agree that Fencing.au may contact me about this enquiry.
      </label>
      {status === "error" ? <p>The enquiry could not be sent. Please call 0421 233 434.</p> : null}
      <button className="btn btn-copper" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send quick contact"}
      </button>
    </form>
  );
}
