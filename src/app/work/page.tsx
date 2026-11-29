import type { Metadata } from "next";
import Link from "next/link";
import { Aurora } from "@/components/sites/portfolio/aurora";
import { WorkCarousel } from "@/components/sites/portfolio/work-carousel";
import { ContactSection } from "@/components/sites/portfolio/contact-section";
import { JsonLd } from "@/components/sites/portfolio/json-ld";
import {
  BRAND_WORK_CARDS,
  PRODUCT_WORK_CARDS,
} from "@/components/sites/portfolio/data";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getWorkCollectionSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Selected Work — Brand & Visual Design, Digital Products & UX | Vedansh Wandalkar",
  description:
    "Explore seven case studies by Vedansh Wandalkar spanning brand identity, packaging, campaign direction, e-commerce storefronts and digital product UX design.",
  path: "/work",
  ogImage: "/assets/cine/92-band.webp",
  ogImageAlt:
    "Selected brand identity, visual systems and digital product case studies by Vedansh Wandalkar",
  ogImageWidth: 2000,
  ogImageHeight: 1667,
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={[
          getWorkCollectionSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
          ]),
        ]}
      />
      <section className="cs-hero dark">
        <Aurora />
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="eyebrow rv">
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">
              ·
            </span>
            <span aria-current="page">Work</span>
          </nav>
          <h1 className="h1 rv d1">
            Brand identities, visual systems &amp; <em>digital products.</em>
          </h1>
          <p className="lede rv d2">
            Selected work across brand identity, packaging, campaign direction,
            e-commerce experiences and digital product design.
          </p>
        </div>
      </section>

      <section
        className="section tight dark"
        id="brand-work"
        style={{ scrollMarginTop: "32px" }}
      >
        <div className="wrap">
          <div className="work-head" style={{ marginBottom: "32px" }}>
            <div>
              <div className="eyebrow rv">01 — Brand &amp; Visual Design</div>
              <h2
                className="h2 rv d1"
                style={{ marginTop: "18px", maxWidth: "16ch" }}
              >
                Identities, packaging &amp; visual <em>systems.</em>
              </h2>
              <p className="lede rv d2" style={{ marginTop: "14px" }}>
                Brand identity, visual systems, campaigns, packaging and digital
                brand experiences.
              </p>
            </div>
          </div>

          <div className="list" style={{ marginBottom: "48px" }}>
            {BRAND_WORK_CARDS.map((card) => (
              <Link key={card.idx} href={card.href} className="rv">
                <span className="i">{card.idx}</span>
                <span className="t">{card.name}</span>
                <span className="s">{card.sub}</span>
                <span className="g">
                  {card.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="a" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>

          <WorkCarousel
            cards={BRAND_WORK_CARDS}
            label="Brand and Visual Design case studies"
          />
        </div>
      </section>

      <section
        className="section dark"
        id="product-work"
        style={{ scrollMarginTop: "32px" }}
      >
        <div className="wrap">
          <div className="work-head" style={{ marginBottom: "32px" }}>
            <div>
              <div className="eyebrow rv">
                02 — Product &amp; Digital Design
              </div>
              <h2
                className="h2 rv d1"
                style={{ marginTop: "18px", maxWidth: "16ch" }}
              >
                Product experiences &amp; digital <em>platforms.</em>
              </h2>
              <p className="lede rv d2" style={{ marginTop: "14px" }}>
                Research-driven product experiences, enterprise platforms and
                digital systems.
              </p>
            </div>
          </div>

          <div className="list" style={{ marginBottom: "48px" }}>
            {PRODUCT_WORK_CARDS.map((card) => (
              <Link key={card.idx} href={card.href} className="rv">
                <span className="i">{card.idx}</span>
                <span className="t">{card.name}</span>
                <span className="s">{card.sub}</span>
                <span className="g">
                  {card.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </span>
                <span className="a" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ))}
          </div>

          <WorkCarousel
            cards={PRODUCT_WORK_CARDS}
            label="Product and Digital Design case studies"
          />
        </div>
      </section>

      <ContactSection />
    </>
  );
}
