import test from "node:test";
import assert from "node:assert/strict";
import {
  truncateMetaText,
  buildPageTitle,
  resolveAbsoluteUrl,
  buildBreadcrumbJsonLd,
  buildArticleJsonLd,
  buildWholesaleCatalogJsonLd,
} from "./seo";
import type { Article } from "./blogUtils";

const sampleArticle: Article = {
  id: "1",
  slug: "identifying-natural-ceylon-sapphires",
  title: "Evaluating Natural Ceylon Sapphires in Daylight",
  excerpt:
    "Why north-window illumination, fine rutile silk, and open blue saturation remain the truest tests when selecting Sri Lankan corundum.",
  coverImage: "/assets/sapphire.jpg",
  date: "May 14, 2026",
  readTime: "7 min read",
  tags: ["Sapphires", "Origin"],
  author: {
    name: "Dilip",
    firstName: "Dilip",
    role: "Managing Director",
    company: "Kaluganthota Gems",
    address: "No. 109/1A, Bombuwala, Kalutara South, Sri Lanka",
    location: "Kalutara South, Sri Lanka",
    phone: "+94 77 496 2021",
    phoneHref: "tel:+94774962021",
    whatsappHref: "https://wa.me/94774962021",
    email: "dilip@kaluganthotagems.lk",
    salesEmail: "sales@kaluganthotagems.lk",
    generalEmail: "kaluganthotagems@gmail.com",
    website: "https://kaluganthotagems.lk",
    avatar: "/assets/md.jpg",
    bio: "Natural Ceylon gemstones.",
  },
  blocks: [],
};

test("truncateMetaText trims on word boundary without cutting mid-word", () => {
  const short = truncateMetaText("Natural Ceylon sapphires", 60);
  assert.equal(short, "Natural Ceylon sapphires");

  const longText = "Natural Ceylon sapphires exported legally from Sri Lanka to Europe and worldwide buyers.";
  const clipped = truncateMetaText(longText, 50);
  assert.ok(clipped.length <= 50);
  assert.ok(clipped.endsWith("…"));
  assert.ok(!clipped.includes("Euro…"));
});

test("buildPageTitle includes brand and stays compact", () => {
  const title = buildPageTitle("Wholesale Pricing & EU Shipping");
  assert.equal(title, "Wholesale Pricing & EU Shipping | Kaluganthota Gems");
  assert.ok(title.length <= 62);

  const veryLong = buildPageTitle(
    "Worldwide Shipping, European Wholesale Pricing & Buyer Agreement"
  );
  assert.ok(veryLong.endsWith("| Kaluganthota Gems"));
  assert.ok(veryLong.length <= 62);
});

test("resolveAbsoluteUrl normalizes relative and absolute paths", () => {
  assert.equal(
    resolveAbsoluteUrl("/wholesale", "https://kaluganthotagems.lk/"),
    "https://kaluganthotagems.lk/wholesale"
  );
  assert.equal(
    resolveAbsoluteUrl("https://cdn.example.com/a.jpg", "https://kaluganthotagems.lk"),
    "https://cdn.example.com/a.jpg"
  );
});

test("buildBreadcrumbJsonLd returns ordered ListItems", () => {
  const ld = buildBreadcrumbJsonLd([
    { name: "Home", url: "https://kaluganthotagems.lk/" },
    { name: "Wholesale", url: "https://kaluganthotagems.lk/wholesale" },
  ]);
  assert.equal(ld["@type"], "BreadcrumbList");
  assert.equal(ld.itemListElement.length, 2);
  assert.equal(ld.itemListElement[1].position, 2);
});

test("buildArticleJsonLd produces valid BlogPosting with ISO date", () => {
  const ld = buildArticleJsonLd(
    sampleArticle,
    "https://kaluganthotagems.lk/post/identifying-natural-ceylon-sapphires",
    "https://kaluganthotagems.lk/assets/sapphire.jpg"
  );
  assert.equal(ld["@type"], "BlogPosting");
  assert.equal(ld.datePublished, "2026-05-14");
  assert.ok(ld.keywords.includes("Sri Lankan gems"));
  assert.ok(Array.isArray(ld.author));
  assert.equal(ld.author[0].name, "K.D. Dilip Priyantha Ferdinando");
  assert.equal(ld.author[1].name, "Viraj Thotagamuwa");
});

test("buildWholesaleCatalogJsonLd includes USD min/max ranges", () => {
  const ld = buildWholesaleCatalogJsonLd("https://kaluganthotagems.lk/wholesale");
  assert.equal(ld["@type"], "OfferCatalog");
  assert.equal(ld.itemListElement.length, 4);
  assert.equal(ld.itemListElement[0].priceSpecification.minPrice, 50);
  assert.equal(ld.itemListElement[0].priceSpecification.maxPrice, 300);
});
