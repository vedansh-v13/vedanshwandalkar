import type { Metadata } from "next";
import Link from "next/link";
import { Aurora } from "@/components/sites/portfolio/aurora";
import { WorkCarousel } from "@/components/sites/portfolio/work-carousel";
import { JourneySection } from "@/components/sites/portfolio/journey-pin";
import { CapabilitiesAccordion } from "@/components/sites/portfolio/capabilities-accordion";
import { ContactSection } from "@/components/sites/portfolio/contact-section";
import { JsonLd } from "@/components/sites/portfolio/json-ld";
import {
  BRAND_MARKS,
  BRAND_WORK_CARDS,
  CV_TIMELINE,
  PRODUCT_WORK_CARDS,
  PROOF_ITEMS,
} from "@/components/sites/portfolio/data";
import {
  buildPageMetadata,
  getPersonSchema,
  getWebSiteSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Vedansh Wandalkar — Multidisciplinary Designer | Brand & Product Design",
  description:
    "Vedansh Wandalkar is a multidisciplinary designer working across brand identity, visual communication, creative direction and digital product design.",
  path: "/",
  ogImage: "/assets/cine/hero.webp",
  ogImageAlt:
    "Vedansh Wandalkar — Multidisciplinary Designer working across brand identity, visual systems and digital product design",
  ogImageWidth: 1333,
  ogImageHeight: 2000,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={[getPersonSchema(), getWebSiteSchema()]} />
      <section className="hero">
        <div className="media">
          <video
            data-auto
            muted
            loop
            playsInline
            poster="/assets/cine/hero.webp"
            preload="none"
            aria-label="Showreel featuring ESSDEE and 92 Activewear brand and digital systems"
          >
            <source src="/assets/cine/reel.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="veil" />
        <Aurora />
        <div className="wrap inner">
          <div className="eyebrow ld l1">
            Multidisciplinary Designer · Brand &amp; Visual Design · Digital
            Experiences · Product Design
          </div>
          <h1 className="h1 ld l2">
            Shaping brands, visual systems and digital <em>experiences.</em>
          </h1>
          <p className="lede ld l3">
            Multidisciplinary Designer with 6+ years of experience across brand
            identity, visual communication, digital product design and
            AI-assisted workflows. I combine visual craft, product thinking and
            emerging AI technologies to build cohesive visual systems, explore
            creative possibilities and shape meaningful digital experiences.
          </p>
          <div className="actions ld l4">
            <Link className="btn primary" href="/work">
              Selected work{" "}
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link className="btn ghost" href="/about">
              About &amp; CV
            </Link>
          </div>
        </div>
        <div className="side ld l5">
          <span>Showreel · ESSDEE &amp; 92</span>
        </div>
      </section>

      <section className="marks" aria-label="Selected project brands">
        <div className="wrap">
          <div className="lbl">Selected work</div>
          <div className="rail">
            <div className="track">
              {BRAND_MARKS.map((mark) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={mark.alt}
                  src={mark.src}
                  alt={mark.alt}
                  width={mark.width}
                  height={mark.height}
                  loading="eager"
                  decoding="async"
                  style={{
                    height: `${mark.height}px`,
                    width: `${mark.width}px`,
                    transform: mark.offsetY
                      ? `translateY(${mark.offsetY}px)`
                      : undefined,
                  }}
                />
              ))}
            </div>
            <div className="track" aria-hidden="true">
              {BRAND_MARKS.map((mark) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={`dup-${mark.alt}`}
                  src={mark.src}
                  alt=""
                  width={mark.width}
                  height={mark.height}
                  loading="eager"
                  decoding="async"
                  style={{
                    height: `${mark.height}px`,
                    width: `${mark.width}px`,
                    transform: mark.offsetY
                      ? `translateY(${mark.offsetY}px)`
                      : undefined,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="proof dark" aria-label="Key career metrics">
        <div className="wrap">
          <div className="row">
            {PROOF_ITEMS.map((item) => (
              <div
                key={item.n}
                className={`cell rv${item.delayClass ? ` ${item.delayClass}` : ""}`}
              >
                <div className="n">{item.n}</div>
                <div className="d">{item.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark" id="work">
        <div className="wrap">
          <div className="work-head">
            <div>
              <div className="eyebrow rv">01 — Brand &amp; Visual Design</div>
              <h2
                className="h2 rv d1"
                style={{ marginTop: "18px", maxWidth: "16ch" }}
              >
                Identities, packaging &amp; visual <em>systems.</em>
              </h2>
              <p className="lede rv d2" style={{ marginTop: "16px" }}>
                Brand identity, visual systems, campaigns, packaging and digital
                brand experiences.
              </p>
            </div>
            <Link className="link rv d2" href="/work#brand-work">
              Brand &amp; visual work{" "}
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </Link>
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
        style={{ paddingTop: 0 }}
      >
        <div className="wrap">
          <div className="work-head">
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
              <p className="lede rv d2" style={{ marginTop: "16px" }}>
                Research-driven product experiences, enterprise platforms and
                digital systems.
              </p>
            </div>
            <Link className="link rv d2" href="/work#product-work">
              Product &amp; digital work{" "}
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </Link>
          </div>
          <WorkCarousel
            cards={PRODUCT_WORK_CARDS}
            label="Product and Digital Design case studies"
          />
        </div>
      </section>

      <JourneySection />

      <section className="section light">
        <div className="wrap">
          <div
            className="grid g5-7"
            style={{ marginBottom: "48px", alignItems: "end" }}
          >
            <div>
              <div className="eyebrow rv">How I work</div>
              <h2 className="h2 rv d1" style={{ marginTop: "18px" }}>
                Eight capabilities, one <em>practice.</em>
              </h2>
            </div>
            <p className="lede rv d2">
              Spanning brand identity, visual communication, packaging,
              e-commerce and digital product design. Open a row to explore each
              area.
            </p>
          </div>
          <CapabilitiesAccordion />
        </div>
      </section>

      <section className="section dark">
        <div className="wrap grid g5-7" style={{ alignItems: "center" }}>
          <div className="portrait rv">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/portrait-plate.webp"
              alt="Portrait of Vedansh Wandalkar, Multidisciplinary Designer"
              width={488}
              height={610}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <div className="eyebrow rv">About</div>
            <h2 className="h2 rv d1" style={{ marginTop: "18px" }}>
              Connecting brand identity with digital <em>product craft.</em>
            </h2>
            <p className="lede rv d2" style={{ marginTop: "24px" }}>
              Multidisciplinary Designer with 6+ years of experience across
              brand identity, visual communication, digital product design and
              AI-assisted workflows. I combine visual craft, product thinking
              and emerging AI technologies to build cohesive visual systems,
              explore creative possibilities and shape meaningful digital
              experiences across consumer brands, e-commerce, enterprise
              products and AI-powered experiences.
            </p>
            <div className="facts rv d3">
              <div>
                <div className="k">Role</div>
                <div className="v">Multidisciplinary Designer</div>
              </div>
              <div>
                <div className="k">Positioning</div>
                <div className="v">
                  Brand &amp; Visual Design · Digital Experiences · Product
                  Design
                </div>
              </div>
              <div>
                <div className="k">Focus</div>
                <div className="v">
                  Brand Systems · E-commerce · Product &amp; UX · AI Workflows
                </div>
              </div>
              <div>
                <div className="k">Education</div>
                <div className="v">
                  BCA · Himalayan University (2018 – 2021)
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: "34px",
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
              className="rv d4"
            >
              <Link className="btn primary" href="/about">
                Full story &amp; biography{" "}
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <a
                className="btn ghost"
                href="/assets/Vedansh-Wandalkar-CV.pdf"
                download="Vedansh-Wandalkar-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV{" "}
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 4v12M6 10l6 6 6-6M4 20h16" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section light"
        id="cv"
        style={{ scrollMarginTop: "24px" }}
      >
        <div className="wrap">
          <div className="work-head">
            <div>
              <div className="eyebrow rv">Curriculum vitae</div>
              <h2 className="h2 rv d1" style={{ marginTop: "18px" }}>
                Six+ years across brand &amp; <em>product.</em>
              </h2>
            </div>
            <a
              className="btn primary rv d2"
              href="/assets/Vedansh-Wandalkar-CV.pdf"
              download="Vedansh-Wandalkar-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV (PDF){" "}
              <svg
                aria-hidden="true"
                focusable="false"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 4v12M6 10l6 6 6-6M4 20h16" />
              </svg>
            </a>
          </div>
          <div className="timeline">
            {CV_TIMELINE.map((item) => (
              <div key={item.yr} className="row rv">
                <div className="yr">{item.yr}</div>
                <div>
                  <h3 className="role">{item.role}</h3>
                  <div className="org">{item.org}</div>
                </div>
                <div className="desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
