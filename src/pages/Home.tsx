import { motion } from "motion/react";
import { useSearchParams } from "react-router-dom";
import { articles } from "../data/articles";
import { filterArticlesByCategory, getAllCategories } from "../lib/blogUtils";
import { ArticleCard } from "../components/ArticleCard";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import { buildBreadcrumbJsonLd, SITE_ORIGIN } from "../lib/seo";

export function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "All";
  const categories = ["All", ...getAllCategories(articles)];
  const filteredArticles = filterArticlesByCategory(articles, activeCategory);
  const featuredArticle = activeCategory === "All" ? filteredArticles[0] : undefined;
  const gridArticles = activeCategory === "All" ? filteredArticles.slice(1) : filteredArticles;

  const handleCategoryChange = (category: string) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title="Kaluganthota Gems | Sri Lankan Gems & Wholesale Sapphires"
        description="Buy natural Ceylon sapphires, Padparadscha & rough parcels direct from Sri Lanka. Wholesale pricing, NGJA export & insured EU and global delivery."
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", url: `${SITE_ORIGIN}/` }])}
      />
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-14 max-w-3xl"
          >
            <h1 className="font-serif text-5xl font-medium leading-tight tracking-tight text-ink sm:text-6xl md:text-7xl">
              Stories of <span className="italic text-accent">natural</span> Ceylon gemstones.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-light sm:text-xl max-w-2xl">
              Field notes, wholesale buying guides, and direct Sri Lankan gemstone dispatches for collectors and jewelers across Europe and worldwide—backed by 10 years of field experience and 4 years of sourcing experience.
            </p>
          </motion.div>

          {featuredArticle && <ArticleCard article={featuredArticle} featured index={0} />}
        </section>

        {/* Latest Articles + Interactive Category Filter */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-10 flex flex-col gap-4 border-b border-ink/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-sm font-semibold text-ink">
                {activeCategory === "All" ? "Latest Entries" : `${activeCategory} Essays`}
              </h2>
              <span aria-hidden="true" className="text-ink/25">·</span>
              <span className="text-xs text-ink-light tabular-nums">
                {filteredArticles.length} {filteredArticles.length === 1 ? "post" : "posts"}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter essays by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-ink/[0.04] rounded-md"
            >
              {categories.map((category) => {
                const isActive = category.toLowerCase() === activeCategory.toLowerCase();
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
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
          </div>

          {gridArticles.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-ink-light text-base mb-4">
                No essays filed under &ldquo;{activeCategory}&rdquo; yet.
              </p>
              <button
                type="button"
                onClick={() => handleCategoryChange("All")}
                className="text-sm font-medium text-accent hover:text-ink transition-colors cursor-pointer"
              >
                Show all essays
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-2">
              {gridArticles.map((article, idx) => (
                <ArticleCard key={article.id} article={article} index={idx + 1} />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
