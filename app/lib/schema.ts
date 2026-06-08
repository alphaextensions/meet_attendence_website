// JSON-LD schema builders. Keeping these as plain object factories means every
// page can compose exactly the structured data it needs from one tested source.

import {
  SITE_NAME,
  SITE_URL,
  CHROME_URL,
  RATING_VALUE,
  RATING_COUNT,
  url,
} from "./site";
import type { FaqItem } from "./faq";

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${SITE_NAME} — Google Meet Attendance Tracker`,
    operatingSystem: "Chrome, Chromium, Microsoft Edge, Brave",
    applicationCategory: "BrowserApplication",
    url: SITE_URL,
    downloadUrl: CHROME_URL,
    description:
      "A free browser extension that automatically tracks who attended your Google Meet — joins, leaves, late arrivals — and exports to CSV, Google Sheets, or PDF.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RATING_VALUE.toString(),
      ratingCount: RATING_COUNT.toString(),
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: url("/opengraph-image"),
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: it.a,
      },
    })),
  };
}

export function breadcrumbSchema(
  crumbs: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: url(c.path),
    })),
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url(opts.path),
    },
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: url("/opengraph-image") },
    },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
  };
}
