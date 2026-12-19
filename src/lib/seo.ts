import type { Article } from "./blogUtils";

export const SITE_BRAND = "Kaluganthota Gems";
export const SITE_ORIGIN = "https://kaluganthotagems.lk";
export const SITE_LOGO_PATH = "/assets/kaluganthota-logo-hd.jpg";

/**
 * Truncates text cleanly on a word boundary so search descriptions never cut mid-word.
 */
export function truncateMetaText(text: string, maxLength: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) {
    return clean;
  }
  const sliced = clean.slice(0, Math.max(0, maxLength - 1));
  const lastSpace = sliced.lastIndexOf(" ");
  const boundary = lastSpace > Math.floor(maxLength * 0.5) ? lastSpace : sliced.length;
  return `${sliced.slice(0, boundary).replace(/[.,;:\-–—]+$/, "")}…`;
}

/**
 * Builds a branded page title keeping total length concise for search snippets.
 */
export function buildPageTitle(section: string): string {
  const clean = section.trim();
  if (!clean) {
    return `${SITE_BRAND} | Sri Lankan Gems & Wholesale Sapphires`;
  }
  const full = `${clean} | ${SITE_BRAND}`;
  if (full.length <= 62) {
    return full;
  }
  const maxSectionLen = Math.max(12, 62 - (` | ${SITE_BRAND}`).length);
  return `${truncateMetaText(clean, maxSectionLen)} | ${SITE_BRAND}`;
}

/**
 * Converts a relative asset path into an absolute URL using the provided origin.
 */
export function resolveAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalizedOrigin = origin.replace(/\/+$/, "");
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${normalizedOrigin}${normalizedPath}`;
}

export interface BreadcrumbEntry {
  name: string;
  url: string;
}

/**
 * Generates a Schema.org BreadcrumbList JSON-LD object.
 */
export function buildBreadcrumbJsonLd(items: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generates a Schema.org BlogPosting JSON-LD object for article pages.
 */
export function buildArticleJsonLd(
  article: Article,
  canonicalUrl: string,
  imageUrl: string,
  origin: string = SITE_ORIGIN
) {
  const parsedDate = new Date(article.date);
  const isoDate = Number.isNaN(parsedDate.getTime())
    ? undefined
    : parsedDate.toISOString().split("T")[0];

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: truncateMetaText(article.title, 110),
    description: truncateMetaText(article.excerpt, 160),
    image: imageUrl,
    datePublished: isoDate,
    dateModified: isoDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    inLanguage: "en",
    keywords: [
      ...article.tags,
      "Sri Lankan gems",
      "Ceylon sapphire",
      "Kaluganthota Gems",
    ].join(", "),
    author: [
      {
        "@type": "Person",
        name: "K.D. Dilip Priyantha Ferdinando",
        jobTitle: article.author.role,
        email: article.author.email,
      },
      {
        "@type": "Person",
        name: "Viraj Thotagamuwa",
        jobTitle: article.author.role,
        email: article.author.salesEmail,
      },
    ],
    publisher: {
      "@type": "Organization",
      name: SITE_BRAND,
      url: origin,
      logo: {
        "@type": "ImageObject",
        url: resolveAbsoluteUrl(SITE_LOGO_PATH, origin),
      },
    },
  };
}

/**
 * Generates Schema.org OfferCatalog JSON-LD for the Wholesale & Shipping page.
 */
export function buildWholesaleCatalogJsonLd(canonicalUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Kaluganthota Gems Wholesale Sri Lankan Gemstone Price List",
    url: canonicalUrl,
    description:
      "Wholesale per-carat reference rates for natural unheated and heated Ceylon sapphires (minimum 50 CT), star sapphires, and semi-precious Sri Lankan gemstones below 1.5 ct.",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Natural Unheated Ceylon Sapphires (Min. 50 CT Wholesale)",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 50,
          maxPrice: 300,
          priceCurrency: "USD",
          unitText: "carat",
        },
        availability: "https://schema.org/InStock",
        areaServed: "Worldwide",
      },
      {
        "@type": "Offer",
        name: "Natural Heated Ceylon Sapphires (Min. 50 CT Wholesale)",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 30,
          maxPrice: 250,
          priceCurrency: "USD",
          unitText: "carat",
        },
        availability: "https://schema.org/InStock",
        areaServed: "Worldwide",
      },
      {
        "@type": "Offer",
        name: "Natural Star Sapphires (6-Ray Asterism)",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 25,
          maxPrice: 100,
          priceCurrency: "USD",
          unitText: "carat",
        },
        availability: "https://schema.org/InStock",
        areaServed: "Worldwide",
      },
      {
        "@type": "Offer",
        name: "Semi-Precious Sri Lankan Gemstones (Below 1.5 ct per stone)",
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: 2,
          maxPrice: 180,
          priceCurrency: "USD",
          unitText: "carat",
        },
        availability: "https://schema.org/InStock",
        areaServed: "Worldwide",
      },
    ],
  };
}
