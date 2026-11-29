import type { Metadata } from "next";
import Link from "next/link";
import { Aurora } from "@/components/sites/portfolio/aurora";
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

const DESIGN_PRINCIPLES = [
  {
    num: "01",
    title: "Curiosity comes first.",
    body: "I like asking questions, exploring different perspectives and understanding the problem before deciding what the solution should look like.",
  },
  {
    num: "02",
    title: "Good ideas need good execution.",
    body: "A strong concept is only the beginning. The details, craft and consistency are what make it work in the real world.",
  },
  {
    num: "03",
    title: "There's always room to experiment.",
    body: "I'm interested in new tools, emerging technologies and different ways of working. I enjoy exploring them while keeping the human perspective at the centre.",
  },
];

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
        <div className="wrap grid g5-7" style={{ alignItems: "center" }}>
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
              <span aria-current="page">About</span>
            </nav>
            <h1 className="h1 rv d1" style={{ maxWidth: "12ch" }}>
              A little about the person behind the <em>work.</em>
            </h1>
            <p className="lede rv d2" style={{ marginTop: "24px" }}>
              I&apos;m Vedansh. My journey through design hasn&apos;t been a
              straight line. I&apos;ve moved between independent projects,
              creative studios and product teams, each bringing a different
              perspective to how I think and work.
            </p>
            <p className="lede rv d3" style={{ marginTop: "16px" }}>
              I&apos;ve worked with different kinds of people, businesses and
              problems. Somewhere along the way, I realised that I enjoy the
              variety just as much as the process of figuring things out.
            </p>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="wrap grid g4-8">
          <div>
            <div className="eyebrow rv">My journey</div>
            <h2
              className="h2 rv d1"
              style={{ marginTop: "18px", maxWidth: "13ch" }}
            >
              A few different worlds, one evolving <em>practice.</em>
            </h2>
          </div>
          <div className="stack-lg">
            <p className="lede rv">
              I started out working on independent projects, learning by doing
              and figuring things out along the way. That eventually took me
              into creative studios, where I explored branding, visual identity
              and art direction.
            </p>
            <p className="lede rv d1">
              Later, working with product teams introduced me to a different
              side of design: understanding users, solving complex problems and
              thinking about how things work beyond how they look.
            </p>
            <p className="lede rv d2">
              Today, I draw from both worlds. My experience spans consumer
              brands, enterprise products, e-commerce and digital platforms. I
              enjoy moving between the big picture and the details that bring an
              idea together.
            </p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="eyebrow rv">How I see design</div>
          <h2
            className="h2 rv d1"
            style={{ margin: "18px 0 36px", maxWidth: "16ch" }}
          >
            Three principles that guide how I <em>work.</em>
          </h2>
          <div className="quotes">
            {DESIGN_PRINCIPLES.map((item, idx) => (
              <div
                key={item.num}
                className={`q rv${idx > 0 ? ` d${idx}` : ""}`}
                style={{ minHeight: "auto", gap: "16px" }}
              >
                <div
                  className="eyebrow nl"
                  style={{ color: "var(--brass-2)", letterSpacing: ".18em" }}
                >
                  {item.num} — Principle
                </div>
                <h3
                  className="h4"
                  style={{ fontSize: "clamp(22px, 2vw, 27px)" }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: "15.5px",
                    lineHeight: 1.6,
                    color: "var(--ink-2)",
                  }}
                >
                  {item.body}
                </p>
              </div>
            ))}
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

      <section className="section tight dark">
        <div className="wrap">
          <div className="eyebrow rv">Tools &amp; workflows</div>
          <h2
            className="h2 rv d1"
            style={{ marginTop: "18px", maxWidth: "16ch" }}
          >
            What I use day to <em>day.</em>
          </h2>
          <div
            className="facts rv d2"
            style={{ gap: "24px 40px", lineHeight: 1.5 }}
          >
            <div>
              <div className="k">Disciplines</div>
              <div className="v" style={{ marginTop: "8px" }}>
                Brand Identity &amp; Visual Systems · Graphic &amp; Marketing
                Design · Creative &amp; Art Direction · Product &amp; UX Design
                · Design Systems &amp; Prototyping · AI-assisted Workflows
              </div>
            </div>
            <div>
              <div className="k">Design &amp; Web Tools</div>
              <div className="v" style={{ marginTop: "8px" }}>
                Figma · Adobe Illustrator · Adobe Photoshop · Shopify · Webflow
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
              <div className="k">Education</div>
              <div className="v" style={{ marginTop: "8px" }}>
                Bachelor of Computer Applications (BCA) · Himalayan University
                (2018 – 2021)
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
