export interface WorkCardItem {
  idx: string;
  yr: string;
  name: string;
  sub: string;
  tags: string[];
  href: string;
  image: string;
  alt: string;
  width?: number;
  height?: number;
  imageFit?: "cover" | "contain";
  cardBg?: string;
}

export interface BrandMarkItem {
  src: string;
  alt: string;
  width: number;
  height: number;
  offsetY?: number;
}

export interface ProofItem {
  n: string;
  d: string;
  delayClass?: string;
}

export interface JourneyStageItem {
  num: string;
  k: string;
  t: string;
  p: string;
  figClass: string;
  figStyle?: Record<string, string>;
  imgSrc: string;
  imgAlt: string;
  imgWidth: number;
  imgHeight: number;
}

export interface CapabilityItem {
  i: string;
  t: string;
  m: string;
  p: string;
  colorVar: string;
}

export interface TimelineItem {
  yr: string;
  role: string;
  org: string;
  desc: string;
}

export const BRAND_MARKS: BrandMarkItem[] = [
  {
    src: "/assets/marks/essdee.webp",
    alt: "ESSDEE logo",
    width: 168,
    height: 26,
  },
  {
    src: "/assets/marks/92.webp",
    alt: "92 Activewear logo",
    width: 47,
    height: 34,
  },
  {
    src: "/assets/marks/aerele.webp",
    alt: "Aerele logo",
    width: 89,
    height: 27,
  },
  {
    src: "/assets/marks/andrometiq.webp",
    alt: "Andrometiq logo",
    width: 103,
    height: 27,
  },
  {
    src: "/assets/marks/tata-capital.png",
    alt: "Tata Capital logo",
    width: 158,
    height: 17,
  },
  {
    src: "/assets/marks/meerolabs.png",
    alt: "MeeroLabs logo",
    width: 78,
    height: 38,
    offsetY: -2,
  },
  {
    src: "/assets/marks/verizon.png",
    alt: "Verizon logo",
    width: 83,
    height: 22,
    offsetY: -1,
  },
];

export const PROOF_ITEMS: ProofItem[] = [
  {
    n: "6+ Yrs",
    d: "Multidisciplinary practice across brand identity, visual systems and digital product design",
  },
  {
    n: "81% → 95%",
    d: "Task success rate achieved across Tata Capital Wealth’s end-to-end investment journey",
    delayClass: "d1",
  },
  {
    n: "2,400+",
    d: "Farms tracked on MeeroLink’s dual-surface platform, reaching 94% adoption in 3 months",
    delayClass: "d2",
  },
  {
    n: "30+",
    d: "Reusable design system components and brand standards built across web, mobile and print",
    delayClass: "d3",
  },
];

export const BRAND_WORK_CARDS: WorkCardItem[] = [
  {
    idx: "01",
    yr: "Brand & Visual Design",
    name: "ESSDEE",
    sub: "Brand identity, packaging architecture and visual systems for a multi-category apparel house",
    tags: ["Brand Identity", "Packaging", "Visual Systems"],
    href: "/work/essdee",
    image: "/assets/cards/essdee-v3.webp",
    alt: "ESSDEE brand identity, packaging architecture and multi-category visual system",
    width: 900,
    height: 1230,
  },
  {
    idx: "02",
    yr: "Brand & Visual Design",
    name: "92 Activewear",
    sub: "Brand identity, campaign art direction and e-commerce storefront design for performance activewear",
    tags: ["Brand Identity", "Campaign Design", "E-commerce"],
    href: "/work/92",
    image: "/assets/cards/92-v2.webp",
    alt: "92 Activewear brand identity, high-contrast campaign art direction and e-commerce storefront",
    width: 900,
    height: 1230,
  },
  {
    idx: "03",
    yr: "Brand & Visual Design",
    name: "Aerele",
    sub: "Corporate identity, typography, colour system and exhibition graphics for an ERPNext engineering firm",
    tags: ["Corporate Identity", "Visual Systems", "Exhibition"],
    href: "/work/aerele",
    image: "/assets/cards/aerele.webp",
    alt: "Aerele corporate identity, geometric monogram and exhibition visual system",
    width: 900,
    height: 1230,
  },
  {
    idx: "04",
    yr: "Brand & Visual Design",
    name: "Andrometiq",
    sub: "Naming, visual identity, verbal direction and brand manual for a consulting and transformation firm",
    tags: ["Brand Identity", "Visual Communication", "Brand Manual"],
    href: "/work/andrometiq",
    image: "/assets/cards/andrometiq.webp",
    alt: "Andrometiq brand identity, Galaxy Chakra symbol and v2.0 strategic specification manual",
    width: 900,
    height: 1230,
  },
];

export const PRODUCT_WORK_CARDS: WorkCardItem[] = [
  {
    idx: "05",
    yr: "Product & Digital Design",
    name: "Tata Capital Wealth",
    sub: "End-to-end UX redesign of an HNI wealth management app — lifting task success from 81% to 95%",
    tags: ["Wealth Management", "Product & UX", "Design System"],
    href: "/work/tata-capital-wealth",
    image: "/assets/tata/card.webp",
    alt: "Tata Capital Wealth mobile investment platform UX redesign and visual design system",
    width: 900,
    height: 1230,
  },
  {
    idx: "06",
    yr: "Product & Digital Design",
    name: "MeeroLink",
    sub: "Dual-surface agritech platform — farmer mobile app and operations dashboard across 2,400+ farms",
    tags: ["AgriTech Operations", "Mobile & Web", "Design System"],
    href: "/work/meerolink",
    image: "/assets/meerolink/card.webp",
    alt: "MeeroLink dual-surface agritech farmer Android app and web operations dashboard",
    width: 900,
    height: 1230,
  },
  {
    idx: "07",
    yr: "Product & Digital Design",
    name: "Verizon UCaaS",
    sub: "Enterprise messaging and unified communications across web, iOS and Android with a 30+ component system",
    tags: ["Enterprise SaaS", "Cross-Platform UX", "Design System"],
    href: "/work/verizon-ucaas",
    image: "/assets/verizon/card.webp",
    alt: "BlueJeans by Verizon UCaaS cross-platform enterprise messaging and calling interface",
    width: 900,
    height: 1230,
  },
];

export const WORK_CARDS: WorkCardItem[] = [
  ...BRAND_WORK_CARDS,
  ...PRODUCT_WORK_CARDS,
];

export const JOURNEY_STAGES: JourneyStageItem[] = [
  {
    num: "1",
    k: "Discovery & Positioning",
    t: "Finding a clear visual opening in a crowded category.",
    p: "Most Indian activewear either copied global sportswear tropes or competed on price alone. Our direction centered on making fabric technology immediately legible inside a distinct, high-contrast brand world.",
    figClass: "fig r43 night",
    imgSrc: "/assets/cine/92-film-poster.webp",
    imgAlt: "92 Activewear campaign film still showing high-contrast athletic motion",
    imgWidth: 1280,
    imgHeight: 720,
  },
  {
    num: "2",
    k: "Identity System",
    t: "A scalable visual language, not just a mark.",
    p: "The 92 monogram, a Space Age + Made Tommy typographic hierarchy, a neon-lime-on-dark palette, and layout rules documented in a comprehensive brand guide for cross-team execution.",
    figClass: "fig r43 night doc",
    figStyle: { background: "#383838" },
    imgSrc: "/assets/92/bg-01.webp",
    imgAlt: "92 Activewear brand identity specification manual cover and layout grid",
    imgWidth: 1200,
    imgHeight: 848,
  },
  {
    num: "3",
    k: "Product Storytelling",
    t: "Performance translated into clear visual zones.",
    p: "To make technical compression garments understandable at a glance, we created a zone graphic system—Air, Dry, and Quick—unifying hangtags, packaging, and digital product detail pages.",
    figClass: "fig r43 night doc",
    figStyle: { background: "#0a0f15" },
    imgSrc: "/assets/92/zone-air.webp",
    imgAlt: "92 Activewear Air Zone breathable fabric technology visual diagram",
    imgWidth: 887,
    imgHeight: 1577,
  },
  {
    num: "4",
    k: "Visual Merchandising",
    t: "A cohesive range shot for digital retail.",
    p: "Consistent art direction across vests, tees, polos, joggers, and sleeves—delivering clean e-commerce photography and catalogue layouts tailored for online conversion.",
    figClass: "fig r43 top",
    imgSrc: "/assets/92/ecom/m03.webp",
    imgAlt: "92 Activewear studio e-commerce product merchandising photography",
    imgWidth: 825,
    imgHeight: 1100,
  },
  {
    num: "5",
    k: "Campaign Direction",
    t: "High-contrast colour and motion.",
    p: "Campaign key visuals, colour-block set direction, and paint-splash motion assets created to give the launch an unmistakable visual signature across social and film.",
    figClass: "fig r43",
    imgSrc: "/assets/cine/92-band.webp",
    imgAlt: "92 Activewear campaign key visual with resistance band and high-contrast studio lighting",
    imgWidth: 2000,
    imgHeight: 1667,
  },
  {
    num: "6",
    k: "Digital & E-commerce",
    t: "The brand system translated into 92.zone.",
    p: "Information architecture, visual hierarchy, the interactive Cloth-Tech explainer system, and conversion-focused product flows designed for desktop and mobile shoppers.",
    figClass: "fig r43 top doc",
    figStyle: { background: "#22201f" },
    imgSrc: "/assets/92/web/desktop-2.webp",
    imgAlt: "92.zone desktop e-commerce storefront and product listing interface",
    imgWidth: 1400,
    imgHeight: 1094,
  },
  {
    num: "7",
    k: "Launch & Collateral",
    t: "Marketing assets built for every channel.",
    p: "Launch campaigns, seasonal promotional creatives, retail lookbooks, and distributor presentation decks aligned to a single visual standard from day one.",
    figClass: "fig r43 doc",
    figStyle: { background: "#7fafc7" },
    imgSrc: "/assets/92/ad-double.webp",
    imgAlt: "92 Activewear multi-channel promotional launch campaign creative",
    imgWidth: 1600,
    imgHeight: 972,
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    i: "01",
    t: "Brand Identity & Strategy",
    m: "Positioning · Marks · Architecture",
    p: "Partnering with founders and teams to translate business positioning into distinctive brand identities, wordmarks, and multi-tier brand architectures that hold up across physical and digital touchpoints.",
    colorVar: "var(--teal)",
  },
  {
    i: "02",
    t: "Visual Systems & Guidelines",
    m: "Typography · Colour · Brand manuals",
    p: "Authoring comprehensive brand manuals, typographic hierarchies, contrast-tested colour systems, and governance rules that keep teams aligned across print, packaging, and digital interfaces.",
    colorVar: "var(--wine)",
  },
  {
    i: "03",
    t: "Graphic & Marketing Design",
    m: "Campaigns · Social · Collateral",
    p: "Designing launch creatives, digital marketing assets, social media visual systems, presentation decks, and promotional collateral that turn brand strategy into consistent communication.",
    colorVar: "var(--moss)",
  },
  {
    i: "04",
    t: "Creative & Art Direction",
    m: "Visual direction · Shoots · Reviews",
    p: "Setting visual direction across consumer brands, directing campaign and e-commerce photography, leading design workshops and reviews, and mentoring designers from concept through production.",
    colorVar: "var(--slate)",
  },
  {
    i: "05",
    t: "Packaging & Print Design",
    m: "Retail packs · Catalogues · Exhibition",
    p: "Creating scalable packaging systems, hangtags, product catalogues, corporate stationery suites, and large-format exhibition graphics with unified shelf and environmental presence.",
    colorVar: "var(--rust)",
  },
  {
    i: "06",
    t: "Digital & E-commerce Design",
    m: "Shopify · Storefronts · Conversion",
    p: "Designing conversion-focused Shopify storefronts and digital brand experiences across consumer brands—simplifying product discovery, merchandising, and checkout journeys through behavioural insights.",
    colorVar: "var(--ochre)",
  },
  {
    i: "07",
    t: "Product & UX Design",
    m: "Fintech · Enterprise SaaS · AgriTech",
    p: "Leading end-to-end UX and interaction design for complex, regulated, and operationally intensive products—spanning wealth management platforms, dual-surface field tools, and enterprise communication suites.",
    colorVar: "var(--plum)",
  },
  {
    i: "08",
    t: "Design Systems & Prototyping",
    m: "Component libraries · Interactive flows",
    p: "Building token-driven UI component libraries, high-fidelity interactive prototypes, and cross-platform patterns across web, iOS, and Android that connect visual craft directly to engineering delivery.",
    colorVar: "var(--sea)",
  },
];

export const CV_TIMELINE: TimelineItem[] = [
  {
    yr: "September 2025 – April 2026",
    role: "UX Designer",
    org: "ScreenRoot",
    desc: "Redesigned onboarding and portfolio journeys for Tata Capital Wealth (5M+ downloads, 600K+ registered users), increasing task success from 81% to 95% and reducing form abandonment from 42% to 22%. Developed a shared visual language across MeeroLink’s Android app and operations dashboard, supporting 94% dashboard adoption across 2,400+ tracked farms and 53+ field agents. Simplified SIP creation and fund discovery, reducing setup time from 4.5 to 2.5 minutes and search time from 95 to 45 seconds; improved field-data sync success from 73% to 99.6%.",
  },
  {
    yr: "March 2023 – February 2025",
    role: "Creative Director",
    org: "How Iconic Design Studio",
    desc: "Led brand and digital design across 6 consumer brands, partnering with founders from discovery and creative direction through Shopify implementation. Developed brand identities and scalable visual systems across all 6 brands, maintaining consistency across websites, marketing, products and packaging. Designed conversion-focused Shopify experiences, facilitated 20+ creative workshops and design reviews with founders, and mentored designers to improve creative consistency and execution quality.",
  },
  {
    yr: "May 2022 – March 2023",
    role: "UX Designer",
    org: "NOCT",
    desc: "Led messaging experience design for Verizon’s UCaaS platform across web, iOS and Android, translating 60+ hours of research across 8 personas into consistent digital experiences. Expanded the shared design system to 30+ reusable components, validating interaction patterns through iterative user testing.",
  },
  {
    yr: "October 2020 – April 2022",
    role: "Product Designer",
    org: "Flash Tech",
    desc: "Delivered 20+ production-ready web and mobile interfaces across 3 e-commerce clients, collaborating with a 20-member cross-functional team to maintain design quality through development.",
  },
  {
    yr: "2018 – 2021",
    role: "Bachelor of Computer Applications (BCA)",
    org: "Himalayan University",
    desc: "Bachelor of Computer Applications (BCA) · Himalayan University (2018 – 2021).",
  },
];
