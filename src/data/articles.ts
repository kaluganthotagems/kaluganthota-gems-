import gemCeylonSapphire from "../assets/images/gem_ceylon_sapphire_1797699552646.jpg";
import gemPadparadscha from "../assets/images/gem_padparadscha_1797699552941.jpg";
import gemRoughParcels from "../assets/images/gem_rough_parcels_1797699552893.jpg";
import gemLapidaryCraft from "../assets/images/gem_lapidary_craft_1797699551390.jpg";
import gemExportParcel from "../assets/images/gem_export_parcel_1797699554575.jpg";
import type { Author, Article, GalleryItem, DiagramKey } from "../lib/blogUtils";
import {
  COMPANY_CREDENTIALS,
  SALES_AGREEMENT_PDF,
  WHOLESALE_PRICE_LIST_PDF,
} from "./wholesale";

export type { Author, Article, GalleryItem, DiagramKey };

export const brandLogo = "/assets/kaluganthota-logo-hd.jpg";
const mdPortrait = "/assets/aistudio/53103b99-e2ab-42ea-8abe-e33c83d49102_9bf3566b.jfif";
const virajPortrait = "/assets/aistudio/WhatsApp_Image_2026-12-19_at_23.36.07__1__0181ecfd.jpeg";

// Uploaded authentic field, rough crystal, and fine jewelry photographs
const miningBasketTeam = "/assets/aistudio/images__1__-_Copy_9d8ba217.jfif";
const roughBlueCrystal = "/assets/aistudio/images__3__23874ec6.jfif";
const ringPurpleOval = "/assets/aistudio/images__7__eb8d08af.jfif";
const roughAssortedGravel = "/assets/aistudio/images__4__a3956673.jfif";
const ringRubyCuff = "/assets/aistudio/images__9__a75adb92.jfif";
const miningPit = "/assets/aistudio/images__15__af01e89e.jfif";
const miningSoloPanning = "/assets/aistudio/images__14__a34ffa7f.jfif";

export const defaultAuthor: Author = {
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
  avatar: mdPortrait,
  bio: "Drawing on 10 years of field experience and 4 years of sourcing experience, Kaluganthota Gems connects natural Ceylon sapphires, spinels, and rough parcels directly with collectors, jewelers, and international buyers.",
};

export interface ManagingDirectorProfile {
  name: string;
  role: string;
  initials: string;
  email?: string;
  avatar?: string;
}

export const managingDirectors: ManagingDirectorProfile[] = [
  {
    name: COMPANY_CREDENTIALS.managingDirectorFull,
    role: "Managing Director",
    initials: "DF",
    email: "dilip@kaluganthotagems.lk",
    avatar: mdPortrait,
  },
  {
    name: COMPANY_CREDENTIALS.secondManagingDirector,
    role: "Managing Director",
    initials: "VT",
    email: "sales@kaluganthotagems.lk",
    avatar: virajPortrait,
  },
];

export const fullGemCatalog = [
  "Natural Ceylon Blue Sapphires",
  "Pink Sapphires",
  "Yellow Sapphires",
  "Orange Sapphires",
  "Rare Padparadscha Sapphires",
  "Star Sapphires",
  "Natural Spinel",
  "Color-Change Alexandrite",
  "Natural Zircon",
  "Rhodolite & Natural Garnet",
  "Chrysoberyl",
  "Natural Ruby",
  "Tourmaline",
  "Topaz",
  "Peridot",
  "Quartz & Citrine",
  "Sinhalite",
];

export const articles: Article[] = [
  {
    id: "8",
    slug: "worldwide-shipping-and-wholesale-pricing",
    title: "Worldwide Shipping, European Wholesale Pricing & Buyer Agreement",
    excerpt:
      "How Kaluganthota Gems exports legally under Sri Lanka's NGJA Act No. 50 of 1993, our wholesale rate structure (min. 50 CT sapphires), and International Agreement KGS-INT-001.",
    coverImage: gemExportParcel,
    date: "May 18, 2026",
    readTime: "9 min read",
    author: defaultAuthor,
    tags: ["Export", "Wholesale", "Buying Guide"],
    blocks: [
      {
        type: "paragraph",
        text: "International gem buyers—especially jewelers, wholesalers, and collectors across the European Union, Australia, the United Kingdom, North America, and Asia—need more than attractive photography. They need transparent wholesale pricing per carat, clear Sri Lankan export clearance, lawful banking terms, and a balanced purchase contract that protects both sides equally.",
      },
      {
        type: "paragraph",
        text: "Backed by 10 years of field experience and 4 years of sourcing experience, Kaluganthota Gems operates from Bombuwala, Kalutara South under Gem Dealer Licence No. 20268DL40935 and Tax ID 104376622. Every international parcel leaves Sri Lanka in compliance with the National Gem and Jewellery Authority Act No. 50 of 1993, gem dealer licensing regulations, Sri Lanka Customs, foreign-exchange rules, and anti-money-laundering standards.",
      },
      {
        type: "heading",
        text: "Shipping Policies & How We Dispatch to Europe and Worldwide",
      },
      {
        type: "paragraph",
        text: "Before any stone is shipped, buyers receive daylight movement videos, 10x loupe inspection notes, exact millimeter dimensions, treatment disclosures (heated, unheated, treated, or undetermined), and agreed independent laboratory reports. Where practical, buyers may even arrange an in-person inspection in Sri Lanka prior to dispatch.",
      },
      {
        type: "paragraph",
        text: "Each shipment explicitly records its shipping method, named place, insurance coverage, insured value, and Incoterms® 2020 delivery rule—choosing FCA, CPT, CIP, or DAP as agreed on the signed Proforma Invoice or Annex A transaction record. Multiple stone orders can be consolidated into one sealed shipment, and full tracking details are provided at handover. Destination import permits, customs clearance, duties, and VAT (including EU import VAT) remain the buyer's responsibility under lawful, accurate declarations—never undervaluation or false paperwork.",
      },
      {
        type: "spec",
        title: "Wholesale Offer Summary — Global & European Buyers",
        caption: "Reference USD per carat (base rate USD 1 = LKR 331). See the full interactive sheet and PDFs below.",
        rows: [
          { label: "Natural Unheated Sapphires", value: "USD 50–300 / ct (Commercial to Fine Loupe Clean · Min. 50 CT)" },
          { label: "Natural Heated Sapphires", value: "USD 30–250 / ct (Commercial to Fine Clean · Min. 50 CT)" },
          { label: "Natural Star Sapphires", value: "USD 25–100 / ct (6-Ray Normal to Good)" },
          { label: "Semi-Precious (below 1.5 ct)", value: "USD 2–180 / ct (Citrine, Topaz, Garnet, Zircon, Sinhalite, Chrysoberyl, Spinel)" },
          { label: "Rare Collector Stones", value: "Alexandrite & Taaffeite quoted individually by negotiation" },
          { label: "Invoicing Currencies", value: "USD, EUR, or other mutually agreed currency via traceable bank transfer" },
          { label: "Delivery Terms", value: "Incoterms® 2020 — FCA, CPT, CIP, or DAP with agreed insurance value" },
        ],
      },
      {
        type: "heading",
        text: "Mutual Protection Under Agreement KGS-INT-001",
      },
      {
        type: "paragraph",
        text: "All international wholesale transactions are documented under the Kaluganthota Gems International Gemstone Sales & Purchase Agreement (Reference KGS-INT-001), signed by Seller, Buyer, and two witnesses, together with Annex A—an Individual Gemstone Transaction Record detailing every stone, carat weight, treatment disclosure, lab report, currency, shipping method, Incoterms® rule, and insurance value.",
      },
      {
        type: "paragraph",
        text: "Both Sri Lankan seller and international buyer hold equal legal standing under the contract, including strict confidentiality, mutual anti-fraud protections, fair refund terms for undelivered goods, force majeure notice rules, and neutral dispute resolution: 30 days of written negotiation, followed by independent mediation, and finally binding arbitration at the Singapore International Arbitration Centre (SIAC) in English under one arbitrator.",
      },
      {
        type: "documents",
        title: "Attached Wholesale Price List & Buyer Agreement",
        caption: "Download the original PDFs directly or open the interactive Wholesale & Shipping desk to filter prices, estimate lots, and read every clause.",
        items: [
          {
            title: "Open Interactive Wholesale Price List & Shipping Desk",
            meta: "Filterable rate tables, lot estimator, Incoterms® 2020 guide, and Annex A checklist",
            href: "/wholesale",
            internal: true,
          },
          {
            title: "Kaluganthota Gems Wholesale Price List (PDF)",
            meta: "2 pages · Natural unheated/heated sapphires (min. 50 CT), star sapphires & semi-precious below 1.5 ct",
            href: WHOLESALE_PRICE_LIST_PDF,
            download: true,
          },
          {
            title: `International Gemstone Sales & Purchase Agreement ${COMPANY_CREDENTIALS.agreementRef} (PDF)`,
            meta: "5 pages · 20 legal clauses, NGJA Act No. 50 of 1993 compliance, SIAC arbitration & Annex A",
            href: SALES_AGREEMENT_PDF,
            download: true,
          },
        ],
      },
      {
        type: "quote",
        quote:
          "Neither party receives automatic preference because of where they are based. Honest documentation, clear Incoterms® 2020 rules, and traceable banking build lasting trade with Europe and the world.",
        author: COMPANY_CREDENTIALS.managingDirectorFull,
        source: "Managing Director, Kaluganthota Gems",
      },
    ],
  },
  {
    id: "1",
    slug: "identifying-natural-ceylon-sapphires",
    title: "Evaluating Natural Ceylon Sapphires in Daylight",
    excerpt:
      "Why north-window illumination, fine rutile silk, and open blue saturation remain the truest tests when selecting Sri Lankan corundum.",
    coverImage: gemCeylonSapphire,
    date: "May 14, 2026",
    readTime: "7 min read",
    author: defaultAuthor,
    tags: ["Sapphires", "Origin", "Buying Guide"],
    blocks: [
      {
        type: "paragraph",
        text: "A great Ceylon sapphire never needs harsh showcase spotlights to speak. Under diffused morning daylight, fine Sri Lankan blue corundum reveals its unmistakable brightness—an open, velvety glow across the crown facets rather than the dark, overly inky extinction common in stones from other origins.",
      },
      {
        type: "paragraph",
        text: "At Kaluganthota Gems in Bombuwala, Kalutara South, our evaluations draw on 10 years of field experience and 4 years of dedicated sourcing experience. Every parcel begins with a quiet daylight table, a 10x triplet loupe, and calibrated millimeter measurements so international dealers, collectors, and jewelry manufacturers know exactly how each stone performs before invoicing.",
      },
      {
        type: "quote",
        quote:
          "True sapphire value sits at the intersection of transparent origin, honest treatment disclosure, and proportion that returns light in ordinary room lighting.",
        author: "Dilip",
        source: "Managing Director, Kaluganthota Gems",
      },
      {
        type: "heading",
        text: "Reading Tone, Silk, and Treatment Status",
      },
      {
        type: "paragraph",
        text: "Natural rutile inclusions—often called silk—soften light across the interior of untreated Ceylon sapphires. When evaluating any piece, always pair visual inspection with a written declaration distinguishing untreated, heated, otherwise treated, or pending-verification stones, and request an independent gemological lab report when required for your destination market.",
      },
      {
        type: "spec",
        title: "Ceylon Blue Sapphire — Buyer Inspection Checklist",
        caption: "Standard details shared alongside every Kaluganthota Gems quote prior to invoicing.",
        rows: [
          { label: "Mineral Species", value: "Natural Corundum (Al₂O₃)" },
          { label: "Origin", value: "Sri Lanka (Ceylon)" },
          { label: "Sapphire Range", value: "Blue, Pink, Yellow, Orange, Padparadscha & Star Sapphires" },
          { label: "Treatment Disclosure", value: "Unheated / Heated / Other explicitly stated" },
          { label: "Clarity Preferences", value: "Eye-clean, loupe-clean, or natural character inclusions" },
          { label: "Inspection Media", value: "Live natural-light movement video & 10x loupe notes" },
          { label: "Lab Certification", value: "Independent gemological lab reports available on request" },
        ],
      },
      {
        type: "image",
        src: gemLapidaryCraft,
        alt: "Gemologist holding a faceted blue Ceylon sapphire in precision tweezers by a brass loupe",
        caption: "Checking facet symmetry and light return under diffused natural window light.",
        size: "wide",
      },
      {
        type: "heading",
        text: "From Sri Lankan Origin to International Bench",
      },
      {
        type: "paragraph",
        text: "Direct sourcing removes unnecessary intermediaries between Sri Lanka's gem trade and overseas jewelers. Whether you need a matched calibrated layout, a rough blue crystal specimen, or a single centerpiece cushion, clear specifications in millimeters and carat weight prevent surprises when the parcel reaches your workshop.",
      },
      {
        type: "gallery",
        images: [
          { src: gemCeylonSapphire, alt: "Royal blue Ceylon cushion sapphire beside a triplet loupe", caption: "Cushion proportion study in daylight" },
          { src: roughBlueCrystal, alt: "Deep royal blue rough sapphire crystal specimen", caption: "Natural royal blue rough crystal" },
          { src: gemPadparadscha, alt: "Padparadscha, pink, and yellow Ceylon sapphires", caption: "Warm spectrum Ceylon corundum" },
        ],
      },
    ],
  },
  {
    id: "2",
    slug: "traditional-sri-lankan-gem-mining",
    title: "From Timber-Braced Pits to Parcel Paper: Sri Lankan Gem Mining",
    excerpt:
      "Inside the traditional low-impact alluvial mining and basket-washing methods that uncover Ceylon sapphires, spinels, and garnets.",
    coverImage: miningPit,
    date: "May 06, 2026",
    readTime: "8 min read",
    author: defaultAuthor,
    tags: ["Mining", "Origin", "Rough"],
    blocks: [
      {
        type: "paragraph",
        text: "Unlike large industrial open-cast operations, Sri Lanka's gemstone industry remains rooted in small-scale, community-run artisanal mining. Narrow vertical shafts braced carefully with rubber-tree timber and fern fronds descend to alluvial gem-bearing gravel layers known locally as illam.",
      },
      {
        type: "paragraph",
        text: "Built on 10 years of field experience on the ground in Sri Lanka, Kaluganthota Gems works closely with local mining and trading networks to understand where authentic natural parcels originate before they ever reach a sorting table.",
      },
      {
        type: "image",
        src: miningBasketTeam,
        alt: "Sri Lankan gem miners washing alluvial gravel with woven bamboo baskets",
        caption: "Teams carefully swirl gem-bearing gravel in woven cane baskets so heavier corundum and spinel crystals settle to the center.",
        size: "wide",
      },
      {
        type: "heading",
        text: "The Patience of Illam Washing",
      },
      {
        type: "paragraph",
        text: "Once buckets of gravel are hoisted from the pit, miners wade into shallow water pits holding tightly woven bamboo baskets. Through rhythmic circular motions, lighter sand and clay wash away while denser gemstones—blue, pink, and yellow sapphires, spinels, garnets, zircons, and occasional chrysoberyl or alexandrite—concentrate inside the rim for hand inspection in full sunlight.",
      },
      {
        type: "gallery",
        images: [
          { src: miningSoloPanning, alt: "Artisan miner panning gem gravel in a woven bamboo basket", caption: "Hand panning in running water" },
          { src: roughAssortedGravel, alt: "Assorted natural rough Sri Lankan sapphire and gem gravel pebbles", caption: "Water-worn sapphire & corundum pebbles" },
          { src: roughBlueCrystal, alt: "Vivid royal blue rough sapphire crystal", caption: "Unheated royal blue rough specimen" },
        ],
      },
      {
        type: "spec",
        title: "Field Sourcing & Traceability Principles",
        caption: "How Kaluganthota Gems bridges traditional Sri Lankan mining with global trade expectations.",
        rows: [
          { label: "Field Experience", value: "10 years hands-on in Sri Lanka's gem trade" },
          { label: "Sourcing Experience", value: "4 years direct international buyer sourcing" },
          { label: "Mining Tradition", value: "Small-scale artisanal shafts & alluvial basket washing" },
          { label: "Typical Discoveries", value: "Sapphire, Spinel, Garnet, Zircon, Alexandrite, Chrysoberyl" },
          { label: "Export Governance", value: "National Gem and Jewellery Authority (NGJA) compliant" },
        ],
      },
      {
        type: "quote",
        quote:
          "Every faceted sapphire on a jeweler's bench carries the quiet patience of the miners who washed it from river gravel by hand.",
        author: "Dilip",
        source: "Kaluganthota Gems field journal",
      },
    ],
  },
  {
    id: "3",
    slug: "bespoke-jewelry-and-custom-sourcing",
    title: "Bespoke Jewelry, Custom Sourcing & How to Order",
    excerpt:
      "A complete guide to commissioning custom rings, matched parcels, and made-to-order Ceylon gemstones directly from Kalutara South.",
    coverImage: ringRubyCuff,
    date: "April 30, 2026",
    readTime: "7 min read",
    author: defaultAuthor,
    tags: ["Jewelry", "Buying Guide", "Export"],
    blocks: [
      {
        type: "paragraph",
        text: "Whether you are a jewelry designer searching for calibrated baguette rubies, a collector looking for a rare violet-purple centerpiece, or a retail buyer planning a custom engagement ring, Kaluganthota Gems offers end-to-end custom gemstone sourcing, cutting coordination, and bespoke jewelry creation.",
      },
      {
        type: "image",
        src: ringPurpleOval,
        alt: "Faceted violet-purple gemstone ring accented with diamonds worn on hand",
        caption: "Finished bespoke ring showcasing crisp mixed-oval faceting paired with a diamond-set band.",
        size: "default",
      },
      {
        type: "heading",
        text: "Complete Gemstone Catalog From Sri Lanka",
      },
      {
        type: "paragraph",
        text: "Beyond our signature Ceylon blue sapphires, we source the full spectrum of precious and semi-precious natural stones native to Sri Lanka—available as loose faceted singles, matched pairs, calibrated layouts, or rough parcels.",
      },
      {
        type: "spec",
        title: "Full Natural Gemstone Catalog (kaluganthotagems.lk)",
        caption: "All varieties supplied as natural Sri Lankan stones with transparent treatment disclosure.",
        rows: [
          { label: "Ceylon Sapphires", value: "Blue, Pink, Yellow, Orange, Padparadscha & Star Sapphires" },
          { label: "Precious & Rare", value: "Ruby, Color-Change Alexandrite, Chrysoberyl, Sinhalite" },
          { label: "Fine Colored Stones", value: "Natural Spinel (all shades), Zircon, Tourmaline" },
          { label: "Garnet & Semi-Precious", value: "Rhodolite & Natural Garnet, Topaz, Peridot, Quartz, Citrine" },
          { label: "Supply Formats", value: "Rough parcels, calibrated lots, single faceted stones & bespoke jewelry" },
        ],
      },
      {
        type: "heading",
        text: "How Custom Ordering Works",
      },
      {
        type: "paragraph",
        text: "Submit your target gemstone variety, preferred color tone, carat weight range, exact millimeter dimensions, clarity grade (eye-clean vs. loupe-clean), and treatment preference (unheated or heated). We source candidate stones locally, share natural-light videos and loupe notes, arrange independent lab reports on request, and prepare a formal pro-forma invoice before insured dispatch.",
      },
      {
        type: "spec",
        title: "Custom Sourcing & Wholesale Order Steps",
        caption: "Clear milestone workflow for international collectors, retail buyers, and wholesalers.",
        rows: [
          { label: "01. Submit Brief", value: "Variety, color, carat weight, mm size, clarity & treatment preference" },
          { label: "02. Daylight Selection", value: "Live natural-light movement videos & 10x loupe inspection notes" },
          { label: "03. Certification", value: "Optional independent gemological lab report from preferred laboratory" },
          { label: "04. Pro-Forma & Payment", value: "Formal pro-forma quote, bulk pricing & bank-transfer coordination" },
          { label: "05. Legal Export", value: "NGJA-compliant documentation, parcel consolidation & insured global shipping" },
        ],
      },
      {
        type: "quote",
        quote:
          "Clear communication before invoicing—exact millimeter specs, daylight video, and transparent treatment status—builds partnerships that last across continents.",
        author: "Kaluganthota Gems",
        source: "Direct Export Desk, Sri Lanka",
      },
    ],
  },
  {
    id: "4",
    slug: "padparadscha-and-fancy-ceylon-sapphires",
    title: "The Quiet Balance of Padparadscha & Fancy Sapphires",
    excerpt:
      "Inside the sought-after lotus harmony of pink and orange, alongside pastel pink, orange, and golden-yellow sapphires unique to Sri Lanka.",
    coverImage: gemPadparadscha,
    date: "April 22, 2026",
    readTime: "6 min read",
    author: defaultAuthor,
    tags: ["Sapphires", "Rarity"],
    blocks: [
      {
        type: "paragraph",
        text: "Few gemstones inspire more careful debate across the grading bench than the Padparadscha sapphire. Named after the Sinhala word for the sacred lotus blossom, a genuine specimen holds pink and orange in delicate equilibrium—neither leaning too heavily into peach nor tipping into bright reddish-pink.",
      },
      {
        type: "heading",
        text: "Why Color Shifts Between Morning and Evening",
      },
      {
        type: "paragraph",
        text: "Because Sri Lankan fancy sapphires carry subtle trace elements of chromium and iron, light source matters tremendously. A stone photographed solely under warm indoor LEDs can mask pastel pink tones. We always share movement videos captured in natural daylight so collectors can judge both hues honestly before confirming an order.",
      },
      {
        type: "spec",
        title: "Fancy Ceylon Sapphire Spectrum",
        caption: "Core fancy color varieties sourced directly by Kaluganthota Gems.",
        rows: [
          { label: "Padparadscha", value: "Balanced lotus pink-orange, rare untreated specimens" },
          { label: "Pink & Orange", value: "Soft rose, vivid raspberry, and warm sunset orange tones" },
          { label: "Yellow Sapphire", value: "Pale lemon to rich golden-canary hues" },
          { label: "Star Sapphire", value: "Natural cabochons displaying crisp six-ray asterism" },
          { label: "Available Formats", value: "Faceted singles, pairs, and custom-matched layouts" },
        ],
      },
      {
        type: "quote",
        quote:
          "With Padparadscha, restraint matters more than saturation. The finest stones glow softly like dawn over calm water.",
        author: "Kaluganthota Gems",
        source: "Gemological field notes",
      },
      {
        type: "paragraph",
        text: "Beyond Padparadscha, Sri Lanka yields luminous pink, orange, and golden-yellow sapphires that offer exceptional clarity and value for bespoke rings, heirloom pendants, and fine jewelry collections across Europe, Australia, and Asia.",
      },
    ],
  },
  {
    id: "5",
    slug: "sourcing-rough-parcels-and-spinels",
    title: "Sorting Rough Gemstone Parcels: Sapphire, Spinel & Garnet",
    excerpt:
      "How gemologists evaluate crystal habit, clarity windows, and yield before committing rough material to the cutting wheel.",
    coverImage: roughAssortedGravel,
    date: "April 10, 2026",
    readTime: "8 min read",
    author: defaultAuthor,
    tags: ["Rough", "Origin"],
    blocks: [
      {
        type: "paragraph",
        text: "Long before a gem rests in a velvet box, it arrives folded inside white cotton parcel paper as a water-worn crystal. Sri Lanka's alluvial gravels yield remarkable variety side by side: hexagonal corundum, crisp octahedral spinels, fiery garnets, zircons, chrysoberyl, tourmaline, sinhalite, and rare color-change alexandrite.",
      },
      {
        type: "image",
        src: roughBlueCrystal,
        alt: "Vivid royal blue rough sapphire crystal specimen",
        caption: "Clean internal zones and vivid royal blue saturation inside an uncut rough crystal.",
        size: "default",
      },
      {
        type: "heading",
        text: "Estimating Yield Without Losing Character",
      },
      {
        type: "paragraph",
        text: "Evaluating rough requires imagining the finished stone inside imperfect stone skin. Our sorting workflow separates high-yield clean faces from included edges, groups stones by species and tone, and matches each crystal to an experienced Sri Lankan cutter who prioritizes beauty over chasing raw carat weight.",
      },
      {
        type: "image",
        src: gemRoughParcels,
        alt: "Rough blue sapphire, violet spinel, and garnet crystals on sorting paper with brass calipers",
        caption: "Pre-cut parcel sorting separates natural crystal habits before planning each facet blueprint.",
        size: "wide",
      },
      {
        type: "spec",
        title: "Rough Parcel & Wholesale Options",
        caption: "Custom rough consolidation available for cutters, dealers, and overseas lapidary studios.",
        rows: [
          { label: "Sapphire Rough", value: "Blue, yellow, pink, green & parti-color natural water-worn crystals" },
          { label: "Natural Spinel", value: "Cobalt, violet, lavender, rose, and steel-grey octahedra" },
          { label: "Alexandrite & Chrysoberyl", value: "Collector-grade color-change and golden specimens" },
          { label: "Garnet & Zircon", value: "Rhodolite, almandine, hessonite, white, honey & green zircon" },
          { label: "Other Native Stones", value: "Tourmaline, topaz, peridot, quartz, citrine & rare sinhalite" },
        ],
      },
      {
        type: "paragraph",
        text: "For wholesale jewelers and lapidary studios seeking direct Sri Lankan rough, we consolidate custom parcels with transparent grading notes and per-parcel video walkthroughs before shipment.",
      },
    ],
  },
  {
    id: "6",
    slug: "lapidary-craft-cutting-for-light",
    title: "Cutting for Light Return: Inside Sri Lankan Lapidary Craft",
    excerpt:
      "Why disciplined pavilion angles and thoughtful table proportions matter more than squeezing an extra half-carat out of a rough crystal.",
    coverImage: gemLapidaryCraft,
    date: "March 22, 2026",
    readTime: "5 min read",
    author: defaultAuthor,
    tags: ["Craft", "Sapphires", "Jewelry"],
    blocks: [
      {
        type: "paragraph",
        text: "Traditional cutting often rewarded weight retention above brilliance, leaving beautiful crystals with overly deep bellies or wide windows in the center. Modern collectors and international jewelry houses expect crisp facet junctions, lively scintillation, and balanced proportions that fit standard settings gracefully.",
      },
      {
        type: "heading",
        text: "Coordinating Custom Cuts to Specification",
      },
      {
        type: "paragraph",
        text: "We work directly with skilled Sri Lankan lapidaries to coordinate custom cutting, recutting, and fine polishing. Whether a client needs classic Ceylon cushions, crisp emerald steps, channel-set baguettes, or calibrated mixed ovals, every proportion target is agreed before polishing begins.",
      },
      {
        type: "image",
        src: ringRubyCuff,
        alt: "Bespoke baguette ruby and diamond cuff ring",
        caption: "Precision-matched baguette cuts designed specifically for fine jewelry settings.",
        size: "default",
      },
      {
        type: "quote",
        quote:
          "A slightly smaller stone cut with disciplined angles will outshine a heavier stone twice as dull across the table.",
        author: "Dilip",
        source: "Kaluganthota Gems",
      },
      {
        type: "paragraph",
        text: "Thoughtful recutting can also breathe new life into vintage inventory—closing light windows, sharpening chipped girdle edges, and elevating color uniformity without losing the stone's original Sri Lankan provenance.",
      },
    ],
  },
  {
    id: "7",
    slug: "export-compliance-and-lab-certification",
    title: "Transparent Export & Certification for Global Buyers",
    excerpt:
      "A clear guide to pro-forma quotes, independent lab reports, treatment disclosures, EU & Australia buyer support, and NGJA-compliant shipping.",
    coverImage: gemExportParcel,
    date: "March 04, 2026",
    readTime: "6 min read",
    author: defaultAuthor,
    tags: ["Export", "Buying Guide"],
    blocks: [
      {
        type: "paragraph",
        text: "Buying natural gemstones across borders relies on clear paperwork as much as sharp photography. For overseas collectors, dealers, and jewelry manufacturers—including dedicated support for European Union, Australian, and worldwide buyers—knowing how export compliance and independent certification work turns a first order into a long-term trade partnership.",
      },
      {
        type: "heading",
        text: "From Pro-Forma Quote to Insured Arrival",
      },
      {
        type: "paragraph",
        text: "Every export order follows a structured workflow: sourcing and natural-light video confirmation, written treatment status and millimeter dimensions, optional independent laboratory grading from your preferred lab, formal pro-forma invoicing, bank-transfer coordination, parcel consolidation, and export clearance compliant with Sri Lanka's National Gem and Jewellery Authority (NGJA).",
      },
      {
        type: "spec",
        title: "Kaluganthota Gems — Export & Trade Desk",
        caption: "Official business credentials verified with kaluganthotagems.lk and Agreement KGS-INT-001.",
        rows: [
          { label: "Registered Name", value: "Kaluganthota Gems" },
          { label: "Managing Directors", value: COMPANY_CREDENTIALS.managingDirectors.join(" · ") },
          { label: "Gem Dealer Licence No.", value: COMPANY_CREDENTIALS.licenceNo },
          { label: "Tax Identification No.", value: COMPANY_CREDENTIALS.taxNo },
          { label: "Registered Office", value: `${defaultAuthor.address} (${COMPANY_CREDENTIALS.postalCode})` },
          { label: "Experience", value: "10 years field experience · 4 years sourcing experience" },
          { label: "Regulatory Compliance", value: COMPANY_CREDENTIALS.governingAct },
          { label: "Delivery Terms", value: "Incoterms® 2020 — FCA, CPT, CIP, or DAP" },
          { label: "Direct MD Email", value: "dilip@kaluganthotagems.lk" },
          { label: "Sales & Wholesale", value: "sales@kaluganthotagems.lk" },
          { label: "General Inquiries", value: "kaluganthotagems@gmail.com" },
          { label: "Phone / WhatsApp", value: "+94 77 496 2021" },
          { label: "Official Website", value: "https://kaluganthotagems.lk" },
        ],
      },
      {
        type: "documents",
        title: "Wholesale Documents & Downloadable PDFs",
        caption: "Reference pricing and mutual sales agreement available for direct review and download.",
        items: [
          {
            title: "Wholesale Pricing, Shipping & Buyer Agreement Page",
            meta: "Full price tables, EU buyer guidelines, lot estimator, and inline PDF viewer",
            href: "/wholesale",
            internal: true,
          },
          {
            title: "Wholesale Gemstone Price List (PDF)",
            meta: "2 pages · USD/ct & indicative LKR/ct (USD 1 = LKR 331)",
            href: WHOLESALE_PRICE_LIST_PDF,
            download: true,
          },
          {
            title: `International Sales & Purchase Agreement ${COMPANY_CREDENTIALS.agreementRef} (PDF)`,
            meta: "5 pages · Full legal terms, SIAC arbitration & Annex A schedule",
            href: SALES_AGREEMENT_PDF,
            download: true,
          },
        ],
      },
      {
        type: "image",
        src: gemExportParcel,
        alt: "Sealed white gemstone parcel envelopes next to linen ledger, tweezers, and blue sapphire box",
        caption: "Insured international shipping, clear import guidance, and independent lab reporting accompany every shipment.",
        size: "wide",
      },
      {
        type: "paragraph",
        text: "To request current stock lists, wholesale quotes, custom sourcing, or delivery estimates to your country, reach out to our sales desk or Managing Director directly by email or WhatsApp.",
      },
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g-1",
    kind: "photo",
    src: gemCeylonSapphire,
    width: 1200,
    height: 900,
    alt: "Natural faceted Royal Blue Ceylon sapphire beside a 10x jeweler loupe",
    caption: "Royal Blue Ceylon Cushion",
    category: "Sapphires",
    meta: "Natural corundum · Daylight table",
  },
  {
    id: "g-2",
    kind: "photo",
    src: miningPit,
    width: 1000,
    height: 1000,
    alt: "Traditional timber-braced Sri Lankan underground gem pit with woven basket hoist",
    caption: "Traditional Sri Lankan Gem Pit",
    category: "Mining",
    meta: "Field heritage · Timber-braced shaft",
  },
  {
    id: "g-3",
    kind: "photo",
    src: ringRubyCuff,
    width: 1000,
    height: 1000,
    alt: "Bespoke baguette ruby and diamond cuff ring",
    caption: "Baguette Ruby & Diamond Cuff",
    category: "Jewelry",
    meta: "Custom setting · Channel cut",
  },
  {
    id: "g-4",
    kind: "photo",
    src: roughBlueCrystal,
    width: 1200,
    height: 800,
    alt: "Deep royal blue rough sapphire crystal specimen",
    caption: "Royal Blue Rough Crystal",
    category: "Rough",
    meta: "Natural uncut specimen",
  },
  {
    id: "g-5",
    kind: "photo",
    src: miningBasketTeam,
    width: 1000,
    height: 1050,
    alt: "Sri Lankan gem miners washing alluvial gravel with woven bamboo baskets",
    caption: "Alluvial Illam Basket Washing",
    category: "Mining",
    meta: "Small-scale artisanal team",
  },
  {
    id: "g-6",
    kind: "photo",
    src: gemPadparadscha,
    width: 1200,
    height: 900,
    alt: "Padparadscha, rose pink, and golden yellow Ceylon sapphires on stone tray",
    caption: "Padparadscha & Fancy Trio",
    category: "Sapphires",
    meta: "Unheated · Sri Lankan origin",
  },
  {
    id: "g-7",
    kind: "photo",
    src: ringPurpleOval,
    width: 1000,
    height: 1000,
    alt: "Faceted violet-purple gemstone ring accented with diamonds worn on hand",
    caption: "Violet Oval Statement Ring",
    category: "Jewelry",
    meta: "Bespoke finished jewelry",
  },
  {
    id: "g-8",
    kind: "photo",
    src: roughAssortedGravel,
    width: 1200,
    height: 900,
    alt: "Assorted natural rough Sri Lankan sapphire and gem gravel stones",
    caption: "Natural Ceylon Rough Lot",
    category: "Rough",
    meta: "Multi-color corundum gravel",
  },
  {
    id: "g-9",
    kind: "diagram",
    diagramKey: "cushion",
    width: 900,
    height: 1125,
    alt: "Ceylon cushion sapphire facet blueprint",
    caption: "Plate 01 · Cushion Cut Geometry",
    category: "Diagrams",
    meta: "Corundum · RI 1.762–1.770",
  },
  {
    id: "g-10",
    kind: "photo",
    src: miningSoloPanning,
    width: 900,
    height: 1200,
    alt: "Artisan miner carefully panning gem gravel in a woven bamboo basket",
    caption: "River Gravel Panning",
    category: "Mining",
    meta: "Low-impact field washing",
  },
  {
    id: "g-11",
    kind: "photo",
    src: gemRoughParcels,
    width: 1200,
    height: 900,
    alt: "Uncut rough sapphire, violet spinel, and garnet crystals on white parcel paper",
    caption: "Parcel Paper Sorting",
    category: "Rough",
    meta: "Sapphire · Spinel · Garnet",
  },
  {
    id: "g-12",
    kind: "diagram",
    diagramKey: "octahedron",
    width: 1200,
    height: 900,
    alt: "Natural spinel octahedral crystal study",
    caption: "Plate 02 · Spinel Octahedron Habit",
    category: "Diagrams",
    meta: "Cubic crystal system",
  },
  {
    id: "g-13",
    kind: "photo",
    src: gemLapidaryCraft,
    width: 1200,
    height: 900,
    alt: "Gemologist examining a faceted blue sapphire with tweezers in daylight",
    caption: "Daylight Loupe Inspection",
    category: "Craft",
    meta: "Facet symmetry & light return",
  },
  {
    id: "g-14",
    kind: "photo",
    src: gemExportParcel,
    width: 1200,
    height: 900,
    alt: "Sealed gemstone parcel envelopes beside a certification ledger and blue sapphire box",
    caption: "Export Parcels & Ledger",
    category: "Craft",
    meta: "NGJA compliant export desk",
  },
  {
    id: "g-15",
    kind: "diagram",
    diagramKey: "oval",
    width: 900,
    height: 1125,
    alt: "Mixed oval cut sapphire pavilion proportion study",
    caption: "Plate 03 · Mixed Oval Proportion",
    category: "Diagrams",
    meta: "Depth 64% · Table 58%",
  },
  {
    id: "g-16",
    kind: "photo",
    src: mdPortrait,
    width: 1000,
    height: 1000,
    alt: "Portrait of K.D. Dilip Priyantha Ferdinando, Managing Director of Kaluganthota Gems",
    caption: "K.D. Dilip Priyantha Ferdinando · Managing Director",
    category: "Craft",
    meta: "Kalutara South, Sri Lanka",
  },
  {
    id: "g-17",
    kind: "photo",
    src: virajPortrait,
    width: 1080,
    height: 1296,
    alt: "Portrait of Viraj Thotagamuwa, Managing Director of Kaluganthota Gems",
    caption: "Viraj Thotagamuwa · Managing Director",
    category: "Craft",
    meta: "Kalutara South, Sri Lanka",
  },
];
