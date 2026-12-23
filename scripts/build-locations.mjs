import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const csvPath = process.argv[2] || path.join(process.env.TEMP || "/tmp", "fencing-au-upgrade", "australian-postcodes.csv");
const csv = readFileSync(csvPath, "utf8");

function parse(line) {
  const cols = [];
  let cur = "";
  let q = false;
  for (const ch of line) {
    if (ch === '"') q = !q;
    else if (ch === "," && !q) {
      cols.push(cur);
      cur = "";
    } else cur += ch;
  }
  cols.push(cur);
  return cols;
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const councils = [
  { lga: "Sydney", slug: "city-of-sydney", name: "City of Sydney", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Inner West", slug: "inner-west-council", name: "Inner West Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Bayside (NSW)", slug: "bayside-council", name: "Bayside Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Burwood", slug: "burwood-council", name: "Burwood Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Canada Bay", slug: "canada-bay-council", name: "City of Canada Bay", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Canterbury-Bankstown", slug: "canterbury-bankstown-council", name: "Canterbury-Bankstown Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Cumberland", slug: "cumberland-city-council", name: "Cumberland City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Georges River", slug: "georges-river-council", name: "Georges River Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Strathfield", slug: "strathfield-council", name: "Strathfield Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Randwick", slug: "randwick-city-council", name: "Randwick City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Waverley", slug: "waverley-council", name: "Waverley Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Woollahra", slug: "woollahra-municipal-council", name: "Woollahra Municipal Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Blacktown", slug: "blacktown-city-council", name: "Blacktown City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Parramatta", slug: "parramatta-council", name: "City of Parramatta", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Ryde", slug: "city-of-ryde", name: "City of Ryde", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Hunters Hill", slug: "hunters-hill-council", name: "Hunters Hill Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Lane Cove", slug: "lane-cove-council", name: "Lane Cove Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Mosman", slug: "mosman-council", name: "Mosman Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "North Sydney", slug: "north-sydney-council", name: "North Sydney Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Northern Beaches", slug: "northern-beaches-council", name: "Northern Beaches Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Willoughby", slug: "willoughby-city-council", name: "Willoughby City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Hornsby", slug: "hornsby-shire-council", name: "Hornsby Shire Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Ku-ring-gai", slug: "ku-ring-gai-council", name: "Ku-ring-gai Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "The Hills", slug: "the-hills-shire-council", name: "The Hills Shire Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Penrith", slug: "penrith-city-council", name: "Penrith City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Fairfield", slug: "fairfield-city-council", name: "Fairfield City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Liverpool", slug: "liverpool-city-council", name: "Liverpool City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Campbelltown (NSW)", slug: "campbelltown-city-council", name: "Campbelltown City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Camden", slug: "camden-council", name: "Camden Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Sutherland", slug: "sutherland-shire-council", name: "Sutherland Shire Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Hawkesbury", slug: "hawkesbury-city-council", name: "City of Hawkesbury", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Blue Mountains", slug: "blue-mountains-city-council", name: "Blue Mountains City Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Wollondilly", slug: "wollondilly-shire-council", name: "Wollondilly Shire Council", market: "sydney", region: "Greater Sydney", classification: "metropolitan" },
  { lga: "Central Coast (NSW)", slug: "central-coast-council", name: "Central Coast Council", market: "sydney", region: "Central Coast", classification: "regional" },
  { lga: "Newcastle", slug: "city-of-newcastle", name: "City of Newcastle", market: "sydney", region: "Newcastle", classification: "regional" },
  { lga: "Wollongong", slug: "wollongong-city-council", name: "Wollongong City Council", market: "sydney", region: "Wollongong", classification: "regional" },
  { lga: "Shellharbour", slug: "shellharbour-city-council", name: "Shellharbour City Council", market: "sydney", region: "Wollongong", classification: "regional" },
  { lga: "Kiama", slug: "kiama-municipal-council", name: "Kiama Municipal Council", market: "sydney", region: "Wollongong", classification: "regional" },

  { lga: "Melbourne", slug: "city-of-melbourne", name: "City of Melbourne", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Port Phillip", slug: "city-of-port-phillip", name: "City of Port Phillip", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Yarra", slug: "city-of-yarra", name: "City of Yarra", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Stonnington", slug: "city-of-stonnington", name: "City of Stonnington", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Boroondara", slug: "city-of-boroondara", name: "City of Boroondara", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Darebin", slug: "city-of-darebin", name: "City of Darebin", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Merri-bek", slug: "merri-bek-city-council", name: "Merri-bek City Council", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Moonee Valley", slug: "city-of-moonee-valley", name: "City of Moonee Valley", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Maribyrnong", slug: "city-of-maribyrnong", name: "City of Maribyrnong", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Hobsons Bay", slug: "city-of-hobsons-bay", name: "City of Hobsons Bay", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Brimbank", slug: "city-of-brimbank", name: "City of Brimbank", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Melton", slug: "city-of-melton", name: "City of Melton", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Wyndham", slug: "city-of-wyndham", name: "City of Wyndham", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Hume", slug: "city-of-hume", name: "City of Hume", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Whittlesea", slug: "city-of-whittlesea", name: "City of Whittlesea", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Banyule", slug: "city-of-banyule", name: "City of Banyule", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Nillumbik", slug: "nillumbik-shire-council", name: "Nillumbik Shire Council", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Manningham", slug: "city-of-manningham", name: "City of Manningham", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Whitehorse", slug: "city-of-whitehorse", name: "City of Whitehorse", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Monash", slug: "city-of-monash", name: "City of Monash", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Knox", slug: "city-of-knox", name: "City of Knox", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Maroondah", slug: "city-of-maroondah", name: "City of Maroondah", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Greater Dandenong", slug: "city-of-greater-dandenong", name: "City of Greater Dandenong", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Casey", slug: "city-of-casey", name: "City of Casey", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Frankston", slug: "city-of-frankston", name: "City of Frankston", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Kingston (Vic.)", slug: "city-of-kingston", name: "City of Kingston", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Bayside (Vic.)", slug: "city-of-bayside", name: "City of Bayside", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Glen Eira", slug: "city-of-glen-eira", name: "City of Glen Eira", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Cardinia", slug: "cardinia-shire-council", name: "Cardinia Shire Council", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Yarra Ranges", slug: "yarra-ranges-shire-council", name: "Yarra Ranges Shire Council", market: "melbourne", region: "Greater Melbourne", classification: "metropolitan" },
  { lga: "Greater Geelong", slug: "city-of-greater-geelong", name: "City of Greater Geelong", market: "melbourne", region: "Geelong", classification: "regional" },
  { lga: "Macedon Ranges", slug: "macedon-ranges-shire-council", name: "Macedon Ranges Shire Council", market: "melbourne", region: "Macedon Ranges", classification: "regional" },
  { lga: "Mitchell", slug: "mitchell-shire-council", name: "Mitchell Shire Council", market: "melbourne", region: "Mitchell Shire", classification: "regional" },
  { lga: "Mornington Peninsula", slug: "mornington-peninsula-shire-council", name: "Mornington Peninsula Shire Council", market: "melbourne", region: "Mornington Peninsula", classification: "regional" },
  { lga: "Bass Coast", slug: "bass-coast-shire-council", name: "Bass Coast Shire Council", market: "melbourne", region: "Bass Coast", classification: "regional" },
  { lga: "Surf Coast", slug: "surf-coast-shire-council", name: "Surf Coast Shire Council", market: "melbourne", region: "Surf Coast", classification: "regional" },
  { lga: "Ballarat", slug: "city-of-ballarat", name: "City of Ballarat", market: "melbourne", region: "Ballarat", classification: "regional" },
  { lga: "Greater Bendigo", slug: "city-of-greater-bendigo", name: "City of Greater Bendigo", market: "melbourne", region: "Bendigo", classification: "regional" },
  { lga: "Moorabool", slug: "moorabool-shire-council", name: "Moorabool Shire Council", market: "melbourne", region: "Bacchus Marsh", classification: "regional" },

  { lga: "Brisbane", slug: "brisbane-city-council", name: "Brisbane City Council", market: "brisbane", region: "Greater Brisbane", classification: "metropolitan" },
  { lga: "Gold Coast", slug: "city-of-gold-coast", name: "City of Gold Coast", market: "brisbane", region: "Gold Coast", classification: "regional" },
  { lga: "Logan", slug: "logan-city-council", name: "Logan City Council", market: "brisbane", region: "Logan", classification: "regional" },
  { lga: "Moreton Bay", slug: "city-of-moreton-bay", name: "City of Moreton Bay", market: "brisbane", region: "Moreton Bay", classification: "regional" },
  { lga: "Redland", slug: "redland-city-council", name: "Redland City Council", market: "brisbane", region: "Redland City", classification: "regional" },
  { lga: "Ipswich", slug: "ipswich-city-council", name: "Ipswich City Council", market: "brisbane", region: "Ipswich", classification: "regional" },
  { lga: "Sunshine Coast", slug: "sunshine-coast-council", name: "Sunshine Coast Council", market: "brisbane", region: "Sunshine Coast", classification: "regional" },
  { lga: "Noosa", slug: "noosa-shire-council", name: "Noosa Shire Council", market: "brisbane", region: "Noosa", classification: "regional" },
  { lga: "Scenic Rim", slug: "scenic-rim-regional-council", name: "Scenic Rim Regional Council", market: "brisbane", region: "Scenic Rim", classification: "regional" },
  { lga: "Somerset", slug: "somerset-regional-council", name: "Somerset Regional Council", market: "brisbane", region: "Somerset", classification: "regional" },
  { lga: "Lockyer Valley", slug: "lockyer-valley-regional-council", name: "Lockyer Valley Regional Council", market: "brisbane", region: "Lockyer Valley", classification: "regional" },
  { lga: "Toowoomba", slug: "toowoomba-regional-council", name: "Toowoomba Regional Council", market: "brisbane", region: "Toowoomba", classification: "regional" },
];

const councilByKey = new Map(councils.map((council) => [`${council.market === "melbourne" ? "VIC" : council.market === "brisbane" ? "QLD" : "NSW"}|${council.lga}`, council]));

const lines = csv.trim().split(/\r?\n/).slice(1);
const suburbs = [];
const seen = new Set();
let duplicates = 0;
const missingCouncils = councils.filter((council) => {
  const state = council.market === "melbourne" ? "VIC" : council.market === "brisbane" ? "QLD" : "NSW";
  return !lines.some((line) => {
    const cols = parse(line);
    return cols[4] === state && cols[7] === council.lga;
  });
});

for (const line of lines) {
  const cols = parse(line);
  const name = cols[1];
  const state = cols[4];
  const lga = cols[7];
  const postcode = cols[8];
  const lat = Number(cols[9]);
  const lng = Number(cols[10]);
  const council = councilByKey.get(`${state}|${lga}`);
  if (!council || !name || !postcode) continue;
  if (/^(PO Box|GPO|Locked Bag)/i.test(name)) continue;
  const slug = slugify(name);
  const key = `${council.market}|${slug}`;
  if (seen.has(key)) {
    duplicates += 1;
    continue;
  }
  seen.add(key);
  suburbs.push({
    id: `${council.market}-${slug}`,
    name,
    slug,
    postcode,
    state,
    councilSlug: council.slug,
    councilName: council.name,
    market: council.market,
    region: council.region,
    classification: council.classification,
    latitude: Number.isFinite(lat) ? lat : null,
    longitude: Number.isFinite(lng) ? lng : null,
    status: council.market === "brisbane" || council.classification === "metropolitan" ? "active" : "planned",
    seoUrl: `/locations/${council.market}/${slug}/`,
  });
}

const byCouncil = {};
for (const suburb of suburbs) {
  byCouncil[suburb.councilSlug] ||= [];
  byCouncil[suburb.councilSlug].push(suburb);
}
for (const suburb of suburbs) {
  const peers = (byCouncil[suburb.councilSlug] || []).filter((item) => item.slug !== suburb.slug).slice(0, 6);
  suburb.nearby = peers.map((item) => item.name);
}

const db = {
  source: "DataTroves Australian postcodes, derived from GeoNames, CC-BY-4.0, built 2 Dec 2026",
  generatedAt: new Date().toISOString(),
  councils: councils.map((council) => ({
    ...council,
    suburbCount: (byCouncil[council.slug] || []).length,
    seoUrl: `/locations/${council.market}/${council.slug}/`,
  })),
  suburbs,
  stats: {
    councils: councils.length,
    suburbs: suburbs.length,
    duplicatesRemoved: duplicates,
    missingCouncils: missingCouncils.map((council) => council.name),
    sydney: suburbs.filter((item) => item.market === "sydney").length,
    melbourne: suburbs.filter((item) => item.market === "melbourne").length,
    brisbane: suburbs.filter((item) => item.market === "brisbane").length,
  },
};

mkdirSync(path.join(process.cwd(), "src", "data"), { recursive: true });
writeFileSync(path.join(process.cwd(), "src", "data", "location-db.json"), JSON.stringify(db));
console.log(JSON.stringify(db.stats, null, 2));
