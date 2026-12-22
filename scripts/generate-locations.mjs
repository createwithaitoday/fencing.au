import fs from "node:fs";
import path from "node:path";

const melbourne = [
  ["werribee", "Werribee", "Western Melbourne", "Werribee sits on the western growth corridor, with established streets near the river and newer housing further out.", "Hoppers Crossing, Tarneit and Wyndham Vale", "Many Werribee blocks combine older paling fences with newer Colorbond boundaries on adjoining estates."],
  ["hoppers-crossing", "Hoppers Crossing", "Western Melbourne", "Hoppers Crossing is an established western suburb with a mix of family homes, unit sites and later infill.", "Werribee, Tarneit and Point Cook", "Side and rear boundaries here often need a tidy privacy fence between closely spaced houses."],
  ["tarneit", "Tarneit", "Western Melbourne", "Tarneit has grown quickly through new estates, where boundary fencing is often required soon after handover.", "Truganina, Hoppers Crossing and Werribee", "New Tarneit homes commonly need a full Colorbond boundary, matching gates and later height extensions."],
  ["truganina", "Truganina", "Western Melbourne", "Truganina is a western growth suburb with many recently completed houses and remaining vacant lots.", "Tarneit, Williams Landing and Deer Park", "Estate fencing in Truganina is often incomplete at settlement, so quotations usually start with photographs of each boundary."],
  ["point-cook", "Point Cook", "Western Melbourne", "Point Cook combines coastal-edge housing with large residential estates west of the bay.", "Williams Landing, Sanctuary Lakes and Werribee", "Wind exposure on more open Point Cook streets makes post condition and fence height worth checking before an extension is specified."],
  ["wyndham-vale", "Wyndham Vale", "Western Melbourne", "Wyndham Vale includes newer residential pockets and larger blocks toward the western fringe.", "Werribee, Manor Lakes and Tarneit", "Longer rear boundaries are common, so panel counts and access for installation need to be confirmed from photographs or a site measure."],
  ["melton", "Melton", "Western Melbourne", "Melton covers established streets and expanding residential areas west of Melbourne.", "Melton South, Kurunjang and Caroline Springs", "Some Melton properties have longer boundaries and mixed fence types, so replacement and extension work are both common enquiry types."],
  ["caroline-springs", "Caroline Springs", "Western Melbourne", "Caroline Springs is a planned western suburb with consistent residential streets and estate housing.", "Deer Park, Taylors Hill and Burnside", "Matching an existing estate fence colour and profile is a frequent request in Caroline Springs."],
  ["sunshine", "Sunshine", "Western Melbourne", "Sunshine is an established inner-west suburb with older housing, renovations and compact blocks.", "Albion, Sunshine North and Footscray", "Narrow side access is common, which affects how materials and old fence removal are planned."],
  ["deer-park", "Deer Park", "Western Melbourne", "Deer Park sits between established western streets and newer estates toward Caroline Springs.", "Sunshine West, Ravenhall and Caroline Springs", "Boundary work here often involves replacing tired timber fences with Colorbond on standard residential lots."],
  ["altona", "Altona", "Western Melbourne", "Altona includes bayside streets and established residential pockets inland from the coast.", "Altona North, Seaholme and Newport", "Coastal air and older fences make condition checks important before deciding between repair, extension or replacement."],
  ["footscray", "Footscray", "Western Melbourne", "Footscray has compact inner-west blocks, renovated cottages and newer townhouse sites.", "Seddon, West Footscray and Maidstone", "Tight access and shared boundaries mean gate width and fence alignment need careful measurement."],
  ["craigieburn", "Craigieburn", "Northern Melbourne", "Craigieburn is a northern growth suburb with large estates and ongoing residential construction.", "Roxburgh Park, Mickleham and Kalkallo", "Many Craigieburn enquiries involve new boundary fences, matching gates and later privacy extensions."],
  ["epping", "Epping", "Northern Melbourne", "Epping combines established northern streets with newer housing toward the growth corridor.", "Lalor, Wollert and South Morang", "A mix of older timber fences and existing Colorbond boundaries is typical across Epping."],
  ["thomastown", "Thomastown", "Northern Melbourne", "Thomastown is an established northern suburb with post-war housing and later infill.", "Lalor, Reservoir and Epping", "Older fences and uneven ground lines are common reasons for replacement quotations."],
  ["reservoir", "Reservoir", "Northern Melbourne", "Reservoir has established residential streets, renovations and a wide mix of fence ages.", "Preston, Heidelberg West and Thomastown", "Customers often ask whether an existing Colorbond fence can be extended rather than fully replaced."],
  ["preston", "Preston", "Northern Melbourne", "Preston is an established northern suburb with cottages, renovated homes and townhouse sites.", "Reservoir, Thornbury and Coburg", "Compact blocks make gate placement and neighbour-side access important quoting details."],
  ["broadmeadows", "Broadmeadows", "Northern Melbourne", "Broadmeadows includes established housing and nearby commercial-residential interfaces.", "Dallas, Jacana and Glenroy", "Boundary fencing here often needs to balance privacy, durability and straightforward maintenance."],
  ["roxburgh-park", "Roxburgh Park", "Northern Melbourne", "Roxburgh Park is a northern residential suburb with estate housing and family homes.", "Craigieburn, Meadow Heights and Greenvale", "Estate colour matching and gate consistency are frequent requirements."],
  ["greenvale", "Greenvale", "Northern Melbourne", "Greenvale includes newer homes, larger lots and sloping sites toward the northern fringe.", "Roxburgh Park, Mickleham and Attwood", "Sloping blocks can require stepped Colorbond panels, which should be shown clearly in photographs."],
  ["mickleham", "Mickleham", "Northern Melbourne", "Mickleham is a northern growth area with new estates and remaining rural-edge properties.", "Craigieburn, Kalkallo and Donnybrook", "New homes often need a complete Colorbond boundary package, including pedestrian and driveway gates."],
  ["sunbury", "Sunbury", "Northern Melbourne", "Sunbury combines township streets with newer estates on Melbourne's north-western edge.", "Diggers Rest, Goonawarra and Bulla", "Some Sunbury sites have longer boundaries and more open exposure than inner suburbs."],
  ["ringwood", "Ringwood", "Eastern Melbourne", "Ringwood is an established eastern suburb with family homes, units and sloping streets.", "Heathmont, Ringwood East and Croydon", "Sloping side boundaries are common, so stepped panels and gate swing need to be considered."],
  ["croydon", "Croydon", "Eastern Melbourne", "Croydon has established eastern housing, renovations and leafy residential streets.", "Ringwood, Croydon North and Mooroolbark", "Existing Colorbond fences are common, and height extensions are a frequent alternative to replacement."],
  ["doncaster", "Doncaster", "Eastern Melbourne", "Doncaster includes established family homes, sloping blocks and later medium-density housing.", "Doncaster East, Templestowe and Box Hill North", "Retaining changes and stepped fences often sit together on Doncaster boundaries."],
  ["box-hill", "Box Hill", "Eastern Melbourne", "Box Hill combines established houses with apartments and townhouse developments.", "Box Hill North, Mont Albert and Blackburn", "Compact sites and shared boundaries make accurate gate and panel measurements important."],
  ["glen-waverley", "Glen Waverley", "Eastern Melbourne", "Glen Waverley is an established eastern suburb with family homes and renovated properties.", "Mount Waverley, Wheelers Hill and Vermont", "Customers often want a Colorbond fence that matches neighbouring colours already used in the street."],
  ["wantirna", "Wantirna", "Eastern Melbourne", "Wantirna has established residential streets and family homes in Melbourne's east.", "Wantirna South, Vermont and Scoresby", "Rear and side boundaries are typical quotation requests, often with a matching pedestrian gate."],
  ["bayswater", "Bayswater", "Eastern Melbourne", "Bayswater includes residential streets and nearby industrial-residential edges.", "Bayswater North, Boronia and Wantirna", "A durable Colorbond boundary is often chosen where privacy and low maintenance matter."],
  ["boronia", "Boronia", "Eastern Melbourne", "Boronia has established homes, some sloping sites and foothill residential streets.", "Ferntree Gully, Bayswater and The Basin", "Slope and access can affect installation method, so photographs of the full fence line are useful."],
  ["dandenong", "Dandenong", "South-eastern Melbourne", "Dandenong includes established housing, unit sites and nearby commercial-residential streets.", "Dandenong North, Noble Park and Doveton", "Replacement of older fences and matching gates are common residential enquiries."],
  ["cranbourne", "Cranbourne", "South-eastern Melbourne", "Cranbourne combines township streets with large growth-area estates.", "Cranbourne East, Cranbourne West and Clyde", "New estate homes often need a full Colorbond boundary soon after construction."],
  ["pakenham", "Pakenham", "South-eastern Melbourne", "Pakenham has established streets and expanding residential estates on the south-eastern fringe.", "Officer, Pakenham Upper and Nar Nar Goon", "Longer boundaries and new-home fencing packages are frequent quotation types."],
  ["berwick", "Berwick", "South-eastern Melbourne", "Berwick includes established family homes and newer estates toward the growth corridor.", "Narre Warren, Beaconsfield and Harkaway", "Colour matching and privacy height are common requests on Berwick boundaries."],
  ["narre-warren", "Narre Warren", "South-eastern Melbourne", "Narre Warren is an established south-eastern suburb with family housing and later infill.", "Narre Warren South, Berwick and Hallam", "Many properties already have Colorbond fencing, so extensions and gate replacements are common."],
  ["frankston", "Frankston", "South-eastern Melbourne", "Frankston includes bayside streets and established residential areas inland.", "Frankston South, Seaford and Langwarrin", "Coastal exposure and older fences make condition checks important before extension or replacement."],
  ["mornington", "Mornington", "South-eastern Melbourne", "Mornington is a peninsula suburb with established homes, sloping sites and coastal residential streets.", "Mount Martha, Moorooduc and Mount Eliza", "Some Mornington blocks need stepped fencing, and photographs of the full boundary help confirm the approach."],
  ["officer", "Officer", "South-eastern Melbourne", "Officer is a south-eastern growth suburb with many recently built homes.", "Beaconsfield, Pakenham and Officer South", "New Officer properties often need boundary fencing, gates and later privacy upgrades."],
  ["clyde", "Clyde", "South-eastern Melbourne", "Clyde is a growth suburb with new estates and recently completed housing.", "Cranbourne East, Clyde North and Cranbourne", "Estate fencing packages, matching gates and panel counts are typical Clyde enquiries."],
];

const brisbane = [
  ["chermside", "Chermside", "North Brisbane", "Chermside is an established northern suburb with family homes, units and busy residential streets.", "Aspley, Kedron and Wavell Heights", "Replacement of older fences and matching Colorbond gates are common Chermside requests."],
  ["aspley", "Aspley", "North Brisbane", "Aspley has established northern housing and a mix of original homes and renovations.", "Chermside, Bridgeman Downs and Carseldine", "Customers often compare a full Colorbond replacement with extending an existing fence."],
  ["north-lakes", "North Lakes", "North Brisbane", "North Lakes is a planned northern suburb with estate housing and newer family homes.", "Mango Hill, Griffin and Dakabin", "Colour matching and complete boundary packages are frequent North Lakes enquiries."],
  ["mango-hill", "Mango Hill", "North Brisbane", "Mango Hill includes newer residential streets and family homes north of Brisbane.", "North Lakes, Griffin and Rothwell", "Many properties need consistent Colorbond fencing across side and rear boundaries."],
  ["strathpine", "Strathpine", "North Brisbane", "Strathpine is an established northern suburb with family homes and local commercial streets.", "Bray Park, Lawnton and Bald Hills", "Older timber fences are often replaced with Colorbond for privacy and lower maintenance."],
  ["bracken-ridge", "Bracken Ridge", "North Brisbane", "Bracken Ridge has established northern housing and family residential streets.", "Bald Hills, Fitzgibbon and Brighton", "Side access and existing fence condition are useful details for a Bracken Ridge quotation."],
  ["redcliffe", "Redcliffe", "North Brisbane", "Redcliffe is a peninsula suburb with established homes and coastal residential streets.", "Scarborough, Kippa-Ring and Clontarf", "Coastal exposure makes fence condition and post integrity important before extra height is added."],
  ["caboolture", "Caboolture", "North Brisbane", "Caboolture includes township streets and expanding residential areas north of Brisbane.", "Morayfield, Caboolture South and Elimbah", "Some Caboolture properties have longer boundaries, so panel counts and access should be confirmed early."],
  ["nundah", "Nundah", "North Brisbane", "Nundah is an established inner-north suburb with cottages, renovations and unit sites.", "Toombul, Wavell Heights and Clayfield", "Compact blocks make gate width and neighbour access important quoting details."],
  ["sunnybank", "Sunnybank", "South Brisbane", "Sunnybank has established southern housing, family homes and later infill.", "Sunnybank Hills, Robertson and Macgregor", "Privacy fencing and matching gates are common Sunnybank residential requests."],
  ["calamvale", "Calamvale", "South Brisbane", "Calamvale includes established homes and later residential development in Brisbane's south.", "Parkinson, Stretton and Algester", "Many Calamvale boundaries already use Colorbond, so extensions and gate work are frequent."],
  ["eight-mile-plains", "Eight Mile Plains", "South Brisbane", "Eight Mile Plains has family homes, townhouses and established southern streets.", "Runcorn, Wishart and Rochedale", "Customers often ask for a quotation that covers both fence replacement and a matching gate."],
  ["mount-gravatt", "Mount Gravatt", "South Brisbane", "Mount Gravatt includes established homes, some sloping streets and nearby unit sites.", "Upper Mount Gravatt, Holland Park West and Wishart", "Slope can require stepped panels, which should be shown in site photographs."],
  ["acacia-ridge", "Acacia Ridge", "South Brisbane", "Acacia Ridge combines residential streets with nearby industrial edges.", "Coopers Plains, Sunnybank Hills and Archerfield", "A durable Colorbond boundary is often chosen where privacy and robustness matter."],
  ["logan-central", "Logan Central", "South Brisbane", "Logan Central is an established suburb south of Brisbane with family housing and unit sites.", "Woodridge, Underwood and Kingston", "Replacement of tired fences and straightforward Colorbond boundaries are common enquiries."],
  ["springwood", "Springwood", "South Brisbane", "Springwood has established southern housing and family residential streets.", "Daisy Hill, Underwood and Rochedale South", "Existing Colorbond fences are common, and height extensions are often considered before replacement."],
  ["browns-plains", "Browns Plains", "South Brisbane", "Browns Plains includes family homes and later residential development south of Brisbane.", "Hillcrest, Forestdale and Heritage Park", "New and replacement Colorbond fencing, plus matching gates, are typical requests."],
  ["beenleigh", "Beenleigh", "South Brisbane", "Beenleigh combines township streets with surrounding residential growth.", "Eagleby, Mount Warren Park and Bethania", "Some Beenleigh properties have longer boundaries and mixed existing fence types."],
  ["carindale", "Carindale", "East Brisbane", "Carindale is an eastern suburb with family homes, townhouses and established streets.", "Carina, Belmont and Mansfield", "Colour matching and privacy height are common Carindale boundary requests."],
  ["wynnum", "Wynnum", "East Brisbane", "Wynnum is a bayside suburb with established homes and coastal residential streets.", "Manly, Wynnum West and Lota", "Coastal conditions make fence and post condition worth checking before an extension is specified."],
  ["manly", "Manly", "East Brisbane", "Manly has bayside housing, established streets and a mix of original and renovated homes.", "Wynnum, Lota and Manly West", "Customers often want a Colorbond fence that provides privacy without heavy ongoing maintenance."],
  ["capalaba", "Capalaba", "East Brisbane", "Capalaba includes family homes and residential streets east of Brisbane.", "Alexandra Hills, Birkdale and Chandler", "Replacement fencing and matching pedestrian gates are common Capalaba enquiries."],
  ["cleveland", "Cleveland", "East Brisbane", "Cleveland is a bayside suburb with established homes and coastal residential streets.", "Ormiston, Thornlands and Wellington Point", "Some Cleveland sites have sloping or exposed boundaries, so photographs of the full fence line are useful."],
  ["indooroopilly", "Indooroopilly", "West Brisbane", "Indooroopilly has established western homes, sloping streets and later medium-density housing.", "Chelmer, Taringa and Chapel Hill", "Slope and access often affect how a Colorbond fence or gate is installed."],
  ["kenmore", "Kenmore", "West Brisbane", "Kenmore is an established western suburb with family homes and leafy residential streets.", "Fig Tree Pocket, Kenmore Hills and Chapel Hill", "Existing fences are often extended or replaced to improve privacy between neighbouring homes."],
  ["jindalee", "Jindalee", "West Brisbane", "Jindalee has established western housing and family residential streets.", "Mount Ommaney, Middle Park and Jamboree Heights", "Matching an existing Colorbond colour and adding a gate are frequent Jindalee requests."],
  ["springfield", "Springfield", "West Brisbane", "Springfield includes newer estates and family housing in Brisbane's western growth corridor.", "Springfield Lakes, Brookwater and Augustine Heights", "New homes often need a complete Colorbond boundary, including gates."],
  ["ipswich", "Ipswich", "West Brisbane", "Ipswich covers established streets and expanding residential areas west of Brisbane.", "Booval, Raceview and Brassall", "A mix of older fences and newer Colorbond boundaries is typical across Ipswich suburbs."],
  ["forest-lake", "Forest Lake", "West Brisbane", "Forest Lake is a planned western suburb with estate housing and family homes.", "Doolandella, Pallara and Ellen Grove", "Estate colour matching and consistent gate styles are common Forest Lake requirements."],
];

function slugify(value) {
  return value.toLowerCase();
}

function suburbRecord(city, row) {
  const [slug, name, region, intro, nearby, consideration] = row;
  const cityName = city === "melbourne" ? "Melbourne" : "Brisbane";
  const state = city === "melbourne" ? "VIC" : "QLD";
  return {
    slug,
    name,
    city,
    cityName,
    state,
    region,
    published: true,
    services: ["fencing", "gates", "extensions"],
    title: `Colorbond Fencing ${name} | Gates and Fence Extensions`,
    description: `Request a Colorbond fencing, gate or fence extension quotation for ${name}, ${cityName}. Supply and installation enquiries are assessed from project details and photographs.`,
    h1: `Colorbond fencing, gates and extensions in ${name}`,
    intro: `${intro} Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for ${name} and arranges installation through the approved local service network after the project has been assessed.`,
    propertyNotes: consideration,
    nearby,
    faqs: [
      {
        q: `Do you install Colorbond fencing in ${name}?`,
        a: `Yes. ${name} is in the current ${cityName} service area. Installation is arranged after the fence line, access and product choice have been reviewed.`,
      },
      {
        q: `Can I request a Colorbond gate with the fence in ${name}?`,
        a: `Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary.`,
      },
      {
        q: `Can an existing Colorbond fence in ${name} be extended?`,
        a: `Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment.`,
      },
      {
        q: `Is there a Fencing.au office in ${name}?`,
        a: `No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network.`,
      },
    ],
  };
}

const data = {
  melbourne: {
    slug: "melbourne",
    name: "Melbourne",
    state: "VIC",
    title: "Colorbond Fencing Melbourne | Gates and Fence Extensions",
    description:
      "Colorbond fencing, matching gates and fence extensions for Melbourne properties. Request a quotation for supply or installation across verified western, northern, eastern and south-eastern suburbs.",
    h1: "Colorbond fencing, gates and fence extensions in Melbourne",
    intro:
      "Fencing.au takes Melbourne enquiries for new Colorbond fencing, fence replacement, matching gates and fence extensions. Quotations are prepared from the suburb, measurements, photographs and product choices. Installation is arranged through the approved local service network. Fencing.au does not operate a public office in every Melbourne suburb.",
    suburbs: melbourne.map((row) => suburbRecord("melbourne", row)),
  },
  brisbane: {
    slug: "brisbane",
    name: "Brisbane",
    state: "QLD",
    title: "Colorbond Fencing Brisbane | Gates and Fence Extensions",
    description:
      "Colorbond fencing, matching gates and fence extensions for Brisbane properties. Request a quotation for supply or installation across verified northern, southern, eastern and western suburbs.",
    h1: "Colorbond fencing, gates and fence extensions in Brisbane",
    intro:
      "Fencing.au takes Brisbane enquiries for new Colorbond fencing, fence replacement, matching gates and fence extensions. Quotations are prepared from the suburb, measurements, photographs and product choices. Installation is arranged through the approved local service network. Fencing.au does not operate a public office in every Brisbane suburb.",
    suburbs: brisbane.map((row) => suburbRecord("brisbane", row)),
  },
};

const out = path.join(process.cwd(), "src", "data", "locations.ts");
const body = `export type Suburb = {
  slug: string;
  name: string;
  city: "melbourne" | "brisbane";
  cityName: string;
  state: string;
  region: string;
  published: boolean;
  services: string[];
  title: string;
  description: string;
  h1: string;
  intro: string;
  propertyNotes: string;
  nearby: string;
  faqs: { q: string; a: string }[];
};

export type City = {
  slug: "melbourne" | "brisbane";
  name: string;
  state: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  suburbs: Suburb[];
};

export const cities: Record<"melbourne" | "brisbane", City> = ${JSON.stringify(data, null, 2)} as const;

export const publishedSuburbs = Object.values(cities).flatMap((city) =>
  city.suburbs.filter((suburb) => suburb.published),
);

export function getCity(slug: string) {
  if (slug === "melbourne" || slug === "brisbane") return cities[slug];
  return undefined;
}

export function getSuburb(citySlug: string, suburbSlug: string) {
  const city = getCity(citySlug);
  return city?.suburbs.find((suburb) => suburb.slug === suburbSlug && suburb.published);
}

export function relatedSuburbs(suburb: Suburb, limit = 6) {
  const city = getCity(suburb.city);
  if (!city) return [];
  return city.suburbs
    .filter((item) => item.published && item.slug !== suburb.slug && item.region === suburb.region)
    .slice(0, limit);
}
`;

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, body);
console.log("Wrote", out, "melbourne", melbourne.length, "brisbane", brisbane.length);
void slugify;
