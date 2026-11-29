import type { Metadata } from "next";
import { BRAND_WORK_CARDS, PRODUCT_WORK_CARDS } from "@/components/sites/portfolio/data";

const rawConfiguredUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.CONTEXT === "production" ? process.env.URL?.trim() : "") ||
  (process.env.VERCEL_ENV === "production" &&
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
    : "");

export const IS_PRODUCTION_URL_CONFIGURED = Boolean(rawConfiguredUrl);

export function getSiteUrl(): string {
  const base = rawConfiguredUrl || "https://vedanshwandalkar.netlify.app";
  return base.replace(/\/+$/, "");
}

export function toAbsoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SITE_IDENTITY = {
  name: "Vedansh Wandalkar",
  siteName: "Vedansh Wandalkar — Multidisciplinary Design Portfolio",
  jobTitle: "Multidisciplinary Designer",
  positioning:
    "Brand & Visual Design · Digital Experiences · Product Design",
  email: "vedansh.wandalkar@gmail.com",
  linkedin: "https://www.linkedin.com/in/vedansh-wandalkar/",
  portrait: "/assets/portrait-plate.webp",
  defaultOgImage: "/assets/cine/hero.webp",
} as const;

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  type?: "website" | "article" | "profile";
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = SITE_IDENTITY.defaultOgImage,
  ogImageAlt = `${SITE_IDENTITY.name} — ${SITE_IDENTITY.jobTitle}`,
  ogImageWidth = 1333,
  ogImageHeight = 2000,
  type = "website",
}: PageSeoInput): Metadata {
  const canonicalUrl = path === "/" ? "/" : path.replace(/\/+$/, "");

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_IDENTITY.siteName,
      locale: "en_US",
      type,
      images: [
        {
          url: ogImage,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function getPersonSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: SITE_IDENTITY.name,
    jobTitle: SITE_IDENTITY.jobTitle,
    description:
      "Multidisciplinary Designer with 6+ years of experience across brand identity, visual communication, creative direction, digital product design and AI-assisted workflows.",
    url: siteUrl,
    image: toAbsoluteUrl(SITE_IDENTITY.portrait),
    email: `mailto:${SITE_IDENTITY.email}`,
    sameAs: [SITE_IDENTITY.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Himalayan University",
    },
    knowsAbout: [
      "Brand Identity Design",
      "Visual Systems & Guidelines",
      "Graphic & Marketing Design",
      "Creative & Art Direction",
      "Packaging & Print Design",
      "Digital & E-commerce Design",
      "Product & UX Design",
      "Design Systems & Prototyping",
      "AI-assisted Design Workflows",
    ],
  };
}

export function getWebSiteSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: SITE_IDENTITY.siteName,
    url: siteUrl,
    description:
      "Vedansh Wandalkar is a multidisciplinary designer working across brand identity, visual communication, creative direction and digital product design.",
    inLanguage: "en",
    author: {
      "@id": `${siteUrl}/#person`,
    },
    creator: {
      "@id": `${siteUrl}/#person`,
    },
  };
}

export function getBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function getProfilePageSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/about#profilepage`,
    name: "About Vedansh Wandalkar — Multidisciplinary Designer",
    url: toAbsoluteUrl("/about"),
    inLanguage: "en",
    mainEntity: getPersonSchema(),
  };
}

export function getWorkCollectionSchema() {
  const siteUrl = getSiteUrl();
  const allProjects = [...BRAND_WORK_CARDS, ...PRODUCT_WORK_CARDS];
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}/work#collection`,
    name: "Selected Work — Brand & Visual Design, Digital Products & UX | Vedansh Wandalkar",
    description:
      "Selected case studies by Vedansh Wandalkar across brand identity, packaging, campaign direction, e-commerce experiences and digital product design.",
    url: toAbsoluteUrl("/work"),
    inLanguage: "en",
    author: {
      "@id": `${siteUrl}/#person`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: allProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: toAbsoluteUrl(project.href),
        name: project.name,
        description: project.sub,
      })),
    },
  };
}

export interface CaseStudySchemaInput {
  name: string;
  headline: string;
  description: string;
  path: string;
  image: string;
  genre: "Brand & Visual Design" | "Product & Digital Design";
  keywords: string[];
}

export function getCaseStudySchema({
  name,
  headline,
  description,
  path,
  image,
  genre,
  keywords,
}: CaseStudySchemaInput) {
  const siteUrl = getSiteUrl();
  const url = toAbsoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#creativework`,
    name,
    headline,
    description,
    url,
    image: toAbsoluteUrl(image),
    genre,
    keywords: keywords.join(", "),
    inLanguage: "en",
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: SITE_IDENTITY.name,
      jobTitle: SITE_IDENTITY.jobTitle,
      url: siteUrl,
    },
    creator: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: SITE_IDENTITY.name,
    },
  };
}
