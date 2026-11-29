import type { Metadata } from "next";
import Link from "next/link";
import { Aurora } from "@/components/sites/portfolio/aurora";
import { CapabilitiesAccordion } from "@/components/sites/portfolio/capabilities-accordion";
import { ContactSection } from "@/components/sites/portfolio/contact-section";
import { JsonLd } from "@/components/sites/portfolio/json-ld";
import { CV_TIMELINE } from "@/components/sites/portfolio/data";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getProfilePageSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title:
    "About Vedansh Wandalkar — Multidisciplinary Designer, Creative Director & UX Designer",
  description:
    "Multidisciplinary Designer with 6+ years of experience across brand identity, visual systems, e-commerce, digital product UX and AI-assisted design workflows.",
  path: "/about",
  ogImage: "/assets/portrait-plate.webp",
  ogImageAlt: "Portrait of Vedansh Wandalkar, Multidisciplinary Designer",
  ogImageWidth: 488,
  ogImageHeight: 610,
  type: "profile",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          getProfilePageSchema(),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <section className="cs-hero dark">
        <Aurora />
        <div className="wrap grid g5-7" style={{ alignItems: "end" }}>
          <div className="portrait rv" style={{ maxWidth: "460px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/portrait-plate.webp"
              alt="Portrait of Vedansh Wandalkar, Multidisciplinary Designer"
              width={488}
              height={610}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div>
            <nav aria-label="Breadcrumb" className="eyebrow rv">
              <Link href="/">Home</Link>
              <span className="sep" aria-hidden="true">
                ·
              </span>
              <span aria-current="page">
                About · Multidisciplinary Designer
              </span>
            </nav>
            <h1 className="h1 rv d1" style={{ maxWidth: "11ch" }}>
              Connecting brand identity with digital <em>product craft.</em>
            </h1>
          </div>
        </div>
      </section>

      <section
        className="section light"
        style={{ paddingTop: "clamp(48px,6vw,90px)" }}
      >
        <div className="wrap grid g4-8">
          <div>
            <h2 className="eyebrow rv">The story</h2>
          </div>
          <div className="stack-lg">
            <p className="lede rv">
              Multidisciplinary Designer with 6+ years of experience across
              brand identity, visual communication, digital product design and
              AI-assisted workflows. I combine visual craft, product thinking
              and emerging AI technologies to build cohesive visual systems,
              explore creative possibilities and shape meaningful digital
              experiences. Experienced in translating business objectives into
              effective design solutions across consumer brands, e-commerce,
              enterprise products and AI-powered experiences.
            </p>
            <p className="lede rv d1">
              As Creative Director at How Iconic Design Studio, I led brand and
              digital design across six consumer brands—partnering with founders
              from discovery and creative direction through brand identities,
              scalable visual systems, packaging, campaigns and
              conversion-focused Shopify implementations, including ESSDEE, 92
              Activewear, Andrometiq and Aerele.
            </p>
            <p className="lede rv d2">
              In parallel, I have led product and UX design for high-scale
              digital platforms at ScreenRoot, NOCT and Flash Tech—redesigning
              Tata Capital Wealth’s investment journeys, architecting
              MeeroLink’s dual-surface agritech platform across 2,400+ tracked
              farms, and scaling Verizon’s enterprise UCaaS messaging experience
              and 30+ component design system.
            </p>
            <div
              className="facts rv d3"
              style={{ gap: "26px 40px", lineHeight: 1.5 }}
            >
              <div>
                <div className="k">Positioning</div>
                <div className="v" style={{ marginTop: "8px" }}>
                  Multidisciplinary Designer · Brand &amp; Visual Design ·
                  Digital Experiences · Product Design
                </div>
              </div>
              <div>
                <div className="k">Areas of Expertise</div>
                <div className="v" style={{ marginTop: "8px" }}>
                  Brand Identity &amp; Visual Systems · Graphic &amp; Marketing
                  Design · Creative &amp; Art Direction · Product &amp; UX
                  Design · Design Systems &amp; Prototyping · AI-assisted Design
                  Workflows
                </div>
              </div>
              <div>
                <div className="k">Design &amp; Web Tools</div>
                <div className="v" style={{ marginTop: "8px" }}>
                  Figma · Adobe Illustrator · Adobe Photoshop · Shopify ·
                  Webflow
                </div>
              </div>
              <div>
                <div className="k">AI &amp; Creative Technology</div>
                <div className="v" style={{ marginTop: "8px" }}>
                  Claude · ChatGPT · Gemini · Ideogram · Higgsfield · Cursor ·
                  Antigravity
                </div>
              </div>
              <div>
                <div className="k">
                  Selected Brand &amp; Visual Projects (2024–2026)
                </div>
                <div className="v" style={{ marginTop: "8px" }}>
                  ESSDEE · 92 Activewear · Andrometiq · Aerele
                </div>
              </div>
              <div>
                <div className="k">Education</div>
                <div className="v" style={{ marginTop: "8px" }}>
                  Bachelor of Computer Applications (BCA) · Himalayan University
                  (2018 – 2021)
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: "12px",
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
              className="rv d4"
            >
              <a
                className="btn primary"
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
          </div>
        </div>
      </section>

      <section className="section dark">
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
              Bridging visual identity, brand communication, physical packaging,
              and interactive digital products.
            </p>
          </div>
          <CapabilitiesAccordion />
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
