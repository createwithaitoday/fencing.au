export type ContentPage = {
  path: string;
  title: string;
  description: string;
  kicker: string;
  h1: string;
  answer: string;
  image: string;
  alt: string;
  sections: { heading: string; body: string[] }[];
  faqs: { q: string; a: string }[];
  links: { label: string; href: string }[];
};

export const pages: ContentPage[] = [
  {
    path: "/about/",
    title: "About",
    description:
      "Fencing.au is a centrally managed Australian Colorbond fencing business for Melbourne, Brisbane and Sydney, arranging quotations and installation through an approved local network.",
    kicker: "Business",
    h1: "A national Colorbond specialist for Melbourne, Brisbane and Sydney",
    answer:
      "Fencing.au specialises in Colorbond fencing, Colorbond gates and Colorbond fence extensions. Enquiries are managed centrally, quotations are prepared from project details, and installation is arranged through approved local subcontractors.",
    image: "/images/fence-01.webp",
    alt: "Colorbond fence beside a contemporary home",
    sections: [
      {
        heading: "What the business does",
        body: [
          "The work is limited to three product groups: Colorbond fencing, matching Colorbond gates, and Colorbond fence extensions. Timber, glass, pool, temporary and standalone aluminium slat fencing are not offered as services.",
          "Aluminium components are used only where they form part of a louvre or slat fence extension.",
        ],
      },
      {
        heading: "How quotations and installation work",
        body: [
          "Customers send the suburb, product choice, measurements and photographs. The quotation is prepared from that information. Where a site inspection is required, that is confirmed before installation is arranged.",
          "Fencing.au does not claim a public office or local staff in every suburb.",
        ],
      },
      {
        heading: "Business credentials",
        body: [
          "Fencing Licence: 269038C. This licence is a New South Wales credential and is not presented as a Victorian or Queensland licence.",
          "ABN 76 612 245 594. Enquiries can be sent to enquiries@fencing.au or contact@fencing.au.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which cities are currently served?",
        a: "Melbourne, Brisbane and Sydney are the current service markets. Other Australian cities are planned for later expansion and are not published as active service areas yet.",
      },
    ],
    links: [
      { label: "Locations", href: "/locations/" },
      { label: "Melbourne", href: "/melbourne/" },
      { label: "Brisbane", href: "/brisbane/" },
      { label: "Sydney", href: "/sydney/" },
      { label: "Get a quote", href: "/get-a-quote/" },
    ],
  },
  {
    path: "/colorbond-fencing/",
    title: "Colorbond Fencing",
    description:
      "Colorbond fencing for residential boundaries, including new fences, replacement, colours, profiles and heights. Request a Melbourne, Brisbane or Sydney quotation.",
    kicker: "Colorbond fencing",
    h1: "Colorbond fencing for Australian residential boundaries",
    answer:
      "Colorbond fencing is a steel boundary fence made from Colorbond posts, rails and sheets. It is used for privacy, a consistent street line and low-maintenance residential boundaries.",
    image: "/images/fence-02.webp",
    alt: "Dark Colorbond boundary fence",
    sections: [
      {
        heading: "What a Colorbond fence includes",
        body: [
          "A typical panel uses C-posts, top and bottom rails and infill sheets. Standard residential panels are commonly about 2.4m long. Extended panels of about 3.1m are also used where the boundary suits that spacing.",
          "Two sheet profiles are widely used: Standard/Trimdek, with a wide shallow rib, and New Style/Zig Zag, with a sharper rib. The choice is usually visual or a match to an existing fence.",
        ],
      },
      {
        heading: "Heights, colours and replacement",
        body: [
          "Common residential heights include 1.5m, 1.8m and 2.1m. Heights above the usual local limit can require council approval, and that depends on the property.",
          "A new fence, a full replacement and a later height extension are different projects. If the existing posts and sheets are sound, an extension may be considered. If the fence is leaning, rusted or poorly aligned, replacement is usually the better path.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Colorbond fencing only for new homes?",
        a: "No. It is used on new estates, established homes and replacement boundaries where an older fence is no longer suitable.",
      },
      {
        q: "Can the frame and sheets be different colours?",
        a: "Yes, a different frame colour to the sheets is commonly available. Confirm the combination in the quotation.",
      },
    ],
    links: [
      { label: "Installation", href: "/colorbond-fence-installation/" },
      { label: "Replacement", href: "/colorbond-fence-replacement/" },
      { label: "Prices", href: "/colorbond-fence-prices/" },
      { label: "Colours", href: "/colorbond-fence-colours/" },
      { label: "Melbourne", href: "/melbourne/colorbond-fencing/" },
      { label: "Brisbane", href: "/brisbane/colorbond-fencing/" },
      { label: "Sydney", href: "/sydney/colorbond-fencing/" },
    ],
  },
  {
    path: "/colorbond-fence-installation/",
    title: "Colorbond Fence Installation",
    description:
      "How Colorbond fence installation is planned, from measurements and post positions to sheets, gates and site access.",
    kicker: "Installation",
    h1: "Colorbond fence installation, planned from the boundary out",
    answer:
      "Colorbond fence installation sets posts, rails and sheets along the agreed boundary, with gates added where required. The method depends on access, ground conditions, slope and whether an old fence must be removed.",
    image: "/images/fence-10.webp",
    alt: "Colorbond side fence and matching gate beside a brick home",
    sections: [
      {
        heading: "What happens before installation",
        body: [
          "The quotation needs the suburb, approximate length, height, colour, profile, access and whether an existing fence is being removed. Photographs of the full fence line are useful.",
          "Slope, retaining edges, services and tight side access can change the installation method. Those details are assessed before work is arranged.",
        ],
      },
      {
        heading: "During installation",
        body: [
          "Posts are set to the agreed line and height. Rails and sheets are then fitted, and gates are hung to the matching fence. The finished line should be consistent, with sheets seated in the rails and posts plumb.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to remove the old fence first?",
        a: "If a replacement is required, removal is usually part of the project. Say so in the quotation request so disposal and access can be included.",
      },
    ],
    links: [
      { label: "Colorbond fencing", href: "/colorbond-fencing/" },
      { label: "Replacement", href: "/colorbond-fence-replacement/" },
      { label: "Get a quote", href: "/get-a-quote/" },
    ],
  },
  {
    path: "/colorbond-fence-replacement/",
    title: "Colorbond Fence Replacement",
    description:
      "When to replace an existing fence with Colorbond, and what information is needed for a replacement quotation.",
    kicker: "Replacement",
    h1: "Replace a tired boundary with Colorbond fencing",
    answer:
      "Colorbond fence replacement removes an unsuitable existing fence and installs a new Colorbond boundary. It is usually considered when posts are failing, sheets are damaged, or the current fence no longer provides privacy.",
    image: "/images/fence-02.webp",
    alt: "Replacement Colorbond boundary fence",
    sections: [
      {
        heading: "Replace or extend?",
        body: [
          "If the existing fence is already Colorbond and the posts, rails and sheets are sound, a 300mm or 600mm extension may add height without a full replacement.",
          "If the fence leans, the posts have failed, or the sheets are badly damaged, replacement is usually more reliable than adding height.",
        ],
      },
      {
        heading: "What to include in the enquiry",
        body: [
          "Photographs of the existing fence, posts, ground line and access help confirm whether removal, disposal and new gates are required.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can only part of a fence be replaced?",
        a: "Sometimes a damaged run can be replaced while a sound section remains. The quotation should say which lengths are included.",
      },
    ],
    links: [
      { label: "Fence extensions", href: "/colorbond-fence-extensions/" },
      { label: "Installation", href: "/colorbond-fence-installation/" },
      { label: "Prices", href: "/colorbond-fence-prices/" },
    ],
  },
  {
    path: "/colorbond-fence-prices/",
    title: "Colorbond Fence Prices",
    description:
      "What affects Colorbond fencing prices, including length, height, removal, access, gates and site conditions. Request a project quotation.",
    kicker: "Pricing",
    h1: "What affects Colorbond fence prices",
    answer:
      "Colorbond fencing prices depend on length, height, colour, profile, gates, old-fence removal, access, slope and ground conditions. A project quotation is required because those factors change from site to site.",
    image: "/images/fence-01.webp",
    alt: "Colorbond fence used to illustrate pricing factors",
    sections: [
      {
        heading: "The main cost factors",
        body: [
          "Longer boundaries use more panels. Taller fences use more material and can need different posts. Gates, custom widths and difficult access add labour.",
          "Removal of an existing fence, disposal, stepped panels on a slope, and poor ground conditions also affect the quotation.",
        ],
      },
      {
        heading: "Why a single published rate is not used here",
        body: [
          "A per-metre figure without site details is misleading. Fencing.au prepares a quotation from the project information rather than publishing an invented installed price.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get a price from photographs?",
        a: "Photographs and approximate measurements are enough to start. A site measure may still be required before a final installation price is confirmed.",
      },
    ],
    links: [
      { label: "Get a quote", href: "/get-a-quote/" },
      { label: "Gate prices", href: "/colorbond-gates/prices/" },
      { label: "Extension kits", href: "/colorbond-fence-extensions/diy-kits/" },
    ],
  },
  {
    path: "/colorbond-fence-colours/",
    title: "Colorbond Fence Colours",
    description:
      "Common Colorbond fence colours, including Monument, Woodland Grey, Surfmist and Basalt, with guidance on matching an existing fence.",
    kicker: "Colours",
    h1: "Colorbond fence colours for sheets, frames and extensions",
    answer:
      "Colorbond fencing is available in a range of steel colours. Popular residential choices include Monument, Woodland Grey, Surfmist, Basalt, Dune and Shale Grey. Screen images are indicative only.",
    image: "/images/hero-colorbond-fence.webp",
    alt: "Close view of Colorbond fence sheeting",
    sections: [
      {
        heading: "Matching an existing fence",
        body: [
          "If only part of a boundary is being replaced, or an extension is being added, the existing colour and sheet profile should be identified. A photograph in daylight is more reliable than a colour name remembered from memory.",
        ],
      },
      {
        heading: "Frame and sheet combinations",
        body: [
          "The posts and rails can often be a different colour from the sheets. That combination should be confirmed in the quotation, including any extension posts and rails.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do all colours cost the same?",
        a: "Many standard Colorbond fence colours are offered at the same price, but availability can vary. The quotation confirms the selected colour.",
      },
    ],
    links: [
      { label: "Colorbond fencing", href: "/colorbond-fencing/" },
      { label: "Fence extensions", href: "/colorbond-fence-extensions/" },
    ],
  },
  {
    path: "/colorbond-gates/",
    title: "Colorbond Gates",
    description:
      "Colorbond pedestrian, single and double gates made to match Colorbond fencing. Request a quotation for installation or replacement.",
    kicker: "Colorbond gates",
    h1: "Colorbond gates that match the fence",
    answer:
      "Colorbond gates use a steel frame and Colorbond sheets so the gate reads as part of the fence. Pedestrian, single and double gates can be quoted for new fences or as replacements.",
    image: "/images/gate-single-01.webp",
    alt: "Colorbond pedestrian gate matching the fence",
    sections: [
      {
        heading: "Gate types",
        body: [
          "A pedestrian or single gate is used for everyday access. A double gate provides a wider opening for vehicles or equipment. Custom widths are quoted from the measured opening.",
          "Automatic gate motors are not advertised as a current service.",
        ],
      },
      {
        heading: "Matching the fence",
        body: [
          "The gate should follow the fence height, colour and sheet profile. Lattice, louvre or slat tops can be considered where they match the fence design.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a gate be replaced without replacing the fence?",
        a: "Yes, if the posts and opening are suitable. Photographs of the existing gate, posts and latch side help confirm that.",
      },
    ],
    links: [
      { label: "Pedestrian gates", href: "/colorbond-gates/pedestrian/" },
      { label: "Double gates", href: "/colorbond-gates/double/" },
      { label: "Gate prices", href: "/colorbond-gates/prices/" },
      { label: "Gate extensions", href: "/colorbond-fence-extensions/gate-extensions/" },
    ],
  },
  {
    path: "/colorbond-gates/pedestrian/",
    title: "Colorbond Pedestrian Gates",
    description:
      "Colorbond pedestrian and single gates for side access, matched to the fence colour, height and profile.",
    kicker: "Pedestrian gates",
    h1: "Colorbond pedestrian gates for everyday access",
    answer:
      "A Colorbond pedestrian gate is a single gate used for people access through a Colorbond fence. It is built to match the fence height, colour and sheet profile.",
    image: "/images/gate-single-01.webp",
    alt: "Colorbond pedestrian gate",
    sections: [
      {
        heading: "What to measure",
        body: [
          "Provide the clear opening, preferred height, swing direction and whether the existing gate or posts are being removed. Photographs of both sides of the opening are useful.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a pedestrian gate include a lattice or louvre top?",
        a: "Yes, where that top matches the fence design. Confirm the height and style in the quotation.",
      },
    ],
    links: [
      { label: "All gates", href: "/colorbond-gates/" },
      { label: "Double gates", href: "/colorbond-gates/double/" },
    ],
  },
  {
    path: "/colorbond-gates/double/",
    title: "Colorbond Double Gates",
    description:
      "Colorbond double gates for wider openings, matched to the adjoining fence. Request a quotation with the opening width and photographs.",
    kicker: "Double gates",
    h1: "Colorbond double gates for wider openings",
    answer:
      "A Colorbond double gate uses two leaves to create a wider opening than a pedestrian gate. It is used for vehicle or equipment access and should match the adjoining fence.",
    image: "/images/gate-double-04.webp",
    alt: "Cream Colorbond double driveway gates with two matching leaves",
    sections: [
      {
        heading: "Quoting a double gate",
        body: [
          "Provide the overall opening width, height, colour, ground clearance and whether the gates need to open over a driveway or garden. Photographs of the posts and approach help confirm swing and latching.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are automatic double gates offered?",
        a: "Automatic motors are not advertised as a current service. Manual Colorbond double gates can be quoted.",
      },
    ],
    links: [
      { label: "All gates", href: "/colorbond-gates/" },
      { label: "Pedestrian gates", href: "/colorbond-gates/pedestrian/" },
    ],
  },
  {
    path: "/colorbond-gates/prices/",
    title: "Colorbond Gate Prices",
    description:
      "What affects Colorbond gate prices, including width, height, frame, removal and matching the existing fence.",
    kicker: "Gate pricing",
    h1: "What affects Colorbond gate prices",
    answer:
      "Colorbond gate prices depend on whether the gate is single or double, the opening width, height, colour, frame, hardware, removal of an existing gate and site access.",
    image: "/images/gate-04.webp",
    alt: "Colorbond gate with lattice top",
    sections: [
      {
        heading: "Why gate prices vary",
        body: [
          "A standard pedestrian gate is a different project from a wide double gate. Custom widths, matching an older fence profile, and replacing damaged posts all change the quotation.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a gate be quoted with a new fence?",
        a: "Yes. A fence and gate package is one of the quotation options.",
      },
    ],
    links: [
      { label: "Get a quote", href: "/get-a-quote/" },
      { label: "Colorbond gates", href: "/colorbond-gates/" },
    ],
  },
  {
    path: "/colorbond-fence-extensions/",
    title: "Colorbond Fence Extensions",
    description:
      "Add height to an existing Colorbond fence with louvre, slat, lattice or sheet extensions in 300mm or 600mm. Request supply-only or installation pricing.",
    kicker: "Fence extensions",
    h1: "Colorbond fence extensions for extra height and privacy",
    answer:
      "A Colorbond fence extension adds height to a suitable existing Colorbond fence. The extension post slots over a compatible C-post, so the fence usually does not need to be pulled apart. Suitability depends on the existing fence.",
    image: "/images/hero/louvre-extension.webp",
    alt: "Colorbond fence with louvre extensions along a paved residential path",
    sections: [
      {
        heading: "Four extension designs",
        body: [
          "Louvre, horizontal slat, lattice and solid sheet extensions are the current product types. Each is available in 300mm and 600mm heights. Standard panel length is approximately 2.36m, with an extended length of approximately 3.1m.",
        ],
      },
      {
        heading: "What must be checked first",
        body: [
          "The existing post profile, rails, sheet profile and fence condition decide whether an extension can be fitted. If the post profile is unknown, upload a close photograph of the post.",
          "Extra height can increase wind load. Not every extension suits every existing fence.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I buy extensions as DIY kits?",
        a: "Yes. Supply-only kits and supply-and-installation quotations can both be requested.",
      },
    ],
    links: [
      { label: "Louvre", href: "/colorbond-fence-extensions/louvre/" },
      { label: "Slat", href: "/colorbond-fence-extensions/slat/" },
      { label: "Lattice", href: "/colorbond-fence-extensions/lattice/" },
      { label: "Sheet", href: "/colorbond-fence-extensions/sheet/" },
      { label: "300mm", href: "/colorbond-fence-extensions/300mm/" },
      { label: "600mm", href: "/colorbond-fence-extensions/600mm/" },
      { label: "Post profiles", href: "/colorbond-fence-extensions/post-profiles/" },
    ],
  },
];

export function getPage(path: string) {
  return pages.find((page) => page.path === path);
}
