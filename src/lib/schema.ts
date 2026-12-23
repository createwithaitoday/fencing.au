import { site, siteUrl } from "@/data/site";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: site.name,
    url: siteUrl(),
    telephone: site.phoneInternational,
    email: site.emails.map((email) => email.address),
    areaServed: ["Melbourne VIC", "Brisbane QLD", "Sydney NSW"],
    description: site.description,
    identifier: site.licenceNsw,
  };
}

export function articleSchema(title: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${siteUrl()}${path}`,
    publisher: { "@type": "Organization", name: site.name },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: siteUrl(),
    publisher: { "@type": "Organization", name: site.name },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl()}${item.path}`,
    })),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteUrl()}${path}`,
    provider: { "@type": "Organization", name: site.name, telephone: site.phoneInternational },
    areaServed: ["Melbourne", "Brisbane", "Sydney"],
    serviceType: name,
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}
