export const WHOLESALE_PRICE_LIST_PDF = "/assets/aistudio/gemstone-price-list__1__ff930325.pdf";
export const SALES_AGREEMENT_PDF =
  "/assets/aistudio/international-gemstone-sales-purchase-agreement__1__-_Copy_6ba9f86b.pdf";

export const COMPANY_CREDENTIALS = {
  businessName: "Kaluganthota Gems",
  managingDirectorFull: "K.D. Dilip Priyantha Ferdinando",
  secondManagingDirector: "Viraj Thotagamuwa",
  managingDirectors: ["K.D. Dilip Priyantha Ferdinando", "Viraj Thotagamuwa"],
  licenceNo: "20268DL40935",
  taxNo: "104376622",
  agreementRef: "KGS-INT-001",
  postalCode: "TKT12024",
  address: "No. 109/1A, Nugahenawaththa, Bombuwala, Kalutara South, Sri Lanka",
  country: "Democratic Socialist Republic of Sri Lanka",
  referenceRateLkr: 331,
  minimumSapphireCarats: 50,
  semiPreciousMaxStoneCarats: 1.5,
  governingAct: "National Gem and Jewellery Authority Act No. 50 of 1993",
};

export interface WholesalePriceRow {
  id: string;
  section: "unheated" | "heated" | "star" | "semi-precious";
  gradeGroup: string;
  item: string;
  colour: string;
  cutting: string;
  usdPerCt: number;
  indicativeLkrPerCt: number;
  minCarats?: number;
  maxStoneCarats?: number;
}

export const unheatedSapphireRates: WholesalePriceRow[] = [
  {
    id: "uh-comm-light",
    section: "unheated",
    gradeGroup: "Commercial",
    item: "Inclusion Included (cracked or natural)",
    colour: "Light",
    cutting: "Average transparency or cutting",
    usdPerCt: 50,
    indicativeLkrPerCt: 16550,
    minCarats: 50,
  },
  {
    id: "uh-comm-medium",
    section: "unheated",
    gradeGroup: "Commercial",
    item: "Inclusion Included (cracked or natural)",
    colour: "Medium",
    cutting: "Average transparency or cutting",
    usdPerCt: 70,
    indicativeLkrPerCt: 23170,
    minCarats: 50,
  },
  {
    id: "uh-comm-vivid",
    section: "unheated",
    gradeGroup: "Commercial",
    item: "Inclusion Included (cracked or natural)",
    colour: "Vivid",
    cutting: "Average transparency or cutting",
    usdPerCt: 100,
    indicativeLkrPerCt: 33100,
    minCarats: 50,
  },
  {
    id: "uh-comm-intense",
    section: "unheated",
    gradeGroup: "Commercial",
    item: "Inclusion Included (cracked or natural)",
    colour: "Intense",
    cutting: "Average transparency or cutting",
    usdPerCt: 125,
    indicativeLkrPerCt: 41375,
    minCarats: 50,
  },
  {
    id: "uh-good-eye",
    section: "unheated",
    gradeGroup: "Good Quality",
    item: "Eye Clean (clean or minor inclusions)",
    colour: "Attractive medium to strong colour",
    cutting: "Good lustre and cutting",
    usdPerCt: 160,
    indicativeLkrPerCt: 52960,
    minCarats: 50,
  },
  {
    id: "uh-good-loupe",
    section: "unheated",
    gradeGroup: "Good Quality",
    item: "Loupe Clean (without Pink, Red)",
    colour: "Attractive medium to strong colour",
    cutting: "Good lustre and cutting",
    usdPerCt: 220,
    indicativeLkrPerCt: 72820,
    minCarats: 50,
  },
  {
    id: "uh-fine-eye",
    section: "unheated",
    gradeGroup: "Fine Quality",
    item: "Eye Clean (eye-clean or better)",
    colour: "Attractive vivid or intense colour",
    cutting: "Excellent lustre and cutting",
    usdPerCt: 250,
    indicativeLkrPerCt: 82750,
    minCarats: 50,
  },
  {
    id: "uh-fine-loupe",
    section: "unheated",
    gradeGroup: "Fine Quality",
    item: "Loupe Clean (without Pink, Red)",
    colour: "Attractive vivid or intense colour",
    cutting: "Excellent lustre and cutting",
    usdPerCt: 300,
    indicativeLkrPerCt: 99300,
    minCarats: 50,
  },
];

export const heatedSapphireRates: WholesalePriceRow[] = [
  {
    id: "ht-comm-light",
    section: "heated",
    gradeGroup: "Commercial",
    item: "Inclusion Included (cracked or natural)",
    colour: "Light",
    cutting: "Average transparency or cutting",
    usdPerCt: 30,
    indicativeLkrPerCt: 9930,
    minCarats: 50,
  },
  {
    id: "ht-comm-medium",
    section: "heated",
    gradeGroup: "Commercial",
    item: "Inclusion Included (cracked or natural)",
    colour: "Medium",
    cutting: "Average transparency or cutting",
    usdPerCt: 50,
    indicativeLkrPerCt: 16550,
    minCarats: 50,
  },
  {
    id: "ht-comm-vivid",
    section: "heated",
    gradeGroup: "Commercial",
    item: "Inclusion Included (cracked or natural)",
    colour: "Vivid",
    cutting: "Average transparency or cutting",
    usdPerCt: 75,
    indicativeLkrPerCt: 24825,
    minCarats: 50,
  },
  {
    id: "ht-comm-intense",
    section: "heated",
    gradeGroup: "Commercial",
    item: "Inclusion Included (cracked or natural)",
    colour: "Intense",
    cutting: "Average transparency or cutting",
    usdPerCt: 100,
    indicativeLkrPerCt: 33100,
    minCarats: 50,
  },
  {
    id: "ht-good-eye",
    section: "heated",
    gradeGroup: "Good Quality",
    item: "Eye Clean (clean or minor inclusions)",
    colour: "Attractive medium to strong colour",
    cutting: "Good lustre and cutting",
    usdPerCt: 120,
    indicativeLkrPerCt: 39720,
    minCarats: 50,
  },
  {
    id: "ht-good-loupe",
    section: "heated",
    gradeGroup: "Good Quality",
    item: "Loupe Clean (without Pink, Red)",
    colour: "Attractive medium to strong colour",
    cutting: "Good lustre and cutting",
    usdPerCt: 175,
    indicativeLkrPerCt: 57925,
    minCarats: 50,
  },
  {
    id: "ht-fine-eye",
    section: "heated",
    gradeGroup: "Fine Quality",
    item: "Eye Clean (eye-clean or better)",
    colour: "Attractive medium to strong colour",
    cutting: "Excellent lustre and cutting",
    usdPerCt: 200,
    indicativeLkrPerCt: 66200,
    minCarats: 50,
  },
  {
    id: "ht-fine-clean",
    section: "heated",
    gradeGroup: "Fine Quality",
    item: "Clean (without Pink, Red)",
    colour: "Attractive vivid or intense colour",
    cutting: "Excellent lustre and cutting",
    usdPerCt: 250,
    indicativeLkrPerCt: 82750,
    minCarats: 50,
  },
];

export const starSapphireRates: WholesalePriceRow[] = [
  {
    id: "st-included",
    section: "star",
    gradeGroup: "Star Sapphire",
    item: "Inclusion Included (cracked or natural)",
    colour: "Attractive medium to strong colour",
    cutting: "6 Ray Normal condition and cutting",
    usdPerCt: 25,
    indicativeLkrPerCt: 8275,
  },
  {
    id: "st-eye",
    section: "star",
    gradeGroup: "Star Sapphire",
    item: "Eye Clean (clean or minor inclusions)",
    colour: "Attractive medium to strong colour",
    cutting: "6 Ray Medium condition and cutting",
    usdPerCt: 50,
    indicativeLkrPerCt: 16550,
  },
  {
    id: "st-loupe",
    section: "star",
    gradeGroup: "Star Sapphire",
    item: "Loupe Clean",
    colour: "Attractive vivid or intense colour",
    cutting: "6 Ray Good condition and cutting",
    usdPerCt: 100,
    indicativeLkrPerCt: 33100,
  },
];

export const semiPreciousRates: WholesalePriceRow[] = [
  { id: "sp-zircon", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Zircon", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 25, indicativeLkrPerCt: 8275, maxStoneCarats: 1.5 },
  { id: "sp-citrine", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Citrine", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 2, indicativeLkrPerCt: 662, maxStoneCarats: 1.5 },
  { id: "sp-topaz", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Topaz", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 4, indicativeLkrPerCt: 1324, maxStoneCarats: 1.5 },
  { id: "sp-moonstone", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Moonstone", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 2, indicativeLkrPerCt: 496.5, maxStoneCarats: 1.5 },
  { id: "sp-rainbow-moonstone", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Rainbow Moonstone", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 7, indicativeLkrPerCt: 2317, maxStoneCarats: 1.5 },
  { id: "sp-amethyst", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Amethyst", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 5, indicativeLkrPerCt: 1655, maxStoneCarats: 1.5 },
  { id: "sp-garnet", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Garnet", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 4, indicativeLkrPerCt: 1324, maxStoneCarats: 1.5 },
  { id: "sp-sinhalite", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Sinhalite", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 30, indicativeLkrPerCt: 9930, maxStoneCarats: 1.5 },
  { id: "sp-chrysoberyl", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Chrysoberyl", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 60, indicativeLkrPerCt: 19860, maxStoneCarats: 1.5 },
  { id: "sp-peridot", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Peridot", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 20, indicativeLkrPerCt: 6620, maxStoneCarats: 1.5 },
  { id: "sp-spinel-other", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Spinel (other colours, excl. Pink & Red)", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 48, indicativeLkrPerCt: 15888, maxStoneCarats: 1.5 },
  { id: "sp-red-spinel", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Red Spinel", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 180, indicativeLkrPerCt: 59580, maxStoneCarats: 1.5 },
  { id: "sp-pink-spinel", section: "semi-precious", gradeGroup: "Semi-Precious", item: "Pink Spinel", colour: "Attractive medium to strong", cutting: "Excellent lustre and cutting", usdPerCt: 150, indicativeLkrPerCt: 49650, maxStoneCarats: 1.5 },
];

export const allWholesaleRates: WholesalePriceRow[] = [
  ...unheatedSapphireRates,
  ...heatedSapphireRates,
  ...starSapphireRates,
  ...semiPreciousRates,
];

export const incotermsOptions = [
  {
    code: "FCA",
    title: "Free Carrier",
    detail: "Export-cleared parcel handed over to the buyer's nominated carrier at the named place in Sri Lanka; buyer manages main carriage, insurance, and import clearance.",
  },
  {
    code: "CPT",
    title: "Carriage Paid To",
    detail: "Seller clears Sri Lankan export and arranges carriage to the agreed destination; risk transfers upon handover to the first carrier.",
  },
  {
    code: "CIP",
    title: "Carriage and Insurance Paid To",
    detail: "Seller handles Sri Lankan export, carriage, and transit insurance to the named destination place; buyer completes destination import clearance and duties.",
  },
  {
    code: "DAP",
    title: "Delivered at Place",
    detail: "Seller delivers export-cleared goods to the agreed named destination place ready for unloading; buyer handles destination import permits, customs duties, and VAT.",
  },
];

export const shippingWorkflowSteps = [
  {
    step: "01",
    title: "Written Schedule & Lab Review",
    detail: "Before dispatch, buyers receive daylight movement videos, 10x loupe notes, exact dimensions, treatment status, and agreed independent lab certificates recorded in Annex A.",
  },
  {
    step: "02",
    title: "Lawful Traceable Payment",
    detail: "Invoices are issued in USD, EUR, or another agreed currency and settled via lawful, traceable bank transfer under signed Proforma / Commercial Invoice terms before dispatch.",
  },
  {
    step: "03",
    title: "NGJA & Sri Lanka Customs Clearance",
    detail: "Every parcel obtains mandatory approvals under Sri Lanka's National Gem and Jewellery Authority Act No. 50 of 1993, licensed gem dealer export verification, and Sri Lanka Customs clearance.",
  },
  {
    step: "04",
    title: "Insured Packing & Consolidation",
    detail: "Multiple stone purchases can be consolidated into one sealed shipment. Shipping method, Incoterms® 2020 rule, insurance coverage, and insured value are agreed in writing prior to dispatch.",
  },
  {
    step: "05",
    title: "European & Worldwide Delivery",
    detail: "Tracking details are provided on dispatch. Buyers in the European Union, Australia, and worldwide complete destination import permits, customs clearance, duties, and VAT in full compliance.",
  },
];

export const agreementClauses = [
  {
    num: "01–02",
    title: "Seller & Buyer Identification",
    summary: "Identifies Kaluganthota Gems (Licence No. 20268DL40935, Tax ID 104376622, Kalutara, Sri Lanka) and records the buyer's legal name, company registration, passport/ID (where lawfully required), address, and authorised representative.",
  },
  {
    num: "03",
    title: "Purpose and Scope",
    summary: "Governs international sales of natural sapphires, ruby, spinel, zircon, garnet, topaz, chrysoberyl, and other precious or semi-precious cut stones and parcels. Every sale is backed by a signed Proforma Invoice, Commercial Invoice, or Annex A schedule.",
  },
  {
    num: "04",
    title: "Seller's Responsibilities",
    summary: "Supply agreed specifications, disclose known treatments or synthetic status, deliver agreed lab reports and export invoices, obtain NGJA and Sri Lanka Customs approvals, ship lawfully with tracking, and protect buyer confidentiality.",
  },
  {
    num: "05",
    title: "Buyer's Responsibilities",
    summary: "Provide accurate ID and delivery details, use lawful funds, pay on time, secure destination import permits, clear customs and VAT/duties, and never request illegal exports, undervaluation, false declarations, or forged paperwork.",
  },
  {
    num: "06",
    title: "Description, Treatment & Authenticity",
    summary: "Each schedule lists variety, natural/synthetic status, piece count, carat weight, colour, clarity, cut, treatment status, lab details, and pricing. Authenticity disputes may be referred to a mutually agreed independent gemological laboratory.",
  },
  {
    num: "07",
    title: "Price and Payment",
    summary: "Quoted in agreed currency (USD, EUR, or other) with advance payment, remaining balance, and deadline recorded in writing. Paid via lawful, traceable banking; dispatch takes place only after payment conditions are met.",
  },
  {
    num: "08",
    title: "Inspection & Buyer Confirmation",
    summary: "Before dispatch, buyers may request photos, daylight videos, measurements, and certificates. In-person inspection in Sri Lanka may be arranged by agreement at the buyer's time and cost.",
  },
  {
    num: "09",
    title: "Export and Import Compliance",
    summary: "Seller complies with the National Gem and Jewellery Authority Act No. 50 of 1993, gem dealer licensing, Sri Lanka Customs, tax, foreign-exchange, and AML laws. Buyer complies with destination import permits, duties, VAT, sanctions, and AML requirements.",
  },
  {
    num: "10",
    title: "Shipping, Insurance & Delivery",
    summary: "Shipping method, named place, insurance coverage, insured value, and Incoterms® 2020 rule (FCA, CPT, CIP, or DAP) are recorded in each transaction document. Risk transfers according to the agreed Incoterms® rule.",
  },
  {
    num: "11–12",
    title: "Fraud Protection & Equal Legal Standing",
    summary: "Both parties are protected equally against counterfeit goods, forged certificates, undervaluation, money laundering, or misuse of credentials. Neither party receives automatic preference based on nationality or location.",
  },
  {
    num: "13–14",
    title: "Governing Law & SIAC Arbitration",
    summary: "Substantive law of Sri Lanka subject to mandatory destination laws. Disputes move from 30-day written negotiation to independent mediation, and finally binding arbitration at the Singapore International Arbitration Centre (SIAC), seat Singapore, English language, one arbitrator.",
  },
  {
    num: "15–20",
    title: "Confidentiality, Refunds, Force Majeure & Amendments",
    summary: "Protects customer, supplier, mining-source, and pricing records. Covers written cancellations, fair refunds for undelivered goods, force majeure notifications, prohibition on unauthorised representation, written amendments (electronic/signed copies accepted), and voluntary acceptance.",
  },
];

export const annexAFields = [
  "Transaction reference",
  "Gemstone variety",
  "Natural / synthetic status",
  "Number of stones",
  "Total carat weight",
  "Individual carat weight (if applicable)",
  "Colour",
  "Clarity",
  "Cut and shape",
  "Treatment status",
  "Certificate / laboratory details",
  "Price per carat",
  "Total purchase price",
  "Currency",
  "Payment terms",
  "Export country",
  "Destination country",
  "Delivery address",
  "Shipping method",
  "Incoterms® 2020 rule and named place",
  "Insurance value",
  "Dispatch date & agreed delivery period",
];

export const wholesaleOfferHighlights = [
  {
    label: "European & Worldwide Buyers",
    value: "Direct wholesale & custom supply across the EU, Australia, Asia, UK & North America with EUR or USD invoicing.",
  },
  {
    label: "Sapphire Wholesale Minimum",
    value: "Minimum 50 CT from any variety of natural heated or unheated gemstones qualifies for the published wholesale rate sheet.",
  },
  {
    label: "Semi-Precious Sizing Note",
    value: "Published semi-precious rates (Zircon, Spinel, Garnet, Chrysoberyl, Sinhalite, Topaz, Peridot, Citrine, Moonstone, Amethyst) apply to stones below 1.5 ct.",
  },
  {
    label: "Rare Stones",
    value: "Alexandrite, Taaffeite, and collector-grade rare gems are quoted individually by direct negotiation.",
  },
  {
    label: "Legal Export Protection",
    value: "Every international parcel ships under Sri Lankan NGJA Act No. 50 of 1993 export approvals and signed Agreement KGS-INT-001 with Annex A.",
  },
];
