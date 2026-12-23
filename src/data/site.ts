export const site = {
  name: "Fencing.au",
  legalName: "Fencing.au",
  domain: "https://fencing.au",
  phoneDisplay: "0421 233 434",
  phoneInternational: "+61 421 233 434",
  phoneTel: "+61421233434",
  emails: [
    { label: "General enquiries", address: "fencingsydney@gmail.com" },
    { label: "Fence extensions", address: "colorbondfenceextensions@gmail.com" },
  ],
  licenceNsw: "269038C",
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
