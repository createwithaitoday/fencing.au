"use client";

import { FormEvent, useMemo, useState } from "react";
import { colours } from "@/data/colours";
import { extensionStyles, postProfiles } from "@/data/extensions";

const services = [
  "New Colorbond fencing",
  "Colorbond fence replacement",
  "Colorbond fence repair",
  "Colorbond pedestrian gate",
  "Colorbond double gate",
  "Colorbond gate repair",
  "Colorbond fence extension",
  "Fence and gate package",
  "Other Colorbond fencing enquiry",
];

const steps = ["Service", "Location", "Project", "Photographs", "Confirm"];

type FormState = Record<string, string>;

export function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<FileList | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [reference, setReference] = useState("");
  const [form, setForm] = useState<FormState>({
    service: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    suburb: "",
    state: "VIC",
    postcode: "",
    length: "",
    height: "",
    colour: "",
    profile: "",
    removal: "",
    access: "",
    ground: "",
    gateType: "",
    gateWidth: "",
    gateHeight: "",
    extensionStyle: "",
    extensionHeight: "",
    panels: "",
    panelLength: "",
    postProfile: "",
    existingFence: "",
    supplyType: "",
    notes: "",
    consent: "",
  });

  const isExtension = form.service.includes("extension");
  const isGate = form.service.includes("gate") && !form.service.includes("package");

  function update(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  const canContinue = useMemo(() => {
    if (step === 0) return Boolean(form.service);
    if (step === 1) return Boolean(form.name && form.email && form.phone && form.suburb && form.state && form.postcode);
    if (step === 4) return form.consent === "yes";
    return true;
  }, [form, step]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    payload.append("sourceUrl", window.location.href);
    payload.append("landingPage", sessionStorage.getItem("landingPage") || window.location.pathname);
    payload.append("referrer", document.referrer);
    payload.append("utm", sessionStorage.getItem("utm") || "");
    if (files) Array.from(files).forEach((file) => payload.append("photos", file));
    const response = await fetch("/api/quote/", { method: "POST", body: payload });
    const data = await response.json();
    if (!response.ok) {
      setStatus("error");
      return;
    }
    setReference(data.reference);
    setStatus("done");
    window.dispatchEvent(new CustomEvent("fencingau:lead", { detail: { service: form.service } }));
  }

  if (status === "done") {
    return (
      <div className="border border-[var(--line)] bg-[var(--paper)] p-8">
        <p className="kicker">Enquiry received</p>
        <h2 className="mt-2 text-4xl">Thank you. Your quotation request is in.</h2>
        <p className="mt-4">Reference {reference}. We will review the details and contact you on the phone or email provided.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-[var(--line)] bg-[var(--paper)] p-6 md:p-8">
      <ol className="mb-6 grid grid-cols-5 gap-2 text-xs uppercase tracking-wider">
        {steps.map((label, index) => (
          <li key={label} className={index <= step ? "text-[var(--copper-dark)]" : "text-[var(--eucalyptus)]"}>
            {index + 1}. {label}
          </li>
        ))}
      </ol>

      {step === 0 ? (
        <fieldset className="grid gap-3">
          <legend className="display mb-3 text-3xl">What do you need?</legend>
          {services.map((service) => (
            <label key={service} className="flex items-center gap-3 border border-[var(--line)] p-3">
              <input
                type="radio"
                name="service"
                checked={form.service === service}
                onChange={() => update("service", service)}
              />
              {service}
            </label>
          ))}
        </fieldset>
      ) : null}

      {step === 1 ? (
        <div className="grid gap-4 md:grid-cols-2">
          <h2 className="display text-3xl md:col-span-2">Where is the property?</h2>
          {[
            ["name", "Name"],
            ["email", "Email"],
            ["phone", "Phone"],
            ["address", "Street address"],
            ["suburb", "Suburb"],
            ["postcode", "Postcode"],
          ].map(([name, label]) => (
            <label key={name} className="field">
              {label}
              <input value={form[name]} onChange={(event) => update(name, event.target.value)} required={name !== "address"} />
            </label>
          ))}
          <label className="field">
            State
            <select value={form.state} onChange={(event) => update("state", event.target.value)}>
              <option>VIC</option>
              <option>QLD</option>
              <option>NSW</option>
              <option>SA</option>
              <option>WA</option>
              <option>ACT</option>
              <option>TAS</option>
              <option>NT</option>
            </select>
          </label>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-4 md:grid-cols-2">
          <h2 className="display text-3xl md:col-span-2">Project details</h2>
          {!isExtension && !isGate ? (
            <>
              <label className="field">Approximate length<input value={form.length} onChange={(e) => update("length", e.target.value)} /></label>
              <label className="field">Desired height<input value={form.height} onChange={(e) => update("height", e.target.value)} /></label>
              <label className="field">Colour
                <select value={form.colour} onChange={(e) => update("colour", e.target.value)}>
                  <option value="">Select</option>
                  {colours.filter((colour) => colour.official).map((colour) => <option key={colour.slug}>{colour.name}</option>)}
                </select>
              </label>
              <label className="field">Fence profile
                <select value={form.profile} onChange={(e) => update("profile", e.target.value)}>
                  <option value="">Select</option>
                  <option>Standard / Trimdek</option>
                  <option>New Style / Zig Zag</option>
                  <option>Not sure</option>
                </select>
              </label>
              <label className="field">Existing fence removal<input value={form.removal} onChange={(e) => update("removal", e.target.value)} /></label>
              <label className="field">Access<input value={form.access} onChange={(e) => update("access", e.target.value)} /></label>
              <label className="field md:col-span-2">Ground conditions<input value={form.ground} onChange={(e) => update("ground", e.target.value)} /></label>
            </>
          ) : null}
          {isGate ? (
            <>
              <label className="field">Single or double
                <select value={form.gateType} onChange={(e) => update("gateType", e.target.value)}>
                  <option value="">Select</option>
                  <option>Single / pedestrian</option>
                  <option>Double</option>
                </select>
              </label>
              <label className="field">Approximate width<input value={form.gateWidth} onChange={(e) => update("gateWidth", e.target.value)} /></label>
              <label className="field">Approximate height<input value={form.gateHeight} onChange={(e) => update("gateHeight", e.target.value)} /></label>
              <label className="field">Colour<input value={form.colour} onChange={(e) => update("colour", e.target.value)} /></label>
              <label className="field md:col-span-2">Existing gate removal and other requirements<textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} /></label>
            </>
          ) : null}
          {isExtension ? (
            <>
              <label className="field">Extension style
                <select value={form.extensionStyle} onChange={(e) => update("extensionStyle", e.target.value)}>
                  <option value="">Select</option>
                  {extensionStyles.map((style) => <option key={style.slug}>{style.name}</option>)}
                </select>
              </label>
              <label className="field">Height
                <select value={form.extensionHeight} onChange={(e) => update("extensionHeight", e.target.value)}>
                  <option value="">Select</option>
                  <option>300mm</option>
                  <option>600mm</option>
                </select>
              </label>
              <label className="field">Number of panels<input value={form.panels} onChange={(e) => update("panels", e.target.value)} /></label>
              <label className="field">Panel length
                <select value={form.panelLength} onChange={(e) => update("panelLength", e.target.value)}>
                  <option value="">Select</option>
                  <option>Standard, about 2.36m</option>
                  <option>Extended, about 3.1m</option>
                  <option>Not sure</option>
                </select>
              </label>
              <label className="field">Existing post profile
                <select value={form.postProfile} onChange={(e) => update("postProfile", e.target.value)}>
                  <option value="">Select</option>
                  {postProfiles.map((profile) => <option key={profile}>{profile}</option>)}
                </select>
              </label>
              <label className="field">Existing fence type<input value={form.existingFence} onChange={(e) => update("existingFence", e.target.value)} /></label>
              <label className="field">Desired colour<input value={form.colour} onChange={(e) => update("colour", e.target.value)} /></label>
              <label className="field">Supply option
                <select value={form.supplyType} onChange={(e) => update("supplyType", e.target.value)}>
                  <option value="">Select</option>
                  <option>Supply only / DIY</option>
                  <option>Supply and installation</option>
                </select>
              </label>
            </>
          ) : null}
        </div>
      ) : null}

      {step === 3 ? (
        <div>
          <h2 className="display text-3xl">Upload photographs</h2>
          <p className="mt-3">Add photos of the existing fence, posts, measurements, property, access or gate. JPG, PNG, WEBP and HEIC are accepted, up to 8 files and 8MB each.</p>
          <input className="mt-4" type="file" accept="image/*" multiple capture="environment" onChange={(event) => setFiles(event.target.files)} />
        </div>
      ) : null}

      {step === 4 ? (
        <div>
          <h2 className="display text-3xl">Confirm the enquiry</h2>
          <dl className="mt-4 grid gap-2 text-sm">
            {Object.entries(form).filter(([key, value]) => value && key !== "consent").map(([key, value]) => (
              <div key={key} className="grid grid-cols-[140px_1fr] gap-3 border-b border-[var(--line)] py-2">
                <dt className="font-semibold">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <label className="mt-4 flex items-start gap-3">
            <input type="checkbox" checked={form.consent === "yes"} onChange={(event) => update("consent", event.target.checked ? "yes" : "")} />
            I agree that Fencing.au may use these details to prepare a quotation and contact me about this enquiry.
          </label>
        </div>
      ) : null}

      {status === "error" ? <p className="mt-4 text-[var(--copper-dark)]">The enquiry could not be sent. Please call 0421 233 434.</p> : null}

      <div className="mt-6 flex flex-wrap gap-3">
        {step > 0 ? (
          <button type="button" className="btn btn-line" onClick={() => setStep((value) => value - 1)}>
            Back
          </button>
        ) : null}
        {step < 4 ? (
          <button type="button" className="btn btn-copper" disabled={!canContinue} onClick={() => setStep((value) => value + 1)}>
            Continue
          </button>
        ) : (
          <button type="submit" className="btn btn-copper" disabled={!canContinue || status === "sending"}>
            {status === "sending" ? "Sending" : "Submit enquiry"}
          </button>
        )}
        {step === 4 ? (
          <button type="button" className="btn btn-line" onClick={() => setStep(0)}>
            Edit
          </button>
        ) : null}
      </div>
    </form>
  );
}
