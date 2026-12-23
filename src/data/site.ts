export const site = {
  name: "Fencing.au",
  legalName: "Fencing.au",
  domain: "https://fencing.au",
  phoneDisplay: "0421 233 434",
  phoneInternational: "+61 421 233 434",
  phoneTel: "+61421233434",
  emails: [
    { label: "General enquiries", address: "enquiries@fencing.au" },
    { label: "Contact", address: "contact@fencing.au" },
    { label: "Quotations", address: "quotes@fencing.au" },
    { label: "Site inspections", address: "inspections@fencing.au" },
    { label: "Fence extensions", address: "extensions@fencing.au" },
    { label: "Gates", address: "gates@fencing.au" },
    { label: "Colours", address: "colours@fencing.au" },
    { label: "Sydney", address: "sydney@fencing.au" },
    { label: "Melbourne", address: "melbourne@fencing.au" },
    { label: "Brisbane", address: "brisbane@fencing.au" },
    { label: "Information", address: "info@fencing.au" },
    { label: "Sales", address: "sales@fencing.au" },
  ],
  licenceNsw: "269038C",
  licenceLabel: "Fencing Licence",
  abn: "76 612 245 594",
  tagline: "Australian Colorbond fencing, gates and fence extensions",
  description:
    "Fencing.au supplies and arranges installation of Colorbond fencing, matching gates and fence extensions for Sydney, Melbourne and Brisbane properties, with quotations prepared from project details and photographs.",
  markets: ["Sydney", "Melbourne", "Brisbane"] as const,
  futureMarkets: ["Adelaide", "Perth", "Canberra", "Gold Coast", "Newcastle", "Wollongong"],
  services: ["Colorbond fencing", "Colorbond gates", "Colorbond fence extensions"],
} as const;

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || site.domain;
}

export function licenceText() {
  return `${site.licenceLabel}: ${site.licenceNsw}`;
}

export function emailForPath(path: string) {
  const value = path.toLowerCase();
  if (value.includes("extension")) return site.emails[4];
  if (value.includes("gate")) return site.emails[5];
  if (value.includes("colour")) return site.emails[6];
  if (value.includes("quote")) return site.emails[2];
  if (value.includes("inspection") || value.includes("book-site")) return site.emails[3];
  if (value.includes("melbourne") || value.includes("/vic")) return site.emails[8];
  if (value.includes("brisbane") || value.includes("/qld")) return site.emails[9];
  if (value.includes("sydney") || value.includes("/nsw")) return site.emails[7];
  if (value.includes("contact")) return site.emails[1];
  if (value.includes("about") || value.includes("knowledge") || value.includes("privacy") || value.includes("terms")) {
    return site.emails[10];
  }
  return site.emails[0];
}
