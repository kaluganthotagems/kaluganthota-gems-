import test from "node:test";
import assert from "node:assert/strict";
import {
  getAllCategories,
  filterArticlesByCategory,
  searchArticles,
  getArticleBySlug,
  filterGalleryByCategory,
  calculateWholesaleEstimate,
  type Article,
  type GalleryItem,
} from "./blogUtils";

const mockAuthor = {
  name: "Dilip",
  firstName: "Dilip",
  role: "Managing Director",
  company: "Kaluganthota Gems",
  address: "No. 109/1A, Nugahenawaththa, Bombuwala, Kalutara South, Sri Lanka",
  location: "Kalutara South, Sri Lanka",
  phone: "+94 77 496 2021",
  phoneHref: "tel:+94774962021",
  whatsappHref: "https://wa.me/94774962021",
  email: "dilip@kaluganthotagems.lk",
  salesEmail: "sales@kaluganthotagems.lk",
  generalEmail: "kaluganthotagems@gmail.com",
  website: "https://kaluganthotagems.lk",
  avatar: "md.jpg",
  bio: "Natural Ceylon gemstones from Sri Lanka.",
};

const sampleArticles: Article[] = [
  {
    id: "1",
    slug: "royal-blue-ceylon-sapphire",
    title: "Evaluating Royal Blue Ceylon Sapphires",
    excerpt: "What distinguishes natural cornflower and royal blue corundum from Sri Lanka.",
    coverImage: "sapphire.jpg",
    date: "May 14, 2026",
    readTime: "7 min read",
    author: mockAuthor,
    tags: ["Sapphires", "Origin"],
    blocks: [
      { type: "paragraph", text: "Natural illumination reveals silk and color zoning." },
      {
        type: "spec",
        title: "Reference Profile",
        rows: [
          { label: "Origin", value: "Ratnapura, Sri Lanka" },
          { label: "Treatment", value: "Unheated / Heated disclosed" },
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "padparadscha-lotus-hue",
    title: "The Rare Balance of Padparadscha Sapphires",
    excerpt: "Understanding sunset pink-orange saturation in untreated Ceylon stones.",
    coverImage: "padparadscha.jpg",
    date: "April 28, 2026",
    readTime: "6 min read",
    author: mockAuthor,
    tags: ["Sapphires", "Rarity"],
    blocks: [
      { type: "paragraph", text: "Named after the lotus blossom of Sri Lanka." },
    ],
  },
];

const sampleGallery: GalleryItem[] = [
  {
    id: "g1",
    kind: "photo",
    src: "sapphire.jpg",
    width: 1200,
    height: 900,
    alt: "Royal blue sapphire",
    caption: "Ceylon Blue Cushion",
    category: "Sapphires",
    meta: "Natural daylight · 10x loupe",
  },
  {
    id: "g2",
    kind: "diagram",
    diagramKey: "cushion",
    width: 900,
    height: 1125,
    alt: "Cushion cut blueprint",
    caption: "Cushion Facet Study",
    category: "Diagrams",
    meta: "Facet proportion study",
  },
];

test("getAllCategories returns sorted unique tags", () => {
  assert.deepEqual(getAllCategories(sampleArticles), [
    "Origin",
    "Rarity",
    "Sapphires",
  ]);
});

test("filterArticlesByCategory filters posts by tag and handles All", () => {
  assert.equal(filterArticlesByCategory(sampleArticles, "All").length, 2);
  assert.equal(filterArticlesByCategory(sampleArticles, "").length, 2);
  const rarity = filterArticlesByCategory(sampleArticles, "rarity");
  assert.equal(rarity.length, 1);
  assert.equal(rarity[0].slug, "padparadscha-lotus-hue");
});

test("searchArticles matches title, excerpt, tags, paragraphs, and spec values", () => {
  assert.equal(searchArticles(sampleArticles, "a").length, 0);
  assert.equal(searchArticles(sampleArticles, "lotus").length, 1);
  assert.equal(searchArticles(sampleArticles, "ratnapura").length, 1);
  assert.equal(searchArticles(sampleArticles, "sapphires").length, 2);
  assert.equal(searchArticles(sampleArticles, "diamond").length, 0);
});

test("getArticleBySlug resolves slug cleanly", () => {
  assert.equal(getArticleBySlug(sampleArticles, "padparadscha-lotus-hue")?.id, "2");
  assert.equal(getArticleBySlug(sampleArticles, "unknown"), undefined);
  assert.equal(getArticleBySlug(sampleArticles, undefined), undefined);
});

test("filterGalleryByCategory filters gallery categories case-insensitively", () => {
  assert.equal(filterGalleryByCategory(sampleGallery, "All").length, 2);
  assert.equal(filterGalleryByCategory(sampleGallery, "diagrams").length, 1);
  assert.equal(filterGalleryByCategory(sampleGallery, "Sapphires")[0].id, "g1");
});

test("calculateWholesaleEstimate computes totals and enforces minimum carats", () => {
  const met = calculateWholesaleEstimate({
    usdPerCt: 160,
    indicativeLkrPerCt: 52960,
    carats: 50,
    minCarats: 50,
  });
  assert.equal(met.validCarats, 50);
  assert.equal(met.totalUsd, 8000);
  assert.equal(met.totalIndicativeLkr, 2648000);
  assert.equal(met.meetsMinimum, true);

  const below = calculateWholesaleEstimate({
    usdPerCt: 50,
    indicativeLkrPerCt: 16550,
    carats: 25,
    minCarats: 50,
  });
  assert.equal(below.meetsMinimum, false);
  assert.equal(below.totalUsd, 1250);

  const invalid = calculateWholesaleEstimate({
    usdPerCt: 30,
    indicativeLkrPerCt: 9930,
    carats: Number.NaN,
    minCarats: 50,
  });
  assert.equal(invalid.validCarats, 0);
  assert.equal(invalid.totalUsd, 0);
  assert.equal(invalid.meetsMinimum, false);
});
