export interface Author {
  name: string;
  firstName: string;
  role: string;
  company: string;
  address: string;
  location: string;
  phone: string;
  phoneHref: string;
  whatsappHref: string;
  email: string;
  salesEmail: string;
  generalEmail: string;
  website: string;
  avatar: string;
  bio: string;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; quote: string; author?: string; source?: string }
  | {
      type: "spec";
      title: string;
      rows: { label: string; value: string }[];
      caption?: string;
    }
  | { type: "image"; src: string; alt: string; caption?: string; size?: "default" | "wide" }
  | { type: "gallery"; images: { src: string; alt: string; caption?: string }[] }
  | {
      type: "documents";
      title: string;
      caption?: string;
      items: {
        title: string;
        meta: string;
        href: string;
        download?: boolean;
        internal?: boolean;
      }[];
    };

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  date: string;
  readTime: string;
  author: Author;
  tags: string[];
  blocks: ArticleBlock[];
}

export type DiagramKey = "cushion" | "octahedron" | "oval";

export interface GalleryItem {
  id: string;
  kind: "photo" | "diagram";
  src?: string;
  diagramKey?: DiagramKey;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: "Sapphires" | "Mining" | "Rough" | "Jewelry" | "Craft" | "Diagrams";
  meta: string;
}

/**
 * Returns sorted unique category tags across all articles.
 */
export function getAllCategories(items: Article[]): string[] {
  const unique = new Set<string>();
  for (const item of items) {
    for (const tag of item.tags) {
      unique.add(tag);
    }
  }
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

/**
 * Filters articles by category tag. Passing "All" or empty string returns all items.
 */
export function filterArticlesByCategory(items: Article[], category: string): Article[] {
  const normalized = category.trim().toLowerCase();
  if (!normalized || normalized === "all") {
    return items;
  }
  return items.filter((article) =>
    article.tags.some((tag) => tag.toLowerCase() === normalized)
  );
}

/**
 * Searches articles across title, excerpt, tags, paragraphs, headings, and gem spec entries.
 */
export function searchArticles(items: Article[], query: string): Article[] {
  const trimmed = query.trim().toLowerCase();
  if (trimmed.length < 2) {
    return [];
  }
  return items.filter((article) => {
    if (article.title.toLowerCase().includes(trimmed)) return true;
    if (article.excerpt.toLowerCase().includes(trimmed)) return true;
    if (article.tags.some((tag) => tag.toLowerCase().includes(trimmed))) return true;
    return article.blocks.some((block) => {
      if (block.type === "paragraph" || block.type === "heading") {
        return block.text.toLowerCase().includes(trimmed);
      }
      if (block.type === "spec") {
        if (block.title.toLowerCase().includes(trimmed)) return true;
        return block.rows.some(
          (row) =>
            row.label.toLowerCase().includes(trimmed) ||
            row.value.toLowerCase().includes(trimmed)
        );
      }
      return false;
    });
  });
}

/**
 * Finds an article by its URL slug.
 */
export function getArticleBySlug(items: Article[], slug: string | undefined): Article | undefined {
  if (!slug) return undefined;
  return items.find((article) => article.slug === slug);
}

export interface WholesaleEstimateInput {
  usdPerCt: number;
  indicativeLkrPerCt: number;
  carats: number;
  minCarats?: number;
}

export interface WholesaleEstimateResult {
  validCarats: number;
  totalUsd: number;
  totalIndicativeLkr: number;
  meetsMinimum: boolean;
}

/**
 * Computes wholesale lot totals from a rate-sheet row and carat weight.
 * Returns zeroed totals for non-positive or non-finite carat inputs.
 */
export function calculateWholesaleEstimate(
  input: WholesaleEstimateInput
): WholesaleEstimateResult {
  const safeCarats = Number.isFinite(input.carats) && input.carats > 0 ? input.carats : 0;
  const totalUsd = Number((safeCarats * input.usdPerCt).toFixed(2));
  const totalIndicativeLkr = Number((safeCarats * input.indicativeLkrPerCt).toFixed(2));
  const minRequired = input.minCarats ?? 0;
  return {
    validCarats: safeCarats,
    totalUsd,
    totalIndicativeLkr,
    meetsMinimum: minRequired === 0 ? safeCarats > 0 : safeCarats >= minRequired,
  };
}

/**
 * Filters gallery items by category. Passing "All" returns all items.
 */
export function filterGalleryByCategory(items: GalleryItem[], category: string): GalleryItem[] {
  const normalized = category.trim().toLowerCase();
  if (!normalized || normalized === "all") {
    return items;
  }
  return items.filter((item) => item.category.toLowerCase() === normalized);
}
