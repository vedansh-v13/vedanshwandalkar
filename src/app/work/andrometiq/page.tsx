import type { Metadata } from "next";
import Link from "next/link";
import { Aurora } from "@/components/sites/portfolio/aurora";
import { JsonLd } from "@/components/sites/portfolio/json-ld";
import {
  buildPageMetadata,
  getBreadcrumbSchema,
  getCaseStudySchema,
} from "@/lib/seo";

const PAGE_TITLE =
  "Andrometiq Case Study — Brand Identity, Naming & Visual Communication | Vedansh Wandalkar";
const PAGE_DESCRIPTION =
  "End-to-end rebrand for enterprise transformation consultancy Andrometiq: coined naming, dual-geometry Galaxy Chakra mark, C-suite verbal identity matrix and v2.0 Brand Guidelines Manual.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/work/andrometiq",
  ogImage: "/assets/andrometiq/guide-cover-banner.webp",
  ogImageAlt:
    "Andrometiq brand identity, Galaxy Chakra symbol and v2.0 strategic specification manual case study",
  ogImageWidth: 1000,
  ogImageHeight: 470,
  type: "article",
});

export default function WorkAndrometiqPage() {
  return (
    <>
      <JsonLd
        data={[
          getCaseStudySchema({
            name: "Andrometiq — Brand Identity, Naming & Visual Communication",
            headline: "Enabling your highest potential.",
            description: PAGE_DESCRIPTION,
            path: "/work/andrometiq",
            image: "/assets/andrometiq/guide-cover-banner.webp",
            genre: "Brand & Visual Design",
            keywords: [
              "Brand Identity",
              "Naming & Positioning",
              "Visual Communication",
              "Verbal Identity",
              "Brand Guidelines",
              "Corporate Stationery",
            ],
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "Andrometiq", path: "/work/andrometiq" },
          ]),
        ]}
      />
      <section className="cs-hero dark">
        <Aurora />
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="eyebrow rv">
            <Link href="/work">Work</Link>
            <span className="sep" aria-hidden="true">
              ·
            </span>
            <Link href="/work#brand-work">Brand &amp; Visual Design</Link>
            <span className="sep" aria-hidden="true">
              ·
            </span>
            <span aria-current="page">Case study 04 · Andrometiq</span>
          </nav>
          <h1 className="h1 rv d1">
            Enabling your highest <em>potential.</em>
          </h1>
          <p className="lede rv d2">
            A consulting and enterprise transformation firm built on strategic
            clarity and sovereign capability. As Creative Director, I led the
            rebrand from naming and conceptual symbolism through geometric mark
            construction, executive verbal identity, typographic and colour
            systems, and the Version 2.0 Brand Guidelines &amp; Strategic
            Specification Manual.
          </p>
          <div className="meta rv">
            <div>
              <div className="k">Role</div>
              <div className="v">Creative Director</div>
            </div>
            <div>
              <div className="k">Focus</div>
              <div className="v">
                Brand Identity · Visual Communication
              </div>
            </div>
            <div>
              <div className="k">Deliverables</div>
              <div className="v">
                Naming, visual identity, logo system, typography, verbal
                identity &amp; brand guidelines
              </div>
            </div>
            <div>
              <div className="k">Sector</div>
              <div className="v">Consulting · Enterprise Transformation</div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="dark"
        style={{ paddingBottom: "clamp(40px,5vw,70px)" }}
      >
        <div className="wrap">
          <div
            className="bleed rv"
            style={{ aspectRatio: "21/9", background: "#14181b" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/andrometiq/guide-cover-banner.webp"
              alt="Andrometiq brand identity lockup pairing the Galaxy Chakra symbol with dual-tone wordmark"
              width={1000}
              height={470}
              fetchPriority="high"
              decoding="async"
              style={{ objectFit: "cover" }}
            />
            <span className="cap">
              Andrometiq — Brand Identity System &amp; Strategic Positioning
            </span>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="wrap grid g4-8">
          <div>
            <div className="eyebrow rv">The challenge</div>
          </div>
          <div className="stack-lg">
            <h2 className="h2 rv">
              Unifying proven consulting and engineering delivery under a
              sovereign brand identity.
            </h2>
            <p className="lede rv d1">
              Andrometiq serves enterprise leaders, mid-market industries, and
              founders who need strategic consulting paired with open-framework
              engineering execution. The brand needed a name, symbol, and verbal
              architecture that avoided generic consultancy jargon and spoke
              directly to the executives who sign off on transformation
              engagements.
            </p>
            <div className="house rv d2">
              <div className="tile core">
                <div>
                  <div className="k">Brand Architecture</div>
                  <div className="n">Four Pillars of the Identity System</div>
                </div>
                <p>
                  Every layer of the identity—from the coined name and dual
                  geometry of the symbol to the C-suite messaging matrix—was
                  codified into a single strategic specification manual.
                </p>
              </div>
              <div className="tile">
                <div className="k">Pillar 01 · Naming</div>
                <div className="n">Andromeda + Meta + IQ</div>
                <div className="s">
                  Expansive scale, structural transformation, and applied
                  intelligence
                </div>
              </div>
              <div className="tile">
                <div className="k">Pillar 02 · Symbol</div>
                <div className="n">The Galaxy Chakra</div>
                <div className="s">
                  Curved slate shields for stability paired with sharp teal
                  blades for focus
                </div>
              </div>
              <div className="tile">
                <div className="k">Pillar 03 · Verbal</div>
                <div className="n">Executive Matrix</div>
                <div className="s">
                  Tailored messaging rules for The CFO, The CMO, and The Founder
                </div>
              </div>
              <div className="tile">
                <div className="k">Pillar 04 · System</div>
                <div className="n">v2.0 Brand Manual</div>
                <div className="s">
                  Typography, slate-teal colour tokens, and 600gsm stationery
                  suite
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="move">
            <div className="txt">
              <div className="n">Move 01 — Naming &amp; Strategic Symbolism</div>
              <h2 className="h3">
                Where a galaxy meets a <em>chakra.</em>
              </h2>
              <p>
                The coined name fuses Andromeda, Meta, and IQ—highlighting
                macro-level vision, structural transformation, and sharp
                execution. The primary icon draws on the organic mathematical
                spiral of the Andromeda Galaxy and the strategic precision of
                the Sudarshan Chakra. Curved slate shields hold the outer form
                (stability and structure), while sharp teal blades drive inward
                toward a calm negative-space core representing potential waiting
                to be released.
              </p>
              <ul>
                <li>
                  <b>Vision</b> — seeing the macro-level organisational picture
                  across systems
                </li>
                <li>
                  <b>Precision</b> — executing micro-level implementation with
                  measurable accuracy
                </li>
                <li>
                  <b>Obstacle Removal</b> — systematically dismantling barriers
                  that stand in the way of growth
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r43 night contain"
                  style={{ background: "#14181b" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/andrometiq/icon.webp"
                    alt="Andrometiq primary Galaxy Chakra icon combining curved slate shields and inward teal blades"
                    width={600}
                    height={596}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>The Galaxy Chakra</b> — curved slate shields and inward
                  teal blades
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 paper doc"
                  style={{ background: "#ffffff" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/andrometiq/story.webp"
                    alt="Andrometiq brand manual spread explaining strategic symbolism of Vision, Precision and Obstacle Removal"
                    width={1100}
                    height={778}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>01 · Strategic Symbolism</b> — encoding Vision, Precision
                  &amp; Obstacle Removal
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">
                Move 02 — Verbal Identity &amp; Audience Matrix
              </div>
              <h2 className="h3">
                Write for the person who <em>signs off.</em>
              </h2>
              <p>
                In enterprise consulting, the person evaluating a deck is rarely
                the end user of a single tool—it is the CFO, the CMO, or the
                Founder. We authored an explicit verbal identity framework inside
                the brand manual defining what each decision-maker cares about,
                what proof points to lead with, and what consultancy clichés to
                avoid.
              </p>
              <ul>
                <li>
                  <b>The CFO (Buyer)</b> — lead with measurable ROI, data
                  ownership, and zero vendor lock-in; avoid vague
                  “transformation” hype without figures
                </li>
                <li>
                  <b>The CMO (Buyer)</b> — lead with clarity of story, speed to
                  market, and integrated brand-to-build capability; avoid
                  back-office technical jargon
                </li>
                <li>
                  <b>The Founder (Champion)</b> — anchor in proven track record
                  and end-to-end partnership flexing across business stages
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div
                    className="fig r169 paper doc"
                    style={{ background: "#ffffff" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/andrometiq/personas.webp"
                      alt="Andrometiq brand manual spread showing executive messaging matrix for The CFO, The CMO and The Founder"
                      width={1100}
                      height={778}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>04 · Audience &amp; Messaging</b> — decision-maker matrix
                    for The CFO, The CMO, and The Founder
                  </div>
                </figure>
              </div>
            </div>
          </div>

          <div className="move">
            <div className="txt">
              <div className="n">
                Move 03 — Typography, Colour &amp; Brand Manual
              </div>
              <h2 className="h3">
                A restrained editorial system built for{" "}
                <em>executive trust.</em>
              </h2>
              <p>
                The visual system pairs a clean geometric sans-serif wordmark
                (highlighting the “iq” suffix in sovereign teal) with deep
                charcoal cover surfaces, crisp white specification layouts, and
                tactile print applications. The Version 2.0 Brand Guidelines &amp;
                Strategic Specification Manual documents logo clear-space,
                colour hierarchy, verbal rules, and physical stationery
                standards.
              </p>
              <ul>
                <li>
                  Dual-tone wordmark system pairing light slate-silver with
                  sovereign teal accent
                </li>
                <li>
                  Version 2.0 Brand Guidelines &amp; Strategic Specification
                  Manual governing visual and verbal execution
                </li>
                <li>
                  Corporate letterhead and stationery suite with watermarked
                  motif and top/bottom teal framing bars
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div className="fig r43 doc" style={{ background: "#191d20" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/andrometiq/guide-cover.webp"
                    alt="Andrometiq Version 2.0 Brand Guidelines and Strategic Specification Manual cover"
                    width={1000}
                    height={708}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Brand Guidelines v2.0</b> — Strategic Specification Manual
                  (Rebrand Edition)
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 paper top doc"
                  style={{ background: "#fefefe" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/andrometiq/paper.webp"
                    alt="Andrometiq corporate letterhead design with geometric watermark and teal framing bars"
                    width={1200}
                    height={1697}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Corporate stationery</b> — letterhead system with subtle
                  geometric watermark
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="wrap">
          <div className="eyebrow rv">Deliverables summary</div>
          <h2
            className="h2 rv d1"
            style={{ margin: "18px 0 44px", maxWidth: "18ch" }}
          >
            Naming, symbolism and executive messaging in <em>one manual.</em>
          </h2>
          <div className="results">
            <div className="cell rv d1">
              <div className="num">01</div>
              <div className="d">
                <b>Naming &amp; Positioning</b> — Coined Andrometiq (Andromeda +
                Meta + IQ) with sovereign consulting positioning
              </div>
            </div>
            <div className="cell rv d2">
              <div className="num">02</div>
              <div className="d">
                <b>Dual-Geometry Mark</b> — Galaxy spiral &amp; Sudarshan Chakra
                icon system with slate shields and teal blades
              </div>
            </div>
            <div className="cell rv d3">
              <div className="num">03</div>
              <div className="d">
                <b>C-Suite Verbal Matrix</b> — Decision-maker messaging
                playbooks tailored for CFOs, CMOs, and Founders
              </div>
            </div>
            <div className="cell rv d4">
              <div className="num">v2.0</div>
              <div className="d">
                <b>Specification Manual</b> — Complete brand guidelines and
                corporate stationery system
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight dark">
        <div className="wrap">
          <Link className="next rv" href="/work#brand-work">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/sd/catalogue-banner.webp"
              alt=""
              width={1500}
              height={1020}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "center top" }}
            />
            <div className="cap">
              <div className="k">
                Completed Brand &amp; Visual Design Sequence
              </div>
              <div className="t">Back to Brand &amp; Visual Design ↗</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
