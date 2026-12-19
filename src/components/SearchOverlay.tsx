import { motion, AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { articles } from "../data/articles";
import { getAllCategories, searchArticles } from "../lib/blogUtils";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const categories = getAllCategories(articles);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setQuery("");
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const results = searchArticles(articles, query);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search essays"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-paper/95 backdrop-blur-md flex flex-col"
        >
          <div className="flex justify-end p-6">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-2 text-ink-light hover:text-ink transition-colors cursor-pointer"
            >
              <X className="h-8 w-8" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 pb-24">
            <div className="mx-auto max-w-3xl pt-8 sm:pt-12">
              <div className="relative">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 h-7 w-7 text-ink-light" />
                <label htmlFor="blog-search-input" className="sr-only">
                  Search gemstones, guides, or topics
                </label>
                <input
                  id="blog-search-input"
                  type="text"
                  placeholder="Search sapphires, Padparadscha, export..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-transparent border-b-2 border-ink/20 py-4 pl-11 pr-4 text-2xl sm:text-3xl font-serif text-ink placeholder:text-ink/35 focus:border-accent focus:outline-none transition-colors"
                />
              </div>

              {query.trim().length < 2 && (
                <div className="mt-8">
                  <p className="text-xs font-medium text-ink-light mb-3">Browse by topic</p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setQuery(topic)}
                        className="px-3 py-1.5 text-xs font-medium rounded-md border border-ink/15 bg-surface text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap cursor-pointer"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-12 flex flex-col gap-8">
                {query.trim().length >= 2 && results.length === 0 && (
                  <p className="text-ink-light text-lg">
                    No essays found matching &ldquo;{query}&rdquo;.
                  </p>
                )}
                {results.map((article, idx) => (
                  <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <Link
                      to={`/post/${article.slug}`}
                      onClick={onClose}
                      className="group block border-b border-ink/10 pb-6"
                    >
                      <div className="flex items-center gap-2 text-xs text-ink-light mb-2">
                        <span className="text-accent font-medium">{article.tags[0]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{article.readTime}</span>
                      </div>
                      <h3 className="font-serif text-2xl text-ink group-hover:text-accent transition-colors mb-2">
                        {article.title}
                      </h3>
                      <p className="text-ink-light line-clamp-2">{article.excerpt}</p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
