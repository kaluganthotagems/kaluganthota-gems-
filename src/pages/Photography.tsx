import { motion } from "motion/react";
import { useState } from "react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Lightbox } from "../components/Lightbox";
import { FadeImage } from "../components/FadeImage";
import { DiagramPlate } from "../components/DiagramPlate";
import { galleryItems } from "../data/articles";
import { filterGalleryByCategory } from "../lib/blogUtils";
import { SeoHead } from "../components/SeoHead";
import { buildBreadcrumbJsonLd, buildPageTitle, SITE_ORIGIN } from "../lib/seo";

const galleryCategories = ["All", "Sapphires", "Mining", "Rough", "Jewelry", "Craft", "Diagrams"];

export function Photography() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems = filterGalleryByCategory(galleryItems, activeCategory);
  const selectedItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title={buildPageTitle("Sri Lankan Gemstone Gallery")}
        description="Daylight gallery of natural Ceylon sapphires, alluvial gem mining in Sri Lanka, rough parcels, bespoke jewelry, and facet proportion plates from Kalutara South."
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: "Kaluganthota Gems Sri Lankan Gemstone Gallery",
            url: `${SITE_ORIGIN}/photography`,
            description:
              "Authentic daylight photographs of Sri Lankan sapphires, rough crystals, artisanal gem mining, and bespoke gemstone jewelry.",
          },
          buildBreadcrumbJsonLd([
            { name: "Home", url: `${SITE_ORIGIN}/` },
            { name: "Gallery", url: `${SITE_ORIGIN}/photography` },
          ]),
        ]}
      />
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <h1 className="font-serif text-5xl font-medium tracking-tight text-ink md:text-6xl">
                Gemstone Gallery
              </h1>
              <p className="mt-4 text-lg text-ink-light max-w-2xl leading-relaxed">
                Daylight studies of Ceylon sapphires, rough alluvial parcels, lapidary craft, and facet proportion plates from Kalutara South.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-ink/[0.04] rounded-md self-start md:self-auto"
            >
              {galleryCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setSelectedIndex(null);
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-surface text-ink shadow-xs"
                        : "text-ink-light hover:text-ink"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {visibleItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                aria-label={`View ${item.caption}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "80px" }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.06 }}
                onClick={() => setSelectedIndex(idx)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm bg-ink/5 cursor-zoom-in text-left"
              >
                {item.kind === "diagram" && item.diagramKey ? (
                  <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                    <DiagramPlate diagramKey={item.diagramKey} />
                  </div>
                ) : (
                  <FadeImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-[1.04]"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <div className="absolute bottom-0 left-0 w-full p-5 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <p className="text-paper font-serif text-lg leading-snug">{item.caption}</p>
                  <p className="mt-1 text-xs font-mono text-paper/80">{item.meta}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </main>
      <Footer />

      <Lightbox
        isOpen={selectedItem !== null}
        onClose={() => setSelectedIndex(null)}
        src={selectedItem?.src}
        diagramKey={selectedItem?.diagramKey}
        alt={selectedItem?.alt ?? ""}
        caption={selectedItem?.caption}
        meta={selectedItem?.meta}
      />
    </div>
  );
}
