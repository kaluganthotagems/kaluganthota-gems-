import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Download, ExternalLink, FileText, Globe, ShieldCheck } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SeoHead } from "../components/SeoHead";
import {
  buildBreadcrumbJsonLd,
  buildPageTitle,
  buildWholesaleCatalogJsonLd,
  SITE_ORIGIN,
} from "../lib/seo";
import {
  COMPANY_CREDENTIALS,
  WHOLESALE_PRICE_LIST_PDF,
  SALES_AGREEMENT_PDF,
  unheatedSapphireRates,
  heatedSapphireRates,
  starSapphireRates,
  semiPreciousRates,
  allWholesaleRates,
  incotermsOptions,
  shippingWorkflowSteps,
  agreementClauses,
  annexAFields,
  wholesaleOfferHighlights,
  type WholesalePriceRow,
} from "../data/wholesale";
import { calculateWholesaleEstimate } from "../lib/blogUtils";
import { defaultAuthor } from "../data/articles";

type PriceTab = "all" | "unheated" | "heated" | "star" | "semi-precious";

const priceTabs: { key: PriceTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "unheated", label: "Unheated" },
  { key: "heated", label: "Heated" },
  { key: "star", label: "Star" },
  { key: "semi-precious", label: "Semi-Precious" },
];

function formatUsd(value: number): string {
  return `USD ${value.toLocaleString("en-US", {
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatLkr(value: number): string {
  return `LKR ${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function PriceTableSection({
  title,
  subtitle,
  rows,
  itemLabel = "Clarity / Grade",
}: {
  title: string;
  subtitle: string;
  rows: WholesalePriceRow[];
  itemLabel?: string;
}) {
  return (
    <div className="mb-14">
      <div className="mb-4 flex flex-col gap-1 border-b border-ink/15 pb-3 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-serif text-2xl font-medium text-ink">{title}</h3>
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-light">
          {subtitle}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-ink/15 text-[11px] font-mono uppercase tracking-wider text-ink-light">
              <th className="py-3 pr-4 font-medium">Category</th>
              <th className="py-3 pr-4 font-medium">{itemLabel}</th>
              <th className="py-3 pr-4 font-medium">Colour</th>
              <th className="py-3 pr-4 font-medium">Cutting Quality</th>
              <th className="py-3 pl-4 pr-4 text-right font-medium">USD / ct</th>
              <th className="py-3 pl-4 text-right font-medium">Indicative LKR / ct*</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-surface/60 transition-colors">
                <td className="py-3 pr-4 text-xs font-medium text-ink whitespace-nowrap">
                  {row.gradeGroup}
                </td>
                <td className="py-3 pr-4 text-ink-light">{row.item}</td>
                <td className="py-3 pr-4 text-ink-light">{row.colour}</td>
                <td className="py-3 pr-4 text-ink-light">{row.cutting}</td>
                <td className="py-3 pl-4 pr-4 text-right font-mono font-medium text-ink tabular-nums whitespace-nowrap">
                  {formatUsd(row.usdPerCt)}
                </td>
                <td className="py-3 pl-4 text-right font-mono text-xs text-ink-light tabular-nums whitespace-nowrap">
                  {row.indicativeLkrPerCt.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Wholesale() {
  const [activeTab, setActiveTab] = useState<PriceTab>("all");
  const [activePreview, setActivePreview] = useState<"price-list" | "agreement" | null>(null);
  const [selectedRateId, setSelectedRateId] = useState<string>("uh-good-eye");
  const [caratInput, setCaratInput] = useState<string>("50");

  const selectedRate = useMemo(
    () => allWholesaleRates.find((r) => r.id === selectedRateId) ?? allWholesaleRates[0],
    [selectedRateId]
  );

  const estimate = useMemo(() => {
    const parsed = parseFloat(caratInput);
    return calculateWholesaleEstimate({
      usdPerCt: selectedRate.usdPerCt,
      indicativeLkrPerCt: selectedRate.indicativeLkrPerCt,
      carats: parsed,
      minCarats: selectedRate.minCarats,
    });
  }, [selectedRate, caratInput]);

  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SeoHead
        title={buildPageTitle("Wholesale Pricing & EU Shipping")}
        description="Wholesale Sri Lankan gemstone price list (min. 50 CT sapphires, USD & EUR), NGJA export shipping to Europe and worldwide, and Buyer Agreement KGS-INT-001."
        jsonLd={[
          buildWholesaleCatalogJsonLd(`${SITE_ORIGIN}/wholesale`),
          buildBreadcrumbJsonLd([
            { name: "Home", url: `${SITE_ORIGIN}/` },
            { name: "Wholesale & Shipping", url: `${SITE_ORIGIN}/wholesale` },
          ]),
        ]}
      />
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8 lg:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-medium text-accent mb-3">
              International Trade Desk · Agreement {COMPANY_CREDENTIALS.agreementRef} · Licence{" "}
              {COMPANY_CREDENTIALS.licenceNo}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-ink leading-[1.08]">
              Wholesale Pricing, Shipping &amp;{" "}
              <span className="italic text-accent">Buyer Agreement.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ink-light leading-relaxed max-w-2xl">
              Direct Sri Lankan wholesale gemstone pricing, NGJA-compliant international shipping
              for European and worldwide buyers, and our signed International Gemstone Sales &amp;
              Purchase Agreement ({COMPANY_CREDENTIALS.agreementRef})—backed by 10 years of field
              experience and 4 years of sourcing experience.
            </p>

            {/* Primary Document Actions */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-ink/10 pt-6">
              <a
                href={WHOLESALE_PRICE_LIST_PDF}
                download
                className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-xs font-medium text-paper hover:bg-accent transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Price List (PDF)</span>
              </a>
              <a
                href={SALES_AGREEMENT_PDF}
                download
                className="inline-flex items-center gap-2 border border-ink/20 px-5 py-2.5 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Buyer Agreement (PDF)</span>
              </a>
            </div>
          </motion.div>

          {/* Subtle anchor index */}
          <nav
            aria-label="Page sections"
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-y border-ink/10 py-3.5 text-xs text-ink-light"
          >
            <a href="#shipping" className="hover:text-accent transition-colors">
              Shipping &amp; EU Buyers
            </a>
            <a href="#price-list" className="hover:text-accent transition-colors">
              Wholesale Price List
            </a>
            <a href="#estimator" className="hover:text-accent transition-colors">
              Lot Estimator
            </a>
            <a href="#agreement" className="hover:text-accent transition-colors">
              Sales &amp; Purchase Agreement
            </a>
            <a href="#documents" className="hover:text-accent transition-colors">
              View Original PDFs
            </a>
          </nav>
        </section>

        {/* Shipping & Worldwide / European Buyer Policy */}
        <section id="shipping" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-accent mb-3">
                <Globe className="h-3.5 w-3.5" />
                <span>Sri Lankan NGJA Export &amp; Global Delivery</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
                How We Ship Worldwide — Including Europe
              </h2>
              <p className="mt-4 text-sm sm:text-base text-ink-light leading-relaxed">
                Every parcel dispatched from Kalutara South complies with Sri Lanka&apos;s{" "}
                <strong className="font-medium text-ink">
                  {COMPANY_CREDENTIALS.governingAct}
                </strong>
                , gem dealer licensing requirements, Sri Lanka Customs export approvals, and
                anti-money-laundering regulations.
              </p>
              <p className="mt-4 text-sm text-ink-light leading-relaxed">
                For buyers across the European Union, Australia, the United Kingdom, North America,
                and Asia, invoices may be issued in <strong className="font-medium text-ink">USD</strong> or{" "}
                <strong className="font-medium text-ink">EUR</strong> (or another mutually agreed
                currency). Multiple stone purchases can be consolidated into one insured parcel, and
                tracking details are shared upon handover.
              </p>

              <div className="mt-8 border-t border-ink/10 pt-6 space-y-3 text-sm">
                <p className="text-xs font-semibold text-ink">What We Offer International Wholesalers</p>
                {wholesaleOfferHighlights.map((item) => (
                  <div key={item.label} className="pb-3 border-b border-ink/5 last:border-0">
                    <p className="font-medium text-ink text-xs">{item.label}</p>
                    <p className="mt-1 text-xs text-ink-light leading-relaxed">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-xs font-semibold text-ink mb-5 border-b border-ink/15 pb-3">
                End-to-End Export Workflow
              </h3>
              <div className="space-y-6">
                {shippingWorkflowSteps.map((item) => (
                  <div key={item.step} className="flex gap-5 border-b border-ink/10 pb-5 last:border-0">
                    <span className="font-mono text-xs text-accent tabular-nums pt-1 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="font-serif text-xl font-medium text-ink">{item.title}</h4>
                      <p className="mt-1.5 text-sm text-ink-light leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <h3 className="text-xs font-semibold text-ink mb-4 border-b border-ink/15 pb-3">
                  Agreed Incoterms® 2020 Delivery Rules
                </h3>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {incotermsOptions.map((term) => (
                    <div key={term.code} className="border-t border-ink/10 pt-3">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-sm font-semibold text-accent">
                          {term.code}
                        </span>
                        <span className="text-xs font-medium text-ink">{term.title}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-ink-light leading-relaxed">
                        {term.detail}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs text-ink-light leading-relaxed">
                  Destination import permits, customs clearance, duties, and VAT (including EU
                  member-state import VAT) remain the buyer&apos;s responsibility under the agreed
                  Incoterms® 2020 rule. Neither party may request undervaluation, false
                  declarations, or unofficial transport.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Wholesale Price List */}
        <section id="price-list" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-ink/10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-accent mb-2">
                Official Wholesale Rate Sheet · Reference USD 1 = LKR {COMPANY_CREDENTIALS.referenceRateLkr}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
                Natural Gemstone Wholesale Price List
              </h2>
              <p className="mt-3 text-sm text-ink-light leading-relaxed">
                Wholesale prices for natural unheated and heated sapphires apply to orders of{" "}
                <strong className="font-medium text-ink">minimum 50 CT</strong> from any variety of
                gemstones. Semi-precious rates apply to natural stones{" "}
                <strong className="font-medium text-ink">below 1.5 ct</strong>. USD is the binding
                reference currency; LKR conversions fluctuate with the prevailing exchange rate.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter wholesale price tables"
              className="flex flex-wrap sm:flex-nowrap gap-1 bg-ink/5 p-1 self-start shrink-0"
            >
              {priceTabs.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "bg-surface text-ink shadow-xs"
                        : "text-ink-light hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {(activeTab === "all" || activeTab === "unheated") && (
            <PriceTableSection
              title="Natural Unheated Sapphires"
              subtitle="Min. 50 CT wholesale"
              rows={unheatedSapphireRates}
            />
          )}

          {(activeTab === "all" || activeTab === "heated") && (
            <PriceTableSection
              title="Natural Heated Sapphires"
              subtitle="Min. 50 CT wholesale"
              rows={heatedSapphireRates}
            />
          )}

          {(activeTab === "all" || activeTab === "star") && (
            <PriceTableSection
              title="Natural Star Sapphires"
              subtitle="6-ray asterism"
              rows={starSapphireRates}
            />
          )}

          {(activeTab === "all" || activeTab === "semi-precious") && (
            <PriceTableSection
              title="Semi-Precious Natural Stones"
              subtitle="Stones below 1.5 ct"
              rows={semiPreciousRates}
              itemLabel="Stone Variety"
            />
          )}

          <div className="border-t border-b border-ink/15 py-5 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="font-serif text-lg font-medium text-ink">
                Special &amp; Rare Stones — Price by Negotiation
              </h3>
              <p className="mt-1 text-xs text-ink-light leading-relaxed max-w-2xl">
                Alexandrite, Taaffeite, and other rare collector gemstones are not covered by fixed
                sheet rates and are priced individually according to each stone.
              </p>
            </div>
            <a
              href={`mailto:${defaultAuthor.salesEmail}?subject=Rare%20Stone%20Wholesale%20Inquiry`}
              className="text-xs font-medium text-accent hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              Request Custom Quote →
            </a>
          </div>

          <p className="mt-4 text-[11px] text-ink-light leading-relaxed">
            *Indicative LKR/ct figures are transcribed from the published Kaluganthota Gems
            wholesale PDF (base rate USD 1 = LKR 331). All final totals are confirmed in writing on
            a signed Proforma Invoice prior to payment; Moonstone carries the PDF&apos;s published
            indicative entry of LKR 496.50 alongside USD 2/ct.
          </p>
        </section>

        {/* Quiet Wholesale Lot Estimator */}
        <section id="estimator" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 border-t border-ink/10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-accent mb-2">Indicative Reference Tool</p>
              <h2 className="font-serif text-3xl font-medium text-ink tracking-tight">
                Estimate a Wholesale Lot
              </h2>
              <p className="mt-3 text-sm text-ink-light leading-relaxed">
                Select any grade from the published rate sheet and enter total carat weight to
                preview the reference USD and indicative LKR value before requesting a formal
                pro-forma invoice.
              </p>
            </div>

            <div className="lg:col-span-7 border-t border-b border-ink/15 py-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="rate-select" className="block text-xs font-medium text-ink mb-2">
                    Stone Category &amp; Grade
                  </label>
                  <select
                    id="rate-select"
                    value={selectedRateId}
                    onChange={(e) => setSelectedRateId(e.target.value)}
                    className="w-full border border-ink/20 bg-surface px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  >
                    <optgroup label="Natural Unheated Sapphires (Min 50 CT)">
                      {unheatedSapphireRates.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.gradeGroup} · {r.item} · {r.colour} (${r.usdPerCt}/ct)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Natural Heated Sapphires (Min 50 CT)">
                      {heatedSapphireRates.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.gradeGroup} · {r.item} · {r.colour} (${r.usdPerCt}/ct)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Star Sapphires">
                      {starSapphireRates.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.item} · {r.cutting} (${r.usdPerCt}/ct)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Semi-Precious (Below 1.5 ct/stone)">
                      {semiPreciousRates.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.item} (${r.usdPerCt}/ct)
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label htmlFor="carat-input" className="block text-xs font-medium text-ink mb-2">
                    Total Carats (ct)
                  </label>
                  <input
                    id="carat-input"
                    type="number"
                    min="0"
                    step="0.5"
                    value={caratInput}
                    onChange={(e) => setCaratInput(e.target.value)}
                    className="w-full border border-ink/20 bg-surface px-3 py-2.5 text-sm font-mono tabular-nums text-ink focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-ink-light">
                    Reference Total ({formatUsd(selectedRate.usdPerCt)}/ct × {estimate.validCarats} ct)
                  </p>
                  <p className="mt-1 font-serif text-3xl font-medium text-ink tabular-nums">
                    {formatUsd(estimate.totalUsd)}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-ink-light tabular-nums">
                    Indicative: {formatLkr(estimate.totalIndicativeLkr)}
                  </p>
                </div>

                <div className="sm:text-right">
                  {selectedRate.minCarats && !estimate.meetsMinimum ? (
                    <p className="text-xs font-medium text-ink">
                      Wholesale sapphire rates apply from {selectedRate.minCarats} CT minimum.
                    </p>
                  ) : selectedRate.maxStoneCarats ? (
                    <p className="text-xs text-ink-light">
                      Rate applies to individual stones below {selectedRate.maxStoneCarats} ct.
                    </p>
                  ) : (
                    <p className="text-xs text-accent">
                      Qualifies for published wholesale rate sheet.
                    </p>
                  )}
                  <a
                    href={`mailto:${defaultAuthor.salesEmail}?subject=${encodeURIComponent(
                      `Wholesale Quote Request: ${selectedRate.item} (${estimate.validCarats} ct)`
                    )}`}
                    className="mt-2 inline-block text-xs font-medium text-accent hover:text-ink transition-colors"
                  >
                    Email Sales Desk for Pro-Forma →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* International Gemstone Sales & Purchase Agreement */}
        <section id="agreement" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-ink/10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-accent mb-3">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Reference {COMPANY_CREDENTIALS.agreementRef}</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
                International Gemstone Sales &amp; Purchase Agreement
              </h2>
              <p className="mt-4 text-sm text-ink-light leading-relaxed">
                Every wholesale transaction is governed by our mutual international agreement—giving
                both Sri Lankan seller and European or worldwide buyer equal legal standing, written
                treatment disclosures, and neutral dispute resolution.
              </p>

              <dl className="mt-8 border-t border-ink/10 pt-5 space-y-3 text-xs">
                <div>
                  <dt className="text-ink-light">Seller Legal Name</dt>
                  <dd className="font-medium text-ink mt-0.5">{COMPANY_CREDENTIALS.businessName}</dd>
                </div>
                <div>
                  <dt className="text-ink-light">Managing Directors</dt>
                  <dd className="font-medium text-ink mt-0.5 space-y-0.5">
                    {COMPANY_CREDENTIALS.managingDirectors.map((name) => (
                      <p key={name}>{name}</p>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-light">Gem Dealer Licence No.</dt>
                  <dd className="font-mono font-medium text-ink mt-0.5 tabular-nums">
                    {COMPANY_CREDENTIALS.licenceNo}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-light">Tax Identification No.</dt>
                  <dd className="font-mono font-medium text-ink mt-0.5 tabular-nums">
                    {COMPANY_CREDENTIALS.taxNo}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-light">Registered Address</dt>
                  <dd className="text-ink mt-0.5 leading-relaxed">
                    {COMPANY_CREDENTIALS.address} ({COMPANY_CREDENTIALS.postalCode})
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-light">Arbitration &amp; Seat</dt>
                  <dd className="text-ink mt-0.5">
                    Singapore International Arbitration Centre (SIAC) · English · 1 Arbitrator
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-8">
              <div className="mb-10">
                <h3 className="text-xs font-semibold text-ink mb-4 border-b border-ink/15 pb-3">
                  Summary of Clauses (01–20)
                </h3>
                <div className="divide-y divide-ink/10">
                  {agreementClauses.map((clause) => (
                    <div key={clause.num} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                      <span className="font-mono text-xs text-accent tabular-nums sm:col-span-2">
                        § {clause.num}
                      </span>
                      <div className="sm:col-span-10">
                        <h4 className="font-sans text-sm font-semibold text-ink">
                          {clause.title}
                        </h4>
                        <p className="mt-1 text-sm text-ink-light leading-relaxed">
                          {clause.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-ink/15 pt-8">
                <h3 className="font-serif text-2xl font-medium text-ink mb-2">
                  Annex A — Individual Gemstone Transaction Record
                </h3>
                <p className="text-sm text-ink-light mb-5 leading-relaxed">
                  Each sale completes and signs Annex A (page 5 of the agreement PDF) recording all
                  agreed gemstone, payment, export, Incoterms® 2020, and insurance particulars:
                </p>
                <div className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 text-xs text-ink-light">
                  {annexAFields.map((field, index) => (
                    <div key={field} className="flex items-baseline gap-2.5 border-b border-ink/5 py-1.5">
                      <span className="font-mono text-[11px] text-ink/40 tabular-nums shrink-0 w-5">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{field}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Official Attached PDFs — Preview & Download */}
        <section id="documents" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-ink/10">
          <div className="mb-8">
            <p className="text-xs font-medium text-accent mb-2">Official Attached Documents</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-ink tracking-tight">
              Read or Download the Original PDFs
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="border-t border-b border-ink/15 py-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink">
                      Kaluganthota Gems Wholesale Price List
                    </h3>
                    <p className="mt-1 text-xs text-ink-light leading-relaxed">
                      2 pages · Natural unheated &amp; heated sapphires (min. 50 CT), star
                      sapphires, semi-precious stones below 1.5 ct, rare stone negotiation note, and
                      USD/LKR reference table.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-medium">
                <button
                  type="button"
                  onClick={() =>
                    setActivePreview(activePreview === "price-list" ? null : "price-list")
                  }
                  className="text-ink underline underline-offset-4 hover:text-accent transition-colors cursor-pointer"
                >
                  {activePreview === "price-list" ? "Hide Preview" : "Preview Inline"}
                </button>
                <a
                  href={WHOLESALE_PRICE_LIST_PDF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-ink-light hover:text-accent transition-colors"
                >
                  <span>Open PDF</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={WHOLESALE_PRICE_LIST_PDF}
                  download
                  className="inline-flex items-center gap-1 text-accent hover:text-ink transition-colors"
                >
                  <Download className="h-3 w-3" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            <div className="border-t border-b border-ink/15 py-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-serif text-xl font-medium text-ink">
                      International Gemstone Sales &amp; Purchase Agreement
                    </h3>
                    <p className="mt-1 text-xs text-ink-light leading-relaxed">
                      5 pages · Reference {COMPANY_CREDENTIALS.agreementRef} · Full 20 clauses,
                      NGJA compliance, Incoterms® 2020, SIAC arbitration, witness signatures, and
                      Annex A transaction record.
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-medium">
                <button
                  type="button"
                  onClick={() =>
                    setActivePreview(activePreview === "agreement" ? null : "agreement")
                  }
                  className="text-ink underline underline-offset-4 hover:text-accent transition-colors cursor-pointer"
                >
                  {activePreview === "agreement" ? "Hide Preview" : "Preview Inline"}
                </button>
                <a
                  href={SALES_AGREEMENT_PDF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-ink-light hover:text-accent transition-colors"
                >
                  <span>Open PDF</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={SALES_AGREEMENT_PDF}
                  download
                  className="inline-flex items-center gap-1 text-accent hover:text-ink transition-colors"
                >
                  <Download className="h-3 w-3" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </div>

          {activePreview && (
            <div className="mt-8 border border-ink/15 bg-surface">
              <div className="flex items-center justify-between border-b border-ink/10 px-4 py-2.5 text-xs">
                <span className="font-medium text-ink">
                  {activePreview === "price-list"
                    ? "Wholesale Price List (PDF)"
                    : `International Gemstone Sales & Purchase Agreement — ${COMPANY_CREDENTIALS.agreementRef} (PDF)`}
                </span>
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="text-ink-light hover:text-ink transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
              <iframe
                title={
                  activePreview === "price-list"
                    ? "Kaluganthota Gems Wholesale Price List PDF"
                    : "International Gemstone Sales and Purchase Agreement PDF"
                }
                src={
                  activePreview === "price-list" ? WHOLESALE_PRICE_LIST_PDF : SALES_AGREEMENT_PDF
                }
                className="w-full h-[760px]"
              />
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
