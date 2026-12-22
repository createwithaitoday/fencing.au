import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export type LeadRecord = {
  id: string;
  reference: string;
  status: "New";
  createdAt: string;
  fields: Record<string, string>;
  photos: string[];
  fencingOs: { attempted: boolean; ok: boolean; detail: string };
};

const leadsDir = path.join(process.cwd(), "data", "runtime", "leads");
const uploadsDir = path.join(process.cwd(), "data", "runtime", "uploads");

export async function saveLead(fields: Record<string, string>, photos: { name: string; bytes: Buffer }[]) {
  await mkdir(leadsDir, { recursive: true });
  await mkdir(uploadsDir, { recursive: true });
  const id = randomUUID();
  const reference = `FA-${id.slice(0, 8).toUpperCase()}`;
  const savedPhotos: string[] = [];

  for (const photo of photos) {
    const safe = photo.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const filename = `${reference}-${safe}`;
    await writeFile(path.join(uploadsDir, filename), photo.bytes);
    savedPhotos.push(filename);
  }

  const fencingOs = await sendToFencingOs(fields, savedPhotos);
  const record: LeadRecord = {
    id,
    reference,
    status: "New",
    createdAt: new Date().toISOString(),
    fields,
    photos: savedPhotos,
    fencingOs,
  };
  await writeFile(path.join(leadsDir, `${reference}.json`), JSON.stringify(record, null, 2));
  return record;
}

async function sendToFencingOs(fields: Record<string, string>, photos: string[]) {
  const url = process.env.FENCINGOS_API_URL;
  const key = process.env.FENCINGOS_API_KEY;
  if (!url || !key) {
    return {
      attempted: false,
      ok: false,
      detail: "FencingOS API URL or key is not configured. Lead stored locally only.",
    };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({ fields, photos }),
    });
    return {
      attempted: true,
      ok: response.ok,
      detail: `FencingOS responded with ${response.status}`,
    };
  } catch (error) {
    return {
      attempted: true,
      ok: false,
      detail: error instanceof Error ? error.message : "FencingOS request failed",
    };
  }
}
