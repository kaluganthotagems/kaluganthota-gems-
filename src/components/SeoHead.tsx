import { useEffect } from "react";
import { resolveAbsoluteUrl, SITE_LOGO_PATH, truncateMetaText } from "../lib/seo";

interface SeoHeadProps {
  title: string;
  description: string;
  ogType?: "website" | "article";
  image?: string;
  publishedTime?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export function SeoHead({
  title,
  description,
  ogType = "website",
  image = SITE_LOGO_PATH,
  publishedTime,
  jsonLd,
}: SeoHeadProps) {
  useEffect(() => {
    const cleanDescription = truncateMetaText(description, 160);
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${window.location.pathname}`;
    const resolvedImage = resolveAbsoluteUrl(image, origin);

    document.title = title;
    upsertMeta("name", "description", cleanDescription);
    upsertCanonical(canonicalUrl);

    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", cleanDescription);
    upsertMeta("property", "og:image", resolvedImage);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", cleanDescription);
    upsertMeta("name", "twitter:image", resolvedImage);

    const existingArticleTime = document.head.querySelector(
      'meta[property="article:published_time"]'
    );
    if (publishedTime) {
      upsertMeta("property", "article:published_time", publishedTime);
    } else if (existingArticleTime) {
      existingArticleTime.remove();
    }

    const scriptId = "route-schema-ld";
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (jsonLd) {
      if (!scriptEl) {
        scriptEl = document.createElement("script");
        scriptEl.type = "application/ld+json";
        scriptEl.id = scriptId;
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(
        Array.isArray(jsonLd)
          ? { "@context": "https://schema.org", "@graph": jsonLd }
          : jsonLd
      );
    } else if (scriptEl) {
      scriptEl.remove();
    }
  }, [title, description, ogType, image, publishedTime, jsonLd]);

  return null;
}
