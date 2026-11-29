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
  "Aerele Case Study — Corporate Identity & Visual Systems | Vedansh Wandalkar";
const PAGE_DESCRIPTION =
  "Corporate brand identity for ERPNext engineering firm Aerele: architectural monogram construction, 6.02:1 contrast-tested patina colour system, 28-page brand manual and Frappeverse exhibition graphics.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/work/aerele",
  ogImage: "/assets/aerele/stand.webp",
  ogImageAlt:
    "Aerele corporate identity, 28-page brand manual and Frappeverse exhibition graphics case study",
  ogImageWidth: 1740,
  ogImageHeight: 746,
  type: "article",
});

export default function WorkAerelePage() {
  return (
    <>
      <JsonLd
        data={[
          getCaseStudySchema({
            name: "Aerele — Corporate Identity & Visual Systems",
            headline: "Engineering rigour made visible.",
            description: PAGE_DESCRIPTION,
            path: "/work/aerele",
            image: "/assets/aerele/stand.webp",
            genre: "Brand & Visual Design",
            keywords: [
              "Corporate Identity",
              "Visual Systems",
              "Brand Guidelines",
              "Logo Construction",
              "Exhibition Design",
              "Typography",
            ],
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "Aerele", path: "/work/aerele" },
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
            <span aria-current="page">Case study 03 · Aerele</span>
          </nav>
          <h1 className="h1 rv d1">
            Engineering rigour made <em>visible.</em>
          </h1>
          <p className="lede rv d2">
            Aerele is an enterprise engineering team and core ERPNext
            contributor with deep technical credibility across the Frappe
            ecosystem. As Creative Director, I led the corporate identity
            system—spanning geometric mark construction, architectural motif,
            contrast-tested colour and typography systems, a 28-page brand
            specification manual, corporate stationery, and large-format
            exhibition graphics.
          </p>
          <div className="meta rv">
            <div>
              <div className="k">Role</div>
              <div className="v">Creative Director</div>
            </div>
            <div>
              <div className="k">Focus</div>
              <div className="v">Corporate Identity · Visual Systems</div>
            </div>
            <div>
              <div className="k">Deliverables</div>
              <div className="v">
                Brand identity, typography, colour systems, brand manual,
                stationery &amp; exhibition graphics
              </div>
            </div>
            <div>
              <div className="k">System</div>
              <div className="v">
                28-page manual · 80 logo assets · 6 large-format exhibition
                prints
              </div>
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
            style={{ aspectRatio: "21/9", background: "#131516" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/aerele/lockup.webp"
              alt="Aerele master corporate lockup featuring architectural A monogram and Mustica Pro wordmark"
              width={1400}
              height={560}
              fetchPriority="high"
              decoding="async"
              style={{ objectFit: "contain", padding: "8%" }}
            />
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
              Designing an identity grounded in verifiable proportion rather
              than exaggeration.
            </h2>
            <p className="lede rv d1">
              For an engineering firm trusted for technical precision, every
              element of the identity needed to hold up to scrutiny. The visual
              language avoids ornamental claims in favour of measured geometry,
              verified contrast ratios, and a tokenised colour palette that
              updates cleanly across print and digital assets.
            </p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="move">
            <div className="txt">
              <div className="n">Move 01 — The Mark &amp; Motif</div>
              <h2 className="h3">
                Architectural form reduced to pure <em>proportion.</em>
              </h2>
              <p>
                The ‘A’ monogram distils the stepped vimana profile of
                Brihadeeswarar architecture into a balanced geometric form, with
                an inner counter repeating the tower silhouette and a base curve
                derived from stone moulding proportions. An accompanying
                bead-course repeating tile provides a subtle architectural
                texture across surfaces.
              </p>
              <ul>
                <li>
                  Geometric mark construction with precise vertical midpoint
                  alignment
                </li>
                <li>
                  Clear-space, minimum scale, and baseline lockup rules for
                  technical layouts
                </li>
                <li>
                  Modular 46 × 148 bead-course surface pattern for print and
                  environmental backdrops
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r45 night doc"
                  style={{ background: "#f4f6f8" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/aerele/mark-gold.webp"
                    alt="Aerele A monogram in gold showing vimana silhouette, inner counter and base arch"
                    width={1001}
                    height={890}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>The A mark</b> — vimana silhouette, counter, and base arch
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night doc"
                  style={{ background: "#151718" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/aerele/construction.webp"
                    alt="Aerele monogram geometric construction and proportion grid"
                    width={850}
                    height={780}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Geometric construction</b> — measured proportion grid
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 night doc"
                  style={{ background: "#151718" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/aerele/rejected.webp"
                    alt="Aerele early motif explorations comparing figural and abstract forms"
                    width={2000}
                    height={1124}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Early explorations</b> — testing figural vs. abstract
                  motifs
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 night doc"
                  style={{ background: "#151718" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/aerele/bead-course.webp"
                    alt="Aerele 46 by 148 bead-course repeating architectural tile pattern"
                    width={2000}
                    height={1124}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>The bead-course motif</b> — repeating architectural tile
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">Move 02 — Typography &amp; Colour System</div>
              <h2 className="h3">
                Contrast-tested colour and pragmatic <em>typography.</em>
              </h2>
              <p>
                Comparing terracotta against bronze-patina teal showed patina
                delivered superior legibility (6.02:1 contrast ratio vs.
                5.32:1). Every neutral in the system was harmonised to patina’s
                hue with controlled lightness steps. Mustica Pro anchors the
                wordmark and display headers, paired with a universally
                supported body face so client proposals never break across
                devices.
              </p>
              <ul>
                <li>
                  Dual-surface accent tokens calibrated for light paper and dark
                  digital grounds
                </li>
                <li>
                  Mustica Pro wordmark and display system paired with resilient
                  document typography
                </li>
                <li>
                  28-page brand specification manual documenting every rule
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div className="fig r21 night contain">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/aerele/pivot.webp"
                      alt="Aerele colour system comparison between terracotta exploration and bronze-patina teal"
                      width={945}
                      height={287}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Colour evaluation</b> — terracotta exploration vs. final
                    bronze-patina system
                  </div>
                </figure>
              </div>
              <figure>
                <div
                  className="fig r43 paper doc"
                  style={{ background: "#f4f6f8" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/aerele/type.webp"
                    alt="Aerele typography study showing Mustica Pro wordmark and typographic hierarchy"
                    width={2000}
                    height={1124}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Typography study</b> — wordmark and hierarchy testing
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 night doc"
                  style={{ background: "#181b1c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/aerele/manual.webp"
                    alt="Aerele 28-page corporate brand guidelines specification manual"
                    width={2000}
                    height={1124}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Brand guidelines</b> — 28-page specification manual
                </div>
              </figure>
            </div>
          </div>

          <div className="move">
            <div className="txt">
              <div className="n">Move 03 — Stationery &amp; Exhibition</div>
              <h2 className="h3">
                Parametric assets from print to <em>exhibition walls.</em>
              </h2>
              <p>
                All 80 logo files, stationery templates, and large-format
                exhibition graphics were tied to a shared colour token script,
                allowing palette updates without manual retouching or contrast
                regressions. For Frappeverse, three exhibition walls, table
                graphics, and product backdrops were scaled 1:1 in millimetres
                for clear readability across the hall.
              </p>
              <ul>
                <li>
                  Token-driven colour architecture across 80 exported logo files
                </li>
                <li>
                  Large-format Frappeverse exhibition booth designed for 3-metre
                  viewing distance
                </li>
                <li>
                  Corporate letterhead, business cards, web header, and digital
                  product tiles
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div
                    className="fig r169 night doc"
                    style={{ background: "#1a1c20" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/aerele/stand.webp"
                      alt="Aerele Frappeverse exhibition stand and large-format booth backdrop graphics"
                      width={1740}
                      height={746}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Frappeverse exhibition</b> — large-format booth and
                    backdrop graphics
                  </div>
                </figure>
              </div>
              <figure>
                <div className="fig r43 doc" style={{ background: "#e8ebea" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/aerele/letterhead.webp"
                    alt="Aerele corporate stationery and letterhead design system"
                    width={2000}
                    height={1124}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Stationery</b> — corporate letterhead system
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 night doc"
                  style={{ background: "#151718" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/aerele/applications.webp"
                    alt="Aerele business cards and digital app icon applications"
                    width={1880}
                    height={650}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Identity applications</b> — business cards and digital icon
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
            A corporate identity engineered for <em>consistency.</em>
          </h2>
          <div className="results">
            <div className="cell rv d1">
              <div className="num">28</div>
              <div className="d">
                <b>Page Brand Manual</b> — Comprehensive specification covering
                mark geometry, clear-space, colour tokens, and typography
              </div>
            </div>
            <div className="cell rv d2">
              <div className="num">80</div>
              <div className="d">
                <b>Production Logo Assets</b> — Exported master files across
                five tokenised colourways for print, web, and dark surfaces
              </div>
            </div>
            <div className="cell rv d3">
              <div className="num">6.02:1</div>
              <div className="d">
                <b>6.02:1 Contrast Ratio</b> — Bronze-patina primary accent
                tested against light paper and dark digital backgrounds
              </div>
            </div>
            <div className="cell rv d4">
              <div className="num">06</div>
              <div className="d">
                <b>Exhibition &amp; Print Suite</b> — Large-format Frappeverse
                booth walls, backdrops, and corporate stationery templates
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight dark">
        <div className="wrap">
          <Link className="next rv" href="/work/andrometiq">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/andrometiq/guide-cover-banner.webp"
              alt=""
              width={1000}
              height={470}
              loading="lazy"
              decoding="async"
            />
            <div className="cap">
              <div className="k">
                Next — Brand &amp; Visual Design · Case study 04
              </div>
              <div className="t">Andrometiq ↗</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
