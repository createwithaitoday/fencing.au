import db from "@/data/location-db.json";

export type ServiceStatus = "active" | "planned" | "inactive";

export type CouncilRecord = {
  lga: string;
  slug: string;
  name: string;
  market: "sydney" | "melbourne" | "brisbane";
  region: string;
  classification: "metropolitan" | "regional";
  suburbCount: number;
  seoUrl: string;
};

export type SuburbRecord = {
  id: string;
  name: string;
  slug: string;
  postcode: string;
  state: string;
  councilSlug: string;
  councilName: string;
  market: "sydney" | "melbourne" | "brisbane";
  region: string;
  classification: "metropolitan" | "regional";
  latitude: number | null;
  longitude: number | null;
  status: ServiceStatus;
  seoUrl: string;
  nearby: string[];
};

export const locationDb = db as {
  source: string;
  generatedAt: string;
  councils: CouncilRecord[];
  suburbs: SuburbRecord[];
  stats: Record<string, number | string[]>;
};

export const regions = [
  { market: "sydney", slug: "greater-sydney", name: "Greater Sydney", match: (item: SuburbRecord) => item.region === "Greater Sydney" },
  { market: "sydney", slug: "western-sydney", name: "Western Sydney", councils: ["blacktown-city-council", "parramatta-council", "cumberland-city-council", "fairfield-city-council", "penrith-city-council"] },
  { market: "sydney", slug: "south-west-sydney", name: "South-West Sydney", councils: ["liverpool-city-council", "campbelltown-city-council", "camden-council", "wollondilly-shire-council"] },
  { market: "sydney", slug: "north-sydney", name: "North Sydney", councils: ["north-sydney-council", "willoughby-city-council", "lane-cove-council", "ku-ring-gai-council", "hornsby-shire-council", "mosman-council"] },
  { market: "sydney", slug: "northern-beaches", name: "Northern Beaches", councils: ["northern-beaches-council"] },
  { market: "sydney", slug: "eastern-suburbs", name: "Eastern Suburbs", councils: ["randwick-city-council", "waverley-council", "woollahra-municipal-council"] },
  { market: "sydney", slug: "southern-sydney", name: "Southern Sydney", councils: ["sutherland-shire-council", "georges-river-council", "bayside-council"] },
  { market: "sydney", slug: "hills-district", name: "Hills District", councils: ["the-hills-shire-council"] },
  { market: "sydney", slug: "central-coast", name: "Central Coast", councils: ["central-coast-council"] },
  { market: "sydney", slug: "newcastle", name: "Newcastle", councils: ["city-of-newcastle"] },
  { market: "sydney", slug: "wollongong", name: "Wollongong", councils: ["wollongong-city-council", "shellharbour-city-council", "kiama-municipal-council"] },
  { market: "melbourne", slug: "greater-melbourne", name: "Greater Melbourne", match: (item: SuburbRecord) => item.region === "Greater Melbourne" },
  { market: "melbourne", slug: "inner-melbourne", name: "Inner Melbourne", councils: ["city-of-melbourne", "city-of-port-phillip", "city-of-yarra", "city-of-stonnington"] },
  { market: "melbourne", slug: "western-melbourne", name: "Western Melbourne", councils: ["city-of-wyndham", "city-of-melton", "city-of-brimbank", "city-of-hobsons-bay", "city-of-maribyrnong"] },
  { market: "melbourne", slug: "northern-melbourne", name: "Northern Melbourne", councils: ["city-of-hume", "city-of-whittlesea", "city-of-darebin", "city-of-banyule", "merri-bek-city-council"] },
  { market: "melbourne", slug: "eastern-melbourne", name: "Eastern Melbourne", councils: ["city-of-whitehorse", "city-of-manningham", "city-of-knox", "city-of-maroondah", "city-of-boroondara"] },
  { market: "melbourne", slug: "south-eastern-melbourne", name: "South-Eastern Melbourne", councils: ["city-of-casey", "city-of-greater-dandenong", "city-of-frankston", "city-of-kingston", "cardinia-shire-council"] },
  { market: "melbourne", slug: "geelong", name: "Geelong", councils: ["city-of-greater-geelong"] },
  { market: "melbourne", slug: "mornington-peninsula", name: "Mornington Peninsula", councils: ["mornington-peninsula-shire-council"] },
  { market: "melbourne", slug: "melton-western-growth", name: "Melton and Western Growth Corridor", councils: ["city-of-melton", "city-of-wyndham"] },
  { market: "melbourne", slug: "macedon-ranges", name: "Macedon Ranges", councils: ["macedon-ranges-shire-council"] },
  { market: "melbourne", slug: "ballarat", name: "Ballarat", councils: ["city-of-ballarat"] },
  { market: "brisbane", slug: "greater-brisbane", name: "Greater Brisbane", councils: ["brisbane-city-council"] },
  { market: "brisbane", slug: "north-brisbane", name: "North Brisbane", match: (item: SuburbRecord) => item.councilSlug === "brisbane-city-council" && (item.latitude ?? 0) > -27.42 },
  { market: "brisbane", slug: "south-brisbane", name: "South Brisbane", match: (item: SuburbRecord) => item.councilSlug === "brisbane-city-council" && (item.latitude ?? 0) < -27.5 },
  { market: "brisbane", slug: "east-brisbane", name: "East Brisbane", match: (item: SuburbRecord) => item.councilSlug === "brisbane-city-council" && (item.longitude ?? 0) > 153.08 },
  { market: "brisbane", slug: "west-brisbane", name: "West Brisbane", match: (item: SuburbRecord) => item.councilSlug === "brisbane-city-council" && (item.longitude ?? 0) < 152.98 },
  { market: "brisbane", slug: "gold-coast", name: "Gold Coast", councils: ["city-of-gold-coast"] },
  { market: "brisbane", slug: "surfers-paradise", name: "Surfers Paradise", match: (item: SuburbRecord) => item.slug === "surfers-paradise" || item.nearby.includes("Surfers Paradise") },
  { market: "brisbane", slug: "logan", name: "Logan", councils: ["logan-city-council"] },
  { market: "brisbane", slug: "ipswich", name: "Ipswich", councils: ["ipswich-city-council"] },
  { market: "brisbane", slug: "moreton-bay", name: "Moreton Bay", councils: ["city-of-moreton-bay"] },
  { market: "brisbane", slug: "redcliffe", name: "Redcliffe", match: (item: SuburbRecord) => item.slug === "redcliffe" || item.name === "Redcliffe" },
  { market: "brisbane", slug: "sunshine-coast", name: "Sunshine Coast", councils: ["sunshine-coast-council"] },
  { market: "brisbane", slug: "noosa", name: "Noosa", councils: ["noosa-shire-council"] },
  { market: "brisbane", slug: "scenic-rim", name: "Scenic Rim", councils: ["scenic-rim-regional-council"] },
  { market: "brisbane", slug: "toowoomba", name: "Toowoomba", councils: ["toowoomba-regional-council"] },
] as const;

export function getCouncil(market: string, slug: string) {
  return locationDb.councils.find((council) => council.market === market && council.slug === slug);
}

export function getRegion(market: string, slug: string) {
  return regions.find((region) => region.market === market && region.slug === slug);
}

export function regionUrl(market: string, slug: string) {
  return `/locations/${market}/regions/${slug}/`;
}

export function existingSuburbPath(market: string, slug: string) {
  return `/${market}/${slug}/`;
}

export function getSuburbRecord(market: string, slug: string) {
  return locationDb.suburbs.find((suburb) => suburb.market === market && suburb.slug === slug);
}

export function suburbsForCouncil(councilSlug: string) {
  return locationDb.suburbs.filter((suburb) => suburb.councilSlug === councilSlug);
}

export function suburbsForRegion(region: (typeof regions)[number]) {
  if ("councils" in region && region.councils) {
    return locationDb.suburbs.filter((suburb) => region.councils.includes(suburb.councilSlug as never));
  }
  if ("match" in region && region.match) {
    return locationDb.suburbs.filter(region.match);
  }
  return [];
}

export function searchLocations(query: string, limit = 12) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return locationDb.suburbs
    .filter((suburb) => `${suburb.name} ${suburb.postcode} ${suburb.councilName} ${suburb.region}`.toLowerCase().includes(q))
    .slice(0, limit);
}

export function marketCounts() {
  return {
    sydney: locationDb.suburbs.filter((item) => item.market === "sydney").length,
    melbourne: locationDb.suburbs.filter((item) => item.market === "melbourne").length,
    brisbane: locationDb.suburbs.filter((item) => item.market === "brisbane").length,
  };
}
