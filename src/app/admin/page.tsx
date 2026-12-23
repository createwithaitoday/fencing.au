import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { AdminBookings } from "@/components/AdminBookings";
import { listBookings } from "@/lib/bookings";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Lead administration",
  description: "Private lead administration for Fencing.au.",
  path: "/admin/",
  noIndex: true,
});

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;
  const password = process.env.ADMIN_PASSWORD;
  if (!password || key !== password) {
    return (
      <section className="wrap py-16">
        <h1 className="text-4xl">Administration</h1>
        <p className="mt-4">This area is private. Configure ADMIN_PASSWORD and open /admin/?key=your-password.</p>
      </section>
    );
  }

  const dir = path.join(process.cwd(), "data", "runtime", "leads");
  let files: string[] = [];
  try {
    files = (await readdir(dir)).filter((file) => file.endsWith(".json"));
  } catch {
    files = [];
  }
  const leads = await Promise.all(
    files.map(async (file) => JSON.parse(await readFile(path.join(dir, file), "utf8"))),
  );
  const bookings = await listBookings();

  return (
    <section className="wrap py-12">
      <h1 className="text-4xl">Leads</h1>
      <div className="mt-6 grid gap-4">
        {leads.map((lead) => (
          <article key={lead.reference} className="border border-[var(--line)] bg-[var(--paper)] p-4">
            <h2 className="text-2xl">{lead.reference}</h2>
            <p>{lead.fields?.name} · {lead.fields?.suburb} · {lead.fields?.service}</p>
            <p className="text-sm">{lead.createdAt}</p>
          </article>
        ))}
      </div>
      <h2 className="mt-12 text-4xl">Site inspections</h2>
      <p className="mt-3">Weekday appointment slots are configured in the availability file. Cancelled times return to the available list.</p>
      <AdminBookings bookings={bookings} adminKey={key} />
    </section>
  );
}
