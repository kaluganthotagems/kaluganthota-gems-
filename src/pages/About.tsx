import { motion } from "motion/react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { defaultAuthor, fullGemCatalog, managingDirectors } from "../data/articles";
import { FadeImage } from "../components/FadeImage";
import { DocumentEmbed } from "../components/DocumentEmbed";
import { SeoHead } from "../components/SeoHead";
import { buildBreadcrumbJsonLd, buildPageTitle, SITE_ORIGIN } from "../lib/seo";
import {
  COMPANY_CREDENTIALS,
  SALES_AGREEMENT_PDF,
  WHOLESALE_PRICE_LIST_PDF,
} from "../data/wholesale";

const services = [
  "Custom gemstone sourcing matched to variety, color, carat weight, mm size & clarity",
  "Professional cutting & polishing coordination through skilled Sri Lankan artisans",
  "Bespoke jewelry creation for private collectors, designers & retail jewelers",
  "Wholesale & retail supply of loose faceted stones, calibrated lots & rough parcels",
  "Independent gemological lab reports on request with explicit treatment disclosure",
  "NGJA-compliant export documentation, pro-forma invoicing & insured global delivery",
];

const buyerSteps = [
  { step: "01", title: "Share Your Brief", desc: "Tell us your desired stone, color tone, carat range, mm dimensions, clarity, and heated or unheated preference." },
  { step: "02", title: "Daylight Video & Loupe Review", desc: "We send natural-light movement videos, loupe inspection notes, and accurate measurements prior to invoicing." },
  { step: "03", title: "Lab Certification & Disclosure", desc: "Treatment status is stated transparently, and independent lab reports are arranged from your preferred laboratory on request." },
  { step: "04", title: "Pro-Forma Quote & Consolidation", desc: "Receive a structured pro-forma invoice with wholesale pricing, bank-transfer coordination, and parcel consolidation." },
  { step: "05", title: "NGJA Export & Global Shipping", desc: "We manage National Gem and Jewellery Authority export compliance and insured shipping across the EU, Australia, and worldwide." },
];

export function About() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title={buildPageTitle("About & Export Credentials")}
        description="Meet Kaluganthota Gems in Kalutara South, Sri Lanka. Licensed exporter (20268DL40935) with 10 years field and 4 years sourcing experience serving Europe and worldwide."
        image={defaultAuthor.avatar}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About Kaluganthota Gems",
            url: `${SITE_ORIGIN}/about`,
            description: defaultAuthor.bio,
          },
          buildBreadcrumbJsonLd([
            { name: "Home", url: `${SITE_ORIGIN}/` },
            { name: "About", url: `${SITE_ORIGIN}/about` },
          ]),
        ]}
      />
      <Header />
      <main className="flex-1">
        <article className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start"
          >
            <div className="w-full md:w-1/2 md:sticky md:top-24 space-y-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                {managingDirectors.map((director) => (
                  <div key={director.name}>
                    <div className="aspect-[4/5] overflow-hidden rounded-sm bg-ink/5">
                      {director.avatar ? (
                        <FadeImage
                          src={director.avatar}
                          alt={`${director.name}, ${director.role} at ${defaultAuthor.company}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2A6B] via-[#13388F] to-[#0A1D4D] text-paper px-4 text-center"
                          role="img"
                          aria-label={`${director.name}, ${director.role} at ${defaultAuthor.company}`}
                        >
                          <span className="font-serif text-5xl font-medium tracking-wide">
                            {director.initials}
                          </span>
                          <span className="mt-3 text-[11px] font-mono uppercase tracking-widest text-paper/75">
                            {director.role}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="mt-3 text-sm font-medium text-ink leading-snug">
                      {director.name}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-light">
                      {director.role}, {defaultAuthor.company}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-ink/10 pt-4 text-xs text-ink-light space-y-1">
                <p>10 years field experience · 4 years sourcing experience</p>
                <p className="font-mono text-[11px] tabular-nums">
                  Licence No. {COMPANY_CREDENTIALS.licenceNo} · Tax ID {COMPANY_CREDENTIALS.taxNo}
                </p>
              </div>
            </div>

            <div className="w-full md:w-1/2 flex flex-col justify-center">
              <p className="text-xs font-medium text-accent mb-3">
                Kalutara South, Sri Lanka · Registered Gemstone Exporter
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-ink mb-8 tracking-tight">
                {defaultAuthor.company}
              </h1>
              <div className="prose prose-slate prose-lg prose-p:leading-relaxed prose-p:text-ink-light">
                <p className="text-xl sm:text-2xl font-serif italic text-ink mb-8 leading-snug">
                  {defaultAuthor.bio}
                </p>
                <p>
                  Based in Bombuwala, Kalutara South, Kaluganthota Gems is a registered Sri Lankan gemstone and jewelry business serving international collectors, dealers, jewelry manufacturers, wholesalers, and retail buyers across Europe, Australia, and worldwide markets.
                </p>
                <p>
                  We connect buyers directly to Sri Lanka&apos;s natural origin stones without unnecessary intermediaries—offering complete transparency on carat weights, millimeter dimensions, treatment status (untreated, heated, otherwise treated, or pending verification), and live daylight videos before invoicing.
                </p>
              </div>

              <div className="mt-12 pt-10 border-t border-ink/10">
                <h2 className="text-xs font-semibold text-ink mb-4">Services &amp; Capabilities</h2>
                <ul className="space-y-2.5 text-sm text-ink-light">
                  {services.map((item, index) => (
                    <li key={item} className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-ink/40 tabular-nums shrink-0">
                        0{index + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12 pt-10 border-t border-ink/10">
                <h2 className="text-xs font-semibold text-ink mb-4">Natural Gemstone Catalog</h2>
                <p className="text-sm text-ink-light leading-relaxed">
                  {fullGemCatalog.join(" · ")}
                </p>
              </div>

              <div className="mt-12 pt-10 border-t border-ink/10">
                <h2 className="text-xs font-semibold text-ink mb-5">How Ordering Works</h2>
                <div className="space-y-4">
                  {buyerSteps.map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <span className="font-mono text-xs text-accent tabular-nums pt-0.5 shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-sans text-sm font-semibold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-ink-light leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <DocumentEmbed
                title="Wholesale Price List & Buyer Agreement"
                caption="Published reference pricing (min. 50 CT sapphires; semi-precious below 1.5 ct) and International Gemstone Sales & Purchase Agreement KGS-INT-001."
                items={[
                  {
                    title: "View Full Wholesale Pricing, Shipping & EU Buyer Guide",
                    meta: "Interactive rate tables, Incoterms® 2020, lot estimator, and clause summary",
                    href: "/wholesale",
                    internal: true,
                  },
                  {
                    title: "Wholesale Gemstone Price List (PDF)",
                    meta: "2 pages · Natural unheated, heated, star sapphires & semi-precious stones",
                    href: WHOLESALE_PRICE_LIST_PDF,
                    download: true,
                  },
                  {
                    title: `International Sales & Purchase Agreement ${COMPANY_CREDENTIALS.agreementRef} (PDF)`,
                    meta: "5 pages · 20 clauses, NGJA Act No. 50 of 1993, SIAC arbitration & Annex A",
                    href: SALES_AGREEMENT_PDF,
                    download: true,
                  },
                ]}
              />

              <div className="mt-12 pt-10 border-t border-ink/10">
                <h2 className="text-xs font-semibold text-ink mb-5">Direct Contact &amp; Inquiries</h2>
                <dl className="space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-xs text-ink-light sm:w-36 shrink-0">Managing Directors</dt>
                    <dd className="space-y-1">
                      <p className="font-medium text-ink">
                        {COMPANY_CREDENTIALS.managingDirectorFull}{" "}
                        <a href={`mailto:${defaultAuthor.email}`} className="text-xs font-normal text-accent hover:text-ink transition-colors ml-1">
                          ({defaultAuthor.email})
                        </a>
                      </p>
                      <p className="font-medium text-ink">
                        {COMPANY_CREDENTIALS.secondManagingDirector}
                      </p>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-xs text-ink-light sm:w-36 shrink-0">Sales &amp; Quotes</dt>
                    <dd>
                      <a href={`mailto:${defaultAuthor.salesEmail}`} className="font-medium text-ink hover:text-accent transition-colors">
                        {defaultAuthor.salesEmail}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-xs text-ink-light sm:w-36 shrink-0">General Desk</dt>
                    <dd>
                      <a href={`mailto:${defaultAuthor.generalEmail}`} className="font-medium text-ink hover:text-accent transition-colors">
                        {defaultAuthor.generalEmail}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-xs text-ink-light sm:w-36 shrink-0">Phone / WhatsApp</dt>
                    <dd className="flex flex-wrap gap-x-4 gap-y-1">
                      <a href={defaultAuthor.phoneHref} className="font-medium text-ink hover:text-accent transition-colors tabular-nums">
                        {defaultAuthor.phone}
                      </a>
                      <a href={defaultAuthor.whatsappHref} target="_blank" rel="noreferrer" className="text-accent hover:text-ink transition-colors text-xs">
                        Message on WhatsApp
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-xs text-ink-light sm:w-36 shrink-0">Licence / Tax No.</dt>
                    <dd className="font-mono text-xs text-ink tabular-nums">
                      {COMPANY_CREDENTIALS.licenceNo} / {COMPANY_CREDENTIALS.taxNo}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-xs text-ink-light sm:w-36 shrink-0">Address</dt>
                    <dd className="text-ink-light leading-relaxed">
                      {defaultAuthor.address} (Postal Code {COMPANY_CREDENTIALS.postalCode})
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-xs text-ink-light sm:w-36 shrink-0">Official Website</dt>
                    <dd>
                      <a href={defaultAuthor.website} target="_blank" rel="noreferrer" className="font-medium text-accent hover:text-ink transition-colors">
                        kaluganthotagems.lk
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
