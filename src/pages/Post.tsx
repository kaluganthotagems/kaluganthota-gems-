import { useParams, Navigate, Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { articles } from "../data/articles";
import { getArticleBySlug } from "../lib/blogUtils";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { AuthorInfo } from "../components/AuthorInfo";
import { QuoteEmbed } from "../components/QuoteEmbed";
import { ImageEmbed } from "../components/ImageEmbed";
import { Gallery } from "../components/Gallery";
import { SpecEmbed } from "../components/SpecEmbed";
import { DocumentEmbed } from "../components/DocumentEmbed";
import { FadeImage } from "../components/FadeImage";
import { SeoHead } from "../components/SeoHead";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageTitle,
  resolveAbsoluteUrl,
  SITE_ORIGIN,
} from "../lib/seo";

export function Post() {
  const { slug } = useParams<{ slug: string }>();
  const article = getArticleBySlug(articles, slug);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 260]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  if (!article) {
    return <Navigate to="/" replace />;
  }

  const parsedDate = new Date(article.date);
  const isoDate = Number.isNaN(parsedDate.getTime())
    ? undefined
    : parsedDate.toISOString().split("T")[0];
  const canonicalUrl = `${SITE_ORIGIN}/post/${article.slug}`;
  const originForImages =
    typeof window !== "undefined" ? window.location.origin : SITE_ORIGIN;

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title={buildPageTitle(article.title)}
        description={article.excerpt}
        ogType="article"
        image={article.coverImage}
        publishedTime={isoDate}
        jsonLd={[
          buildArticleJsonLd(
            article,
            canonicalUrl,
            resolveAbsoluteUrl(article.coverImage, originForImages),
            SITE_ORIGIN
          ),
          buildBreadcrumbJsonLd([
            { name: "Home", url: `${SITE_ORIGIN}/` },
            { name: article.title, url: canonicalUrl },
          ]),
        ]}
      />
      <Header />

      <main className="flex-1">
        {/* Immersive Hero */}
        <div className="relative h-[65vh] min-h-[460px] w-full overflow-hidden bg-ink">
          <motion.div style={{ y, opacity }} className="absolute inset-0">
            <FadeImage
              src={article.coverImage}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-55"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />

          <div className="absolute bottom-0 left-0 w-full p-6 sm:p-12 md:p-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-4xl"
            >
              <Link
                to="/"
                className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-paper/80 hover:text-paper transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All entries</span>
              </Link>

              <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-paper/80">
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.tags.join(", ")}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{article.readTime}</span>
              </div>

              <h1 className="font-serif text-4xl font-medium leading-tight tracking-tight text-paper sm:text-5xl md:text-6xl">
                {article.title}
              </h1>
            </motion.div>
          </div>
        </div>

        {/* Article Body */}
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="prose prose-lg prose-slate max-w-none prose-headings:font-serif prose-headings:font-medium prose-headings:tracking-tight prose-p:leading-relaxed prose-p:text-ink-light prose-a:text-accent prose-a:no-underline hover:prose-a:underline"
          >
            <p className="lead text-xl sm:text-2xl font-serif italic text-ink mb-12 leading-relaxed">
              {article.excerpt}
            </p>

            {article.blocks.map((block, idx) => {
              switch (block.type) {
                case "paragraph":
                  return <p key={idx}>{block.text}</p>;
                case "heading":
                  return (
                    <h2 key={idx} className="text-3xl mt-14 mb-6 text-ink">
                      {block.text}
                    </h2>
                  );
                case "quote":
                  return (
                    <QuoteEmbed
                      key={idx}
                      quote={block.quote}
                      author={block.author}
                      source={block.source}
                    />
                  );
                case "spec":
                  return (
                    <SpecEmbed
                      key={idx}
                      title={block.title}
                      rows={block.rows}
                      caption={block.caption}
                    />
                  );
                case "image":
                  return (
                    <ImageEmbed
                      key={idx}
                      src={block.src}
                      alt={block.alt}
                      caption={block.caption}
                      size={block.size}
                    />
                  );
                case "gallery":
                  return <Gallery key={idx} images={block.images} />;
                case "documents":
                  return (
                    <DocumentEmbed
                      key={idx}
                      title={block.title}
                      caption={block.caption}
                      items={block.items}
                    />
                  );
              }
            })}
          </motion.div>

          <AuthorInfo author={article.author} />
        </article>
      </main>

      <Footer />
    </div>
  );
}
