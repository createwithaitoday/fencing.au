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
    { label: "Melbourne", address: "melbourne@fencing.au" },
    { label: "Brisbane", address: "brisbane@fencing.au" },
    { label: "Sydney", address: "sydney@fencing.au" },
    { label: "Information", address: "info@fencing.au" },
    { label: "Sales", address: "sales@fencing.au" },
  ],
  licenceNsw: "269038C",
  licenceLabel: "Fencing Licence",
  abn: "76 612 245 594",
  tagline: "Australian Colorbond fencing, gates and fence extensions",
  description:
    "Fencing.au supplies and arranges installation of Colorbond fencing, matching gates and fence extensions for Melbourne, Brisbane and Sydney properties, with quotations prepared from project details and photographs.",
  markets: ["Melbourne", "Brisbane", "Sydney"] as const,
  marketList: "Melbourne, Brisbane and Sydney",
  marketChoice: "Melbourne, Brisbane or Sydney",
  futureMarkets: ["Adelaide", "Perth", "Canberra", "Gold Coast", "Newcastle", "Wollongong"],
  services: ["Colorbond fencing", "Colorbond gates", "Colorbond fence extensions"],
  social: [
    { label: "YouTube", href: "https://www.youtube.com/@ColorbondFenceExtensions" },
    { label: "LinkedIn", href: "http://www.linkedin.com/pub/jye-fulton/57/623/472" },
    { label: "Google My Business", href: "https://www.google.com/maps/search/?api=1&query=Fencing+Sydney" },
    { label: "WhatsApp", href: "https://wa.me/61421233434" },
    { label: "X", href: "https://x.com/fencingsydney" },
  ],
} as const;

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || site.domain;
}

export function licenceText() {
  return `${site.licenceLabel}: ${site.licenceNsw}`;
}

export function abnText() {
  return "ABN Colorbond Fencing 76612245594";
}

function emailByAddress(address: string) {
  return site.emails.find((email) => email.address === address) || site.emails[0];
}

export function emailForPath(path: string) {
  const value = path.toLowerCase();
  if (value.includes("extension")) return emailByAddress("extensions@fencing.au");
  if (value.includes("gate")) return emailByAddress("gates@fencing.au");
  if (value.includes("colour")) return emailByAddress("colours@fencing.au");
  if (value.includes("quote")) return emailByAddress("quotes@fencing.au");
  if (value.includes("inspection") || value.includes("book-site")) return emailByAddress("inspections@fencing.au");
  if (value.includes("melbourne") || value.includes("/vic")) return emailByAddress("melbourne@fencing.au");
  if (value.includes("brisbane") || value.includes("/qld")) return emailByAddress("brisbane@fencing.au");
  if (value.includes("sydney") || value.includes("/nsw")) return emailByAddress("sydney@fencing.au");
  if (value.includes("contact")) return emailByAddress("contact@fencing.au");
  if (value.includes("about") || value.includes("knowledge") || value.includes("privacy") || value.includes("terms")) {
    return emailByAddress("info@fencing.au");
  }
  return emailByAddress("enquiries@fencing.au");
}
