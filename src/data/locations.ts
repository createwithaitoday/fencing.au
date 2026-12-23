import { sydneySuburbSeeds } from "./sydney-suburbs";

export type CitySlug = "melbourne" | "brisbane" | "sydney";

export type Suburb = {
  slug: string;
  name: string;
  city: CitySlug;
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
  slug: CitySlug;
  name: string;
  state: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  suburbs: Suburb[];
};

const sydneySuburbs: Suburb[] = sydneySuburbSeeds.map((seed) => ({
  slug: seed.slug,
  name: seed.name,
  city: "sydney",
  cityName: "Sydney",
  state: "NSW",
  region: seed.region,
  published: true,
  services: ["fencing", "gates", "extensions"],
  title: `Colorbond Fencing ${seed.name} | Gates and Fence Extensions`,
  description: `Request a Colorbond fencing, gate or fence extension quotation for ${seed.name}, Sydney. Supply and installation enquiries are assessed from project details and photographs.`,
  h1: `Colorbond fencing, gates and extensions in ${seed.name}`,
  intro: `${seed.name} is a ${seed.region} suburb. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for ${seed.name} and arranges installation through the approved local service network after the project has been assessed.`,
  propertyNotes: `Boundary length, access, slope and whether an existing fence must be removed are common ${seed.name} quotation details.`,
  nearby: seed.nearby,
  faqs: [
    {
      q: `Do you install Colorbond fencing in ${seed.name}?`,
      a: `Yes. ${seed.name} is in the current Sydney service area. Installation is arranged after the fence line, access and product choice have been reviewed.`,
    },
    {
      q: `Can I request a Colorbond gate with the fence in ${seed.name}?`,
      a: "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary.",
    },
    {
      q: `Can an existing Colorbond fence in ${seed.name} be extended?`,
      a: "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment.",
    },
    {
      q: `Is there a Fencing.au office in ${seed.name}?`,
      a: `No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network.`,
    },
  ],
}));

export const cities: Record<CitySlug, City> = {
  "melbourne": {
    "slug": "melbourne",
    "name": "Melbourne",
    "state": "VIC",
    "title": "Colorbond Fencing Melbourne | Gates and Fence Extensions",
    "description": "Colorbond fencing, matching gates and fence extensions for Melbourne properties. Request a quotation for supply or installation across verified western, northern, eastern and south-eastern suburbs.",
    "h1": "Colorbond fencing, gates and fence extensions in Melbourne",
    "intro": "Fencing.au takes Melbourne enquiries for new Colorbond fencing, fence replacement, matching gates and fence extensions. Quotations are prepared from the suburb, measurements, photographs and product choices. Installation is arranged through the approved local service network. Fencing.au does not operate a public office in every Melbourne suburb.",
    "suburbs": [
      {
        "slug": "werribee",
        "name": "Werribee",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Werribee | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Werribee, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Werribee",
        "intro": "Werribee sits on the western growth corridor, with established streets near the river and newer housing further out. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Werribee and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Many Werribee blocks combine older paling fences with newer Colorbond boundaries on adjoining estates.",
        "nearby": "Hoppers Crossing, Tarneit and Wyndham Vale",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Werribee?",
            "a": "Yes. Werribee is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Werribee?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Werribee be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Werribee?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "hoppers-crossing",
        "name": "Hoppers Crossing",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Hoppers Crossing | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Hoppers Crossing, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Hoppers Crossing",
        "intro": "Hoppers Crossing is an established western suburb with a mix of family homes, unit sites and later infill. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Hoppers Crossing and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Side and rear boundaries here often need a tidy privacy fence between closely spaced houses.",
        "nearby": "Werribee, Tarneit and Point Cook",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Hoppers Crossing?",
            "a": "Yes. Hoppers Crossing is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Hoppers Crossing?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Hoppers Crossing be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Hoppers Crossing?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "tarneit",
        "name": "Tarneit",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Tarneit | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Tarneit, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Tarneit",
        "intro": "Tarneit has grown quickly through new estates, where boundary fencing is often required soon after handover. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Tarneit and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "New Tarneit homes commonly need a full Colorbond boundary, matching gates and later height extensions.",
        "nearby": "Truganina, Hoppers Crossing and Werribee",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Tarneit?",
            "a": "Yes. Tarneit is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Tarneit?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Tarneit be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Tarneit?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "truganina",
        "name": "Truganina",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Truganina | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Truganina, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Truganina",
        "intro": "Truganina is a western growth suburb with many recently completed houses and remaining vacant lots. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Truganina and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Estate fencing in Truganina is often incomplete at settlement, so quotations usually start with photographs of each boundary.",
        "nearby": "Tarneit, Williams Landing and Deer Park",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Truganina?",
            "a": "Yes. Truganina is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Truganina?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Truganina be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Truganina?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "point-cook",
        "name": "Point Cook",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Point Cook | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Point Cook, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Point Cook",
        "intro": "Point Cook combines coastal-edge housing with large residential estates west of the bay. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Point Cook and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Wind exposure on more open Point Cook streets makes post condition and fence height worth checking before an extension is specified.",
        "nearby": "Williams Landing, Sanctuary Lakes and Werribee",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Point Cook?",
            "a": "Yes. Point Cook is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Point Cook?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Point Cook be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Point Cook?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "wyndham-vale",
        "name": "Wyndham Vale",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Wyndham Vale | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Wyndham Vale, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Wyndham Vale",
        "intro": "Wyndham Vale includes newer residential pockets and larger blocks toward the western fringe. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Wyndham Vale and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Longer rear boundaries are common, so panel counts and access for installation need to be confirmed from photographs or a site measure.",
        "nearby": "Werribee, Manor Lakes and Tarneit",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Wyndham Vale?",
            "a": "Yes. Wyndham Vale is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Wyndham Vale?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Wyndham Vale be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Wyndham Vale?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "melton",
        "name": "Melton",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Melton | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Melton, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Melton",
        "intro": "Melton covers established streets and expanding residential areas west of Melbourne. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Melton and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Some Melton properties have longer boundaries and mixed fence types, so replacement and extension work are both common enquiry types.",
        "nearby": "Melton South, Kurunjang and Caroline Springs",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Melton?",
            "a": "Yes. Melton is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Melton?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Melton be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Melton?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "caroline-springs",
        "name": "Caroline Springs",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Caroline Springs | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Caroline Springs, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Caroline Springs",
        "intro": "Caroline Springs is a planned western suburb with consistent residential streets and estate housing. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Caroline Springs and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Matching an existing estate fence colour and profile is a frequent request in Caroline Springs.",
        "nearby": "Deer Park, Taylors Hill and Burnside",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Caroline Springs?",
            "a": "Yes. Caroline Springs is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Caroline Springs?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Caroline Springs be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Caroline Springs?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "sunshine",
        "name": "Sunshine",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Sunshine | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Sunshine, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Sunshine",
        "intro": "Sunshine is an established inner-west suburb with older housing, renovations and compact blocks. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Sunshine and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Narrow side access is common, which affects how materials and old fence removal are planned.",
        "nearby": "Albion, Sunshine North and Footscray",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Sunshine?",
            "a": "Yes. Sunshine is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Sunshine?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Sunshine be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Sunshine?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "deer-park",
        "name": "Deer Park",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Deer Park | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Deer Park, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Deer Park",
        "intro": "Deer Park sits between established western streets and newer estates toward Caroline Springs. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Deer Park and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Boundary work here often involves replacing tired timber fences with Colorbond on standard residential lots.",
        "nearby": "Sunshine West, Ravenhall and Caroline Springs",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Deer Park?",
            "a": "Yes. Deer Park is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Deer Park?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Deer Park be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Deer Park?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "altona",
        "name": "Altona",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Altona | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Altona, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Altona",
        "intro": "Altona includes bayside streets and established residential pockets inland from the coast. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Altona and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Coastal air and older fences make condition checks important before deciding between repair, extension or replacement.",
        "nearby": "Altona North, Seaholme and Newport",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Altona?",
            "a": "Yes. Altona is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Altona?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Altona be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Altona?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "footscray",
        "name": "Footscray",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Western Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Footscray | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Footscray, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Footscray",
        "intro": "Footscray has compact inner-west blocks, renovated cottages and newer townhouse sites. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Footscray and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Tight access and shared boundaries mean gate width and fence alignment need careful measurement.",
        "nearby": "Seddon, West Footscray and Maidstone",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Footscray?",
            "a": "Yes. Footscray is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Footscray?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Footscray be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Footscray?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "craigieburn",
        "name": "Craigieburn",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Craigieburn | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Craigieburn, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Craigieburn",
        "intro": "Craigieburn is a northern growth suburb with large estates and ongoing residential construction. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Craigieburn and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Many Craigieburn enquiries involve new boundary fences, matching gates and later privacy extensions.",
        "nearby": "Roxburgh Park, Mickleham and Kalkallo",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Craigieburn?",
            "a": "Yes. Craigieburn is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Craigieburn?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Craigieburn be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Craigieburn?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "epping",
        "name": "Epping",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Epping | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Epping, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Epping",
        "intro": "Epping combines established northern streets with newer housing toward the growth corridor. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Epping and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "A mix of older timber fences and existing Colorbond boundaries is typical across Epping.",
        "nearby": "Lalor, Wollert and South Morang",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Epping?",
            "a": "Yes. Epping is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Epping?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Epping be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Epping?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "thomastown",
        "name": "Thomastown",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Thomastown | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Thomastown, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Thomastown",
        "intro": "Thomastown is an established northern suburb with post-war housing and later infill. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Thomastown and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Older fences and uneven ground lines are common reasons for replacement quotations.",
        "nearby": "Lalor, Reservoir and Epping",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Thomastown?",
            "a": "Yes. Thomastown is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Thomastown?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Thomastown be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Thomastown?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "reservoir",
        "name": "Reservoir",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Reservoir | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Reservoir, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Reservoir",
        "intro": "Reservoir has established residential streets, renovations and a wide mix of fence ages. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Reservoir and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Customers often ask whether an existing Colorbond fence can be extended rather than fully replaced.",
        "nearby": "Preston, Heidelberg West and Thomastown",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Reservoir?",
            "a": "Yes. Reservoir is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Reservoir?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Reservoir be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Reservoir?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "preston",
        "name": "Preston",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Preston | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Preston, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Preston",
        "intro": "Preston is an established northern suburb with cottages, renovated homes and townhouse sites. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Preston and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Compact blocks make gate placement and neighbour-side access important quoting details.",
        "nearby": "Reservoir, Thornbury and Coburg",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Preston?",
            "a": "Yes. Preston is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Preston?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Preston be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Preston?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "broadmeadows",
        "name": "Broadmeadows",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Broadmeadows | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Broadmeadows, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Broadmeadows",
        "intro": "Broadmeadows includes established housing and nearby commercial-residential interfaces. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Broadmeadows and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Boundary fencing here often needs to balance privacy, durability and straightforward maintenance.",
        "nearby": "Dallas, Jacana and Glenroy",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Broadmeadows?",
            "a": "Yes. Broadmeadows is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Broadmeadows?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Broadmeadows be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Broadmeadows?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "roxburgh-park",
        "name": "Roxburgh Park",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Roxburgh Park | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Roxburgh Park, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Roxburgh Park",
        "intro": "Roxburgh Park is a northern residential suburb with estate housing and family homes. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Roxburgh Park and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Estate colour matching and gate consistency are frequent requirements.",
        "nearby": "Craigieburn, Meadow Heights and Greenvale",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Roxburgh Park?",
            "a": "Yes. Roxburgh Park is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Roxburgh Park?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Roxburgh Park be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Roxburgh Park?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "greenvale",
        "name": "Greenvale",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Greenvale | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Greenvale, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Greenvale",
        "intro": "Greenvale includes newer homes, larger lots and sloping sites toward the northern fringe. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Greenvale and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Sloping blocks can require stepped Colorbond panels, which should be shown clearly in photographs.",
        "nearby": "Roxburgh Park, Mickleham and Attwood",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Greenvale?",
            "a": "Yes. Greenvale is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Greenvale?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Greenvale be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Greenvale?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "mickleham",
        "name": "Mickleham",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Mickleham | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Mickleham, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Mickleham",
        "intro": "Mickleham is a northern growth area with new estates and remaining rural-edge properties. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Mickleham and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "New homes often need a complete Colorbond boundary package, including pedestrian and driveway gates.",
        "nearby": "Craigieburn, Kalkallo and Donnybrook",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Mickleham?",
            "a": "Yes. Mickleham is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Mickleham?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Mickleham be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Mickleham?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "sunbury",
        "name": "Sunbury",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Northern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Sunbury | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Sunbury, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Sunbury",
        "intro": "Sunbury combines township streets with newer estates on Melbourne's north-western edge. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Sunbury and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Some Sunbury sites have longer boundaries and more open exposure than inner suburbs.",
        "nearby": "Diggers Rest, Goonawarra and Bulla",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Sunbury?",
            "a": "Yes. Sunbury is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Sunbury?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Sunbury be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Sunbury?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "ringwood",
        "name": "Ringwood",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Ringwood | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Ringwood, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Ringwood",
        "intro": "Ringwood is an established eastern suburb with family homes, units and sloping streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Ringwood and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Sloping side boundaries are common, so stepped panels and gate swing need to be considered.",
        "nearby": "Heathmont, Ringwood East and Croydon",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Ringwood?",
            "a": "Yes. Ringwood is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Ringwood?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Ringwood be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Ringwood?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "croydon",
        "name": "Croydon",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Croydon | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Croydon, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Croydon",
        "intro": "Croydon has established eastern housing, renovations and leafy residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Croydon and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Existing Colorbond fences are common, and height extensions are a frequent alternative to replacement.",
        "nearby": "Ringwood, Croydon North and Mooroolbark",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Croydon?",
            "a": "Yes. Croydon is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Croydon?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Croydon be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Croydon?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "doncaster",
        "name": "Doncaster",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Doncaster | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Doncaster, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Doncaster",
        "intro": "Doncaster includes established family homes, sloping blocks and later medium-density housing. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Doncaster and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Retaining changes and stepped fences often sit together on Doncaster boundaries.",
        "nearby": "Doncaster East, Templestowe and Box Hill North",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Doncaster?",
            "a": "Yes. Doncaster is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Doncaster?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Doncaster be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Doncaster?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "box-hill",
        "name": "Box Hill",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Box Hill | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Box Hill, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Box Hill",
        "intro": "Box Hill combines established houses with apartments and townhouse developments. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Box Hill and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Compact sites and shared boundaries make accurate gate and panel measurements important.",
        "nearby": "Box Hill North, Mont Albert and Blackburn",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Box Hill?",
            "a": "Yes. Box Hill is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Box Hill?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Box Hill be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Box Hill?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "glen-waverley",
        "name": "Glen Waverley",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Glen Waverley | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Glen Waverley, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Glen Waverley",
        "intro": "Glen Waverley is an established eastern suburb with family homes and renovated properties. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Glen Waverley and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Customers often want a Colorbond fence that matches neighbouring colours already used in the street.",
        "nearby": "Mount Waverley, Wheelers Hill and Vermont",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Glen Waverley?",
            "a": "Yes. Glen Waverley is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Glen Waverley?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Glen Waverley be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Glen Waverley?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "wantirna",
        "name": "Wantirna",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Wantirna | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Wantirna, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Wantirna",
        "intro": "Wantirna has established residential streets and family homes in Melbourne's east. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Wantirna and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Rear and side boundaries are typical quotation requests, often with a matching pedestrian gate.",
        "nearby": "Wantirna South, Vermont and Scoresby",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Wantirna?",
            "a": "Yes. Wantirna is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Wantirna?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Wantirna be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Wantirna?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "bayswater",
        "name": "Bayswater",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Bayswater | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Bayswater, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Bayswater",
        "intro": "Bayswater includes residential streets and nearby industrial-residential edges. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Bayswater and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "A durable Colorbond boundary is often chosen where privacy and low maintenance matter.",
        "nearby": "Bayswater North, Boronia and Wantirna",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Bayswater?",
            "a": "Yes. Bayswater is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Bayswater?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Bayswater be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Bayswater?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "boronia",
        "name": "Boronia",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "Eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Boronia | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Boronia, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Boronia",
        "intro": "Boronia has established homes, some sloping sites and foothill residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Boronia and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Slope and access can affect installation method, so photographs of the full fence line are useful.",
        "nearby": "Ferntree Gully, Bayswater and The Basin",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Boronia?",
            "a": "Yes. Boronia is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Boronia?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Boronia be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Boronia?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "dandenong",
        "name": "Dandenong",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Dandenong | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Dandenong, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Dandenong",
        "intro": "Dandenong includes established housing, unit sites and nearby commercial-residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Dandenong and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Replacement of older fences and matching gates are common residential enquiries.",
        "nearby": "Dandenong North, Noble Park and Doveton",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Dandenong?",
            "a": "Yes. Dandenong is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Dandenong?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Dandenong be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Dandenong?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "cranbourne",
        "name": "Cranbourne",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Cranbourne | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Cranbourne, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Cranbourne",
        "intro": "Cranbourne combines township streets with large growth-area estates. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Cranbourne and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "New estate homes often need a full Colorbond boundary soon after construction.",
        "nearby": "Cranbourne East, Cranbourne West and Clyde",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Cranbourne?",
            "a": "Yes. Cranbourne is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Cranbourne?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Cranbourne be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Cranbourne?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "pakenham",
        "name": "Pakenham",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Pakenham | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Pakenham, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Pakenham",
        "intro": "Pakenham has established streets and expanding residential estates on the south-eastern fringe. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Pakenham and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Longer boundaries and new-home fencing packages are frequent quotation types.",
        "nearby": "Officer, Pakenham Upper and Nar Nar Goon",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Pakenham?",
            "a": "Yes. Pakenham is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Pakenham?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Pakenham be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Pakenham?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "berwick",
        "name": "Berwick",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Berwick | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Berwick, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Berwick",
        "intro": "Berwick includes established family homes and newer estates toward the growth corridor. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Berwick and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Colour matching and privacy height are common requests on Berwick boundaries.",
        "nearby": "Narre Warren, Beaconsfield and Harkaway",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Berwick?",
            "a": "Yes. Berwick is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Berwick?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Berwick be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Berwick?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "narre-warren",
        "name": "Narre Warren",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Narre Warren | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Narre Warren, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Narre Warren",
        "intro": "Narre Warren is an established south-eastern suburb with family housing and later infill. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Narre Warren and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Many properties already have Colorbond fencing, so extensions and gate replacements are common.",
        "nearby": "Narre Warren South, Berwick and Hallam",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Narre Warren?",
            "a": "Yes. Narre Warren is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Narre Warren?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Narre Warren be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Narre Warren?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "frankston",
        "name": "Frankston",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Frankston | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Frankston, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Frankston",
        "intro": "Frankston includes bayside streets and established residential areas inland. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Frankston and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Coastal exposure and older fences make condition checks important before extension or replacement.",
        "nearby": "Frankston South, Seaford and Langwarrin",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Frankston?",
            "a": "Yes. Frankston is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Frankston?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Frankston be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Frankston?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "mornington",
        "name": "Mornington",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Mornington | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Mornington, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Mornington",
        "intro": "Mornington is a peninsula suburb with established homes, sloping sites and coastal residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Mornington and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Some Mornington blocks need stepped fencing, and photographs of the full boundary help confirm the approach.",
        "nearby": "Mount Martha, Moorooduc and Mount Eliza",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Mornington?",
            "a": "Yes. Mornington is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Mornington?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Mornington be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Mornington?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "officer",
        "name": "Officer",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Officer | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Officer, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Officer",
        "intro": "Officer is a south-eastern growth suburb with many recently built homes. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Officer and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "New Officer properties often need boundary fencing, gates and later privacy upgrades.",
        "nearby": "Beaconsfield, Pakenham and Officer South",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Officer?",
            "a": "Yes. Officer is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Officer?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Officer be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Officer?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "clyde",
        "name": "Clyde",
        "city": "melbourne",
        "cityName": "Melbourne",
        "state": "VIC",
        "region": "South-eastern Melbourne",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Clyde | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Clyde, Melbourne. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Clyde",
        "intro": "Clyde is a growth suburb with new estates and recently completed housing. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Clyde and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Estate fencing packages, matching gates and panel counts are typical Clyde enquiries.",
        "nearby": "Cranbourne East, Clyde North and Cranbourne",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Clyde?",
            "a": "Yes. Clyde is in the current Melbourne service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Clyde?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Clyde be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Clyde?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      }
    ]
  },
  "brisbane": {
    "slug": "brisbane",
    "name": "Brisbane",
    "state": "QLD",
    "title": "Colorbond Fencing Brisbane | Gates and Fence Extensions",
    "description": "Colorbond fencing, matching gates and fence extensions for Brisbane properties. Request a quotation for supply or installation across verified northern, southern, eastern and western suburbs.",
    "h1": "Colorbond fencing, gates and fence extensions in Brisbane",
    "intro": "Fencing.au takes Brisbane enquiries for new Colorbond fencing, fence replacement, matching gates and fence extensions. Quotations are prepared from the suburb, measurements, photographs and product choices. Installation is arranged through the approved local service network. Fencing.au does not operate a public office in every Brisbane suburb.",
    "suburbs": [
      {
        "slug": "chermside",
        "name": "Chermside",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Chermside | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Chermside, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Chermside",
        "intro": "Chermside is an established northern suburb with family homes, units and busy residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Chermside and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Replacement of older fences and matching Colorbond gates are common Chermside requests.",
        "nearby": "Aspley, Kedron and Wavell Heights",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Chermside?",
            "a": "Yes. Chermside is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Chermside?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Chermside be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Chermside?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "aspley",
        "name": "Aspley",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Aspley | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Aspley, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Aspley",
        "intro": "Aspley has established northern housing and a mix of original homes and renovations. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Aspley and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Customers often compare a full Colorbond replacement with extending an existing fence.",
        "nearby": "Chermside, Bridgeman Downs and Carseldine",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Aspley?",
            "a": "Yes. Aspley is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Aspley?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Aspley be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Aspley?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "north-lakes",
        "name": "North Lakes",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing North Lakes | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for North Lakes, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in North Lakes",
        "intro": "North Lakes is a planned northern suburb with estate housing and newer family homes. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for North Lakes and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Colour matching and complete boundary packages are frequent North Lakes enquiries.",
        "nearby": "Mango Hill, Griffin and Dakabin",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in North Lakes?",
            "a": "Yes. North Lakes is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in North Lakes?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in North Lakes be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in North Lakes?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "mango-hill",
        "name": "Mango Hill",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Mango Hill | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Mango Hill, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Mango Hill",
        "intro": "Mango Hill includes newer residential streets and family homes north of Brisbane. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Mango Hill and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Many properties need consistent Colorbond fencing across side and rear boundaries.",
        "nearby": "North Lakes, Griffin and Rothwell",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Mango Hill?",
            "a": "Yes. Mango Hill is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Mango Hill?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Mango Hill be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Mango Hill?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "strathpine",
        "name": "Strathpine",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Strathpine | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Strathpine, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Strathpine",
        "intro": "Strathpine is an established northern suburb with family homes and local commercial streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Strathpine and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Older timber fences are often replaced with Colorbond for privacy and lower maintenance.",
        "nearby": "Bray Park, Lawnton and Bald Hills",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Strathpine?",
            "a": "Yes. Strathpine is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Strathpine?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Strathpine be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Strathpine?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "bracken-ridge",
        "name": "Bracken Ridge",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Bracken Ridge | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Bracken Ridge, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Bracken Ridge",
        "intro": "Bracken Ridge has established northern housing and family residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Bracken Ridge and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Side access and existing fence condition are useful details for a Bracken Ridge quotation.",
        "nearby": "Bald Hills, Fitzgibbon and Brighton",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Bracken Ridge?",
            "a": "Yes. Bracken Ridge is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Bracken Ridge?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Bracken Ridge be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Bracken Ridge?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "redcliffe",
        "name": "Redcliffe",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Redcliffe | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Redcliffe, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Redcliffe",
        "intro": "Redcliffe is a peninsula suburb with established homes and coastal residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Redcliffe and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Coastal exposure makes fence condition and post integrity important before extra height is added.",
        "nearby": "Scarborough, Kippa-Ring and Clontarf",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Redcliffe?",
            "a": "Yes. Redcliffe is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Redcliffe?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Redcliffe be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Redcliffe?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "caboolture",
        "name": "Caboolture",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Caboolture | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Caboolture, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Caboolture",
        "intro": "Caboolture includes township streets and expanding residential areas north of Brisbane. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Caboolture and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Some Caboolture properties have longer boundaries, so panel counts and access should be confirmed early.",
        "nearby": "Morayfield, Caboolture South and Elimbah",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Caboolture?",
            "a": "Yes. Caboolture is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Caboolture?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Caboolture be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Caboolture?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "nundah",
        "name": "Nundah",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "North Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Nundah | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Nundah, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Nundah",
        "intro": "Nundah is an established inner-north suburb with cottages, renovations and unit sites. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Nundah and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Compact blocks make gate width and neighbour access important quoting details.",
        "nearby": "Toombul, Wavell Heights and Clayfield",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Nundah?",
            "a": "Yes. Nundah is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Nundah?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Nundah be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Nundah?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "sunnybank",
        "name": "Sunnybank",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Sunnybank | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Sunnybank, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Sunnybank",
        "intro": "Sunnybank has established southern housing, family homes and later infill. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Sunnybank and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Privacy fencing and matching gates are common Sunnybank residential requests.",
        "nearby": "Sunnybank Hills, Robertson and Macgregor",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Sunnybank?",
            "a": "Yes. Sunnybank is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Sunnybank?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Sunnybank be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Sunnybank?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "calamvale",
        "name": "Calamvale",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Calamvale | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Calamvale, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Calamvale",
        "intro": "Calamvale includes established homes and later residential development in Brisbane's south. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Calamvale and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Many Calamvale boundaries already use Colorbond, so extensions and gate work are frequent.",
        "nearby": "Parkinson, Stretton and Algester",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Calamvale?",
            "a": "Yes. Calamvale is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Calamvale?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Calamvale be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Calamvale?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "eight-mile-plains",
        "name": "Eight Mile Plains",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Eight Mile Plains | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Eight Mile Plains, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Eight Mile Plains",
        "intro": "Eight Mile Plains has family homes, townhouses and established southern streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Eight Mile Plains and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Customers often ask for a quotation that covers both fence replacement and a matching gate.",
        "nearby": "Runcorn, Wishart and Rochedale",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Eight Mile Plains?",
            "a": "Yes. Eight Mile Plains is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Eight Mile Plains?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Eight Mile Plains be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Eight Mile Plains?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "mount-gravatt",
        "name": "Mount Gravatt",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Mount Gravatt | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Mount Gravatt, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Mount Gravatt",
        "intro": "Mount Gravatt includes established homes, some sloping streets and nearby unit sites. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Mount Gravatt and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Slope can require stepped panels, which should be shown in site photographs.",
        "nearby": "Upper Mount Gravatt, Holland Park West and Wishart",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Mount Gravatt?",
            "a": "Yes. Mount Gravatt is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Mount Gravatt?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Mount Gravatt be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Mount Gravatt?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "acacia-ridge",
        "name": "Acacia Ridge",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Acacia Ridge | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Acacia Ridge, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Acacia Ridge",
        "intro": "Acacia Ridge combines residential streets with nearby industrial edges. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Acacia Ridge and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "A durable Colorbond boundary is often chosen where privacy and robustness matter.",
        "nearby": "Coopers Plains, Sunnybank Hills and Archerfield",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Acacia Ridge?",
            "a": "Yes. Acacia Ridge is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Acacia Ridge?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Acacia Ridge be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Acacia Ridge?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "logan-central",
        "name": "Logan Central",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Logan Central | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Logan Central, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Logan Central",
        "intro": "Logan Central is an established suburb south of Brisbane with family housing and unit sites. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Logan Central and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Replacement of tired fences and straightforward Colorbond boundaries are common enquiries.",
        "nearby": "Woodridge, Underwood and Kingston",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Logan Central?",
            "a": "Yes. Logan Central is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Logan Central?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Logan Central be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Logan Central?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "springwood",
        "name": "Springwood",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Springwood | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Springwood, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Springwood",
        "intro": "Springwood has established southern housing and family residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Springwood and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Existing Colorbond fences are common, and height extensions are often considered before replacement.",
        "nearby": "Daisy Hill, Underwood and Rochedale South",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Springwood?",
            "a": "Yes. Springwood is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Springwood?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Springwood be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Springwood?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "browns-plains",
        "name": "Browns Plains",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Browns Plains | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Browns Plains, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Browns Plains",
        "intro": "Browns Plains includes family homes and later residential development south of Brisbane. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Browns Plains and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "New and replacement Colorbond fencing, plus matching gates, are typical requests.",
        "nearby": "Hillcrest, Forestdale and Heritage Park",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Browns Plains?",
            "a": "Yes. Browns Plains is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Browns Plains?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Browns Plains be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Browns Plains?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "beenleigh",
        "name": "Beenleigh",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "South Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Beenleigh | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Beenleigh, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Beenleigh",
        "intro": "Beenleigh combines township streets with surrounding residential growth. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Beenleigh and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Some Beenleigh properties have longer boundaries and mixed existing fence types.",
        "nearby": "Eagleby, Mount Warren Park and Bethania",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Beenleigh?",
            "a": "Yes. Beenleigh is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Beenleigh?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Beenleigh be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Beenleigh?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "carindale",
        "name": "Carindale",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "East Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Carindale | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Carindale, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Carindale",
        "intro": "Carindale is an eastern suburb with family homes, townhouses and established streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Carindale and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Colour matching and privacy height are common Carindale boundary requests.",
        "nearby": "Carina, Belmont and Mansfield",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Carindale?",
            "a": "Yes. Carindale is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Carindale?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Carindale be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Carindale?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "wynnum",
        "name": "Wynnum",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "East Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Wynnum | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Wynnum, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Wynnum",
        "intro": "Wynnum is a bayside suburb with established homes and coastal residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Wynnum and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Coastal conditions make fence and post condition worth checking before an extension is specified.",
        "nearby": "Manly, Wynnum West and Lota",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Wynnum?",
            "a": "Yes. Wynnum is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Wynnum?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Wynnum be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Wynnum?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "manly",
        "name": "Manly",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "East Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Manly | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Manly, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Manly",
        "intro": "Manly has bayside housing, established streets and a mix of original and renovated homes. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Manly and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Customers often want a Colorbond fence that provides privacy without heavy ongoing maintenance.",
        "nearby": "Wynnum, Lota and Manly West",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Manly?",
            "a": "Yes. Manly is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Manly?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Manly be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Manly?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "capalaba",
        "name": "Capalaba",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "East Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Capalaba | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Capalaba, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Capalaba",
        "intro": "Capalaba includes family homes and residential streets east of Brisbane. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Capalaba and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Replacement fencing and matching pedestrian gates are common Capalaba enquiries.",
        "nearby": "Alexandra Hills, Birkdale and Chandler",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Capalaba?",
            "a": "Yes. Capalaba is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Capalaba?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Capalaba be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Capalaba?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "cleveland",
        "name": "Cleveland",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "East Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Cleveland | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Cleveland, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Cleveland",
        "intro": "Cleveland is a bayside suburb with established homes and coastal residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Cleveland and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Some Cleveland sites have sloping or exposed boundaries, so photographs of the full fence line are useful.",
        "nearby": "Ormiston, Thornlands and Wellington Point",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Cleveland?",
            "a": "Yes. Cleveland is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Cleveland?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Cleveland be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Cleveland?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "indooroopilly",
        "name": "Indooroopilly",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "West Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Indooroopilly | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Indooroopilly, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Indooroopilly",
        "intro": "Indooroopilly has established western homes, sloping streets and later medium-density housing. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Indooroopilly and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Slope and access often affect how a Colorbond fence or gate is installed.",
        "nearby": "Chelmer, Taringa and Chapel Hill",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Indooroopilly?",
            "a": "Yes. Indooroopilly is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Indooroopilly?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Indooroopilly be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Indooroopilly?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "kenmore",
        "name": "Kenmore",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "West Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Kenmore | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Kenmore, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Kenmore",
        "intro": "Kenmore is an established western suburb with family homes and leafy residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Kenmore and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Existing fences are often extended or replaced to improve privacy between neighbouring homes.",
        "nearby": "Fig Tree Pocket, Kenmore Hills and Chapel Hill",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Kenmore?",
            "a": "Yes. Kenmore is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Kenmore?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Kenmore be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Kenmore?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "jindalee",
        "name": "Jindalee",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "West Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Jindalee | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Jindalee, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Jindalee",
        "intro": "Jindalee has established western housing and family residential streets. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Jindalee and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Matching an existing Colorbond colour and adding a gate are frequent Jindalee requests.",
        "nearby": "Mount Ommaney, Middle Park and Jamboree Heights",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Jindalee?",
            "a": "Yes. Jindalee is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Jindalee?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Jindalee be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Jindalee?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "springfield",
        "name": "Springfield",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "West Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Springfield | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Springfield, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Springfield",
        "intro": "Springfield includes newer estates and family housing in Brisbane's western growth corridor. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Springfield and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "New homes often need a complete Colorbond boundary, including gates.",
        "nearby": "Springfield Lakes, Brookwater and Augustine Heights",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Springfield?",
            "a": "Yes. Springfield is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Springfield?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Springfield be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Springfield?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "ipswich",
        "name": "Ipswich",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "West Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Ipswich | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Ipswich, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Ipswich",
        "intro": "Ipswich covers established streets and expanding residential areas west of Brisbane. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Ipswich and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "A mix of older fences and newer Colorbond boundaries is typical across Ipswich suburbs.",
        "nearby": "Booval, Raceview and Brassall",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Ipswich?",
            "a": "Yes. Ipswich is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Ipswich?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Ipswich be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Ipswich?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      },
      {
        "slug": "forest-lake",
        "name": "Forest Lake",
        "city": "brisbane",
        "cityName": "Brisbane",
        "state": "QLD",
        "region": "West Brisbane",
        "published": true,
        "services": [
          "fencing",
          "gates",
          "extensions"
        ],
        "title": "Colorbond Fencing Forest Lake | Gates and Fence Extensions",
        "description": "Request a Colorbond fencing, gate or fence extension quotation for Forest Lake, Brisbane. Supply and installation enquiries are assessed from project details and photographs.",
        "h1": "Colorbond fencing, gates and extensions in Forest Lake",
        "intro": "Forest Lake is a planned western suburb with estate housing and family homes. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for Forest Lake and arranges installation through the approved local service network after the project has been assessed.",
        "propertyNotes": "Estate colour matching and consistent gate styles are common Forest Lake requirements.",
        "nearby": "Doolandella, Pallara and Ellen Grove",
        "faqs": [
          {
            "q": "Do you install Colorbond fencing in Forest Lake?",
            "a": "Yes. Forest Lake is in the current Brisbane service area. Installation is arranged after the fence line, access and product choice have been reviewed."
          },
          {
            "q": "Can I request a Colorbond gate with the fence in Forest Lake?",
            "a": "Yes. Pedestrian and double Colorbond gates can be quoted with a new fence or as a replacement on an existing boundary."
          },
          {
            "q": "Can an existing Colorbond fence in Forest Lake be extended?",
            "a": "Often yes, if the posts, rails and sheet are suitable. Louvre, slat, lattice and sheet extensions are available in 300mm and 600mm heights, subject to assessment."
          },
          {
            "q": "Is there a Fencing.au office in Forest Lake?",
            "a": "No. Fencing.au does not claim a local office in every suburb. Enquiries are managed centrally and installation is arranged through the approved local network."
          }
        ]
      }
    ]
  },
  sydney: {
    slug: "sydney",
    name: "Sydney",
    state: "NSW",
    title: "Colorbond Fencing Sydney | Gates and Fence Extensions",
    description:
      "Colorbond fencing, matching gates and fence extensions for Sydney properties. Request a quotation for supply or installation across Greater Sydney suburbs.",
    h1: "Colorbond fencing, gates and fence extensions in Sydney",
    intro:
      "Fencing.au takes Sydney enquiries for new Colorbond fencing, fence replacement, matching gates and fence extensions. Quotations are prepared from the suburb, measurements, photographs and product choices. Installation is arranged through the approved local service network. Fencing.au does not operate a public office in every Sydney suburb.",
    suburbs: sydneySuburbs,
  },
};

export const publishedSuburbs = Object.values(cities).flatMap((city) =>
  city.suburbs.filter((suburb) => suburb.published),
);

export function getCity(slug: string) {
  if (slug === "melbourne" || slug === "brisbane" || slug === "sydney") return cities[slug];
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
