import { articles } from "@/data/articles";
import { colours } from "@/data/colours";
import { pages } from "@/data/pages";

export type SearchLink = { label: string; href: string; summary?: string };
export type SearchSection = { title: string; links: SearchLink[] };

const extensionPages: SearchLink[] = [
  { label: "Fence extensions", href: "/colorbond-fence-extensions/" },
  { label: "Louvre extensions", href: "/colorbond-fence-extensions/louvre/" },
  { label: "Horizontal slat extensions", href: "/colorbond-fence-extensions/slat/" },
  { label: "Lattice extensions", href: "/colorbond-fence-extensions/lattice/" },
  { label: "Solid sheet extensions", href: "/colorbond-fence-extensions/sheet/" },
  { label: "300mm extensions", href: "/colorbond-fence-extensions/300mm/" },
  { label: "600mm extensions", href: "/colorbond-fence-extensions/600mm/" },
  { label: "DIY kits", href: "/colorbond-fence-extensions/diy-kits/" },
  { label: "Extension installation", href: "/colorbond-fence-extensions/installation/" },
  { label: "Post profiles", href: "/colorbond-fence-extensions/post-profiles/" },
  { label: "Gate extensions", href: "/colorbond-fence-extensions/gate-extensions/" },
  { label: "Extension colours", href: "/colorbond-fence-extensions/colours/" },
  { label: "Compatibility", href: "/colorbond-fence-extensions/compatibility/" },
  { label: "Extension pricing", href: "/colorbond-fence-extensions/pricing/" },
  { label: "Extension FAQs", href: "/colorbond-fence-extensions/faqs/" },
];

export const searchCatalogue: SearchSection[] = [
  {
    title: "Services",
    links: [
      { label: "Home", href: "/" },
      ...pages
        .filter((page) => page.path !== "/about/" && page.path !== "/colorbond-fence-colours/")
        .map((page) => ({ label: page.title, href: page.path, summary: page.description })),
      { label: "Gallery", href: "/gallery/" },
      { label: "Videos", href: "/videos/", summary: "Colorbond fencing, gate and fence extension videos." },
      { label: "Get a quote", href: "/get-a-quote/" },
      { label: "Book a free site inspection", href: "/book-site-inspection/" },
    ],
  },
  {
    title: "Fence extensions",
    links: extensionPages,
  },
  {
    title: "Colorbond colours",
    links: [
      { label: "Colour chart", href: "/colorbond-colours/" },
      ...colours
        .filter((colour) => colour.official)
        .slice(0, 18)
        .map((colour) => ({ label: colour.name, href: `/colorbond-colours/${colour.slug}/` })),
    ],
  },
  {
    title: "Locations",
    links: [
      { label: "All locations", href: "/locations/" },
      { label: "Melbourne", href: "/melbourne/" },
      { label: "Brisbane", href: "/brisbane/" },
      { label: "Sydney", href: "/sydney/" },
      { label: "Greater Melbourne directory", href: "/locations/melbourne/" },
      { label: "Greater Brisbane directory", href: "/locations/brisbane/" },
      { label: "Greater Sydney directory", href: "/locations/sydney/" },
    ],
  },
  {
    title: "Knowledge centre",
    links: [
      { label: "Knowledge centre", href: "/knowledge/" },
      ...articles.map((article) => ({ label: article.title, href: `/knowledge/${article.slug}/` })),
    ],
  },
  {
    title: "Business",
    links: [
      { label: "About", href: "/about/" },
      { label: "Contact", href: "/contact/" },
      { label: "Quick contact", href: "/contact/?mode=quick" },
      { label: "Detailed contact", href: "/contact/?mode=detailed" },
      { label: "Search", href: "/search/" },
      { label: "Privacy policy", href: "/privacy-policy/" },
      { label: "Terms and conditions", href: "/terms-and-conditions/" },
    ],
  },
];
