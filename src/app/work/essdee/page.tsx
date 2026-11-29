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
  "ESSDEE Case Study — Brand Identity, Packaging & Visual Systems | Vedansh Wandalkar";
const PAGE_DESCRIPTION =
  "How Creative Director Vedansh Wandalkar unified ESSDEE’s eight apparel category tiers under one master wordmark, brand guidelines manual, packaging architecture and trade system.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/work/essdee",
  ogImage: "/assets/sd/catalogue-banner.webp",
  ogImageAlt:
    "ESSDEE brand identity, master wordmark, packaging architecture and visual system case study",
  ogImageWidth: 1500,
  ogImageHeight: 1020,
  type: "article",
});

export default function WorkEssdeePage() {
  return (
    <>
      <JsonLd
        data={[
          getCaseStudySchema({
            name: "ESSDEE — Brand Identity, Packaging & Visual Systems",
            headline: "A house of brands, unified by one visual system.",
            description: PAGE_DESCRIPTION,
            path: "/work/essdee",
            image: "/assets/sd/catalogue-banner.webp",
            genre: "Brand & Visual Design",
            keywords: [
              "Brand Identity",
              "Packaging Design",
              "Visual Systems",
              "Brand Architecture",
              "Creative Direction",
              "Apparel Branding",
            ],
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "ESSDEE", path: "/work/essdee" },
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
            <span aria-current="page">Case study 01 · ESSDEE</span>
          </nav>
          <h1 className="h1 rv d1">
            A house of brands, unified by one <em>visual system.</em>
          </h1>
          <p className="lede rv d2">
            An established multi-category apparel house that had grown across
            eight product lines over decades—reimagined as one coherent brand
            ecosystem. As Creative Director, I led the brand identity overhaul,
            visual guidelines, multi-tier packaging architecture, seasonal
            product catalogues, and environmental trade communication.
          </p>
          <div className="meta rv">
            <div>
              <div className="k">Role</div>
              <div className="v">Creative Director</div>
            </div>
            <div>
              <div className="k">Focus</div>
              <div className="v">
                Brand Identity · Packaging · Visual Systems
              </div>
            </div>
            <div>
              <div className="k">Deliverables</div>
              <div className="v">
                Brand guidelines, identity applications, packaging systems,
                product catalogues &amp; campaign collateral
              </div>
            </div>
            <div>
              <div className="k">Coverage</div>
              <div className="v">
                8 category tiers across core, premium, thermal &amp; junior
                lines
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
          <div className="bleed rv" style={{ aspectRatio: "16/9" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/sd/catalogue-banner.webp"
              alt="ESSDEE brand identity and editorial campaign visual system"
              width={1500}
              height={1020}
              fetchPriority="high"
              decoding="async"
              style={{ objectPosition: "center top" }}
            />
            <span className="cap">
              ESSDEE — Master wordmark, stroke emblem and editorial campaign
              system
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
              Strong market recognition, fragmented visuals.
            </h2>
            <p className="lede rv d1">
              Over years of organic expansion, categories had developed
              overlapping visual languages and inconsistent packaging across
              print runs. The design brief was to establish a modern master
              identity and a structured visual system that could scale across
              every product tier while preserving existing brand familiarity.
            </p>
            <div className="grid g2 rv d2" style={{ gap: "28px" }}>
              <div>
                <div className="eyebrow nl" style={{ marginBottom: "10px" }}>
                  Before
                </div>
                <p>
                  A dated badge emblem, overlapping category aesthetics, and
                  packaging layouts that varied from run to run without a shared
                  typographic or colour hierarchy.
                </p>
              </div>
              <div>
                <div className="eyebrow nl" style={{ marginBottom: "10px" }}>
                  The direction
                </div>
                <p>
                  Introduce a bold, contemporary wordmark and stroke emblem,
                  define a clear visual architecture for sub-brands and
                  collections, and document repeatable templates for packaging
                  and catalogues.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="move">
            <div className="txt">
              <div className="n">Move 01 — Identity &amp; Guidelines</div>
              <h2 className="h3">
                From legacy badge to <em>modern mark.</em>
              </h2>
              <p>
                The legacy red-white-blue badge was replaced with a confident
                wordmark and dynamic stroke emblem built to work across garment
                labels, retail boxes, and motion. A comprehensive brand style
                guide documented the brand pillars, tone of voice, colour
                palette, and typographic rules for consistent execution.
              </p>
              <ul>
                <li>Master wordmark, stroke emblem, and 3D motion bumper</li>
                <li>
                  Brand guidelines covering values, voice, colour palette, and
                  typography
                </li>
                <li>
                  Corporate stationery, ID suites, packaging tapes, and branded
                  collateral
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div className="fig r43 contain paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/logo-before.webp"
                    alt="Legacy ESSDEE red-white-blue badge logo before redesign"
                    width={600}
                    height={272}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Before</b> — the legacy badge
                </div>
              </figure>
              <figure>
                <div className="fig r43 contain paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/logo-after.webp"
                    alt="Redesigned ESSDEE contemporary master wordmark and stroke emblem"
                    width={900}
                    height={246}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>After</b> — the new wordmark
                </div>
              </figure>
              <div className="span2">
                <figure>
                  <div
                    className="fig r169 paper doc"
                    style={{ background: "#ffffff" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/sd/system.webp"
                      alt="ESSDEE brand identity specification spread detailing values, tone, colour and typography"
                      width={1200}
                      height={848}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Brand system</b> — values, personality, tone, colour,
                    type
                  </div>
                </figure>
              </div>
              <div className="span2">
                <figure>
                  <div
                    className="fig r169"
                    style={{ background: "#f1f1f1" }}
                  >
                    <video
                      data-auto
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster="/assets/cine/essdee-band.webp"
                      preload="metadata"
                      aria-label="ESSDEE 3D stroke emblem motion bumper"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    >
                      <source
                        src="/assets/cine/essdee-logo.mp4"
                        type="video/mp4"
                      />
                    </video>
                  </div>
                  <div className="figcap">
                    <b>3D motion bumper</b> — the new ESSDEE stroke emblem in
                    motion
                  </div>
                </figure>
              </div>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">Move 02 — Visual Architecture</div>
              <h2 className="h3">
                A clear hierarchy across <em>categories.</em>
              </h2>
              <p>
                The visual architecture organised the product portfolio into
                distinct tiers—from Everyday Essentials and Urban Luxury to
                Seasonal Thermal ranges and Essdee Junior—so each line carries
                its own shelf signal while clearly belonging to the master
                brand.
              </p>
              <ul>
                <li>
                  Visual tiering across core, premium, performance, and kids
                  ranges
                </li>
                <li>
                  Standardised naming and visual coding across product families
                </li>
                <li>
                  Sub-brand lockups and tag systems built on a shared grid
                </li>
              </ul>
            </div>
            <div
              className="light"
              style={{
                borderRadius: "var(--r)",
                padding: "clamp(18px,2.5vw,32px)",
              }}
            >
              <div className="house rv">
                <div className="tile core">
                  <div>
                    <div className="k">Master brand</div>
                    <div className="t">ESSDEE</div>
                  </div>
                  <p>
                    One visual system, one packaging language, and one coherent
                    brand presence shared across every category below.
                  </p>
                </div>
                <div className="tile">
                  <div className="k">Core</div>
                  <div className="t">Everyday Essentials</div>
                  <p>
                    Innerwear and daily basics—clean, high-legibility retail
                    packaging.
                  </p>
                </div>
                <div className="tile">
                  <div className="k">Premium</div>
                  <div className="t">Urban Luxury</div>
                  <p>
                    Elevated everyday tier with refined editorial photography
                    and finish.
                  </p>
                </div>
                <div className="tile">
                  <div className="k">Feature Line</div>
                  <div className="t">Designer Vests</div>
                  <p>
                    Distinctive colour-coded identity and lookbook presentation.
                  </p>
                </div>
                <div className="tile">
                  <div className="k">Seasonal</div>
                  <div className="t">Thermal</div>
                  <p>
                    Flame · Premium · Warmer—visually tiered by warmth and pack
                    format.
                  </p>
                </div>
                <div className="tile">
                  <div className="k">Sub-brand</div>
                  <div className="t">Essdee Junior</div>
                  <p>
                    Kids and babywear with dedicated hangtags, bags, and product
                    sheets.
                  </p>
                </div>
                <div className="tile">
                  <div className="k">Performance</div>
                  <div className="t">MMA Collection</div>
                  <p>
                    Athletic line with high-contrast graphic direction and launch
                    assets.
                  </p>
                </div>
                <div className="tile">
                  <div className="k">Winter</div>
                  <div className="t">Outerwear</div>
                  <p>
                    Insulated jackets supported by dedicated shelf tags and
                    packaging.
                  </p>
                </div>
                <div className="tile">
                  <div className="k">System</div>
                  <div className="t">Visual Standards</div>
                  <p>
                    Shared layout grids and spec templates keeping every SKU
                    consistent.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="move">
            <div className="txt">
              <div className="n">Move 03 — Product Documentation</div>
              <h2 className="h3">
                Structured templates for <em>production.</em>
              </h2>
              <p>
                To keep visual and garment standards aligned from studio to
                factory, structured specification layouts and graphic mapping
                documents were established across adult and junior collections.
              </p>
              <ul>
                <li>
                  Standardised specification headers, trim callouts, and print
                  placement maps
                </li>
                <li>
                  Consistent documentation templates across seasonal cycles
                </li>
                <li>
                  Clear visual handoff connecting graphic design to garment
                  sampling
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div
                    className="fig r43 paper doc"
                    style={{ background: "#fefefe" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/sd/techpack.webp"
                      alt="ESSDEE garment production specification sheet and graphic placement map"
                      width={1200}
                      height={1281}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Product documentation</b> — spec layout and graphic
                    mapping
                  </div>
                </figure>
              </div>
              <figure>
                <div
                  className="fig r43 paper doc"
                  style={{ background: "#ffffff" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/junior.webp"
                    alt="Essdee Junior polo gym vest specification layout header"
                    width={1100}
                    height={778}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Essdee Junior</b> — polo gym vest documentation
                </div>
              </figure>
              <figure>
                <div className="fig r43">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/product.webp"
                    alt="ESSDEE finished garment studio product photography"
                    width={1000}
                    height={1333}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Final product photography</b>
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">Move 04 — Packaging &amp; Catalogues</div>
              <h2 className="h3">
                One shelf language across <em>every pack.</em>
              </h2>
              <p>
                A scalable packaging and print system—spanning retail boxes,
                poly bags, gift boxes, master posters, photo insert cards, and
                seasonal catalogues—brought Urban Luxury and Everyday Essentials
                into a unified visual language for both retail shelves and
                digital listings.
              </p>
              <ul>
                <li>
                  Modular packaging layouts adaptable across categories without
                  redesign
                </li>
                <li>
                  Editorial product catalogues and lookbooks art-directed for
                  retail and trade
                </li>
                <li>
                  “Engineered to Move” verbal and visual signature applied
                  across touchpoints
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div className="fig r45">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/catalogue.webp"
                    alt="ESSDEE Urban Luxury and Everyday Essentials seasonal product catalogue cover"
                    width={1500}
                    height={1941}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Product catalogue</b> — Urban Luxury · Everyday Essentials
                </div>
              </figure>
              <figure>
                <div className="fig r45 contain ivory">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/giftbox.webp"
                    alt="ESSDEE Engineered to Move rigid retail gift box packaging"
                    width={1100}
                    height={1555}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Gift box packaging</b> — Engineered to Move
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night doc"
                  style={{ background: "#000000" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/p-red.webp"
                    alt="ESSDEE Everyday Essentials red ribbed vest retail packaging photography"
                    width={1000}
                    height={1500}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night doc"
                  style={{ background: "#000000" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/p-navy.webp"
                    alt="ESSDEE Everyday Essentials navy ribbed vest retail packaging photography"
                    width={1000}
                    height={1500}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
            </div>
          </div>

          <div className="move">
            <div className="txt">
              <div className="n">Move 05 — Brand Communication</div>
              <h2 className="h3">
                Environmental graphics &amp; <em>trade collateral.</em>
              </h2>
              <p>
                Beyond packaging, the visual identity extended into large-format
                event backdrops, exhibition environments, and seasonal marketing
                communications designed for national and international trade
                showcases.
              </p>
              <ul>
                <li>
                  Stage backdrops, environmental signage, and event collateral
                </li>
                <li>
                  Bilingual trade communication templates and seasonal campaign
                  kits
                </li>
                <li>
                  Custom festive video greetings and partner presentation assets
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div className="fig r169">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/sd/almaty.webp"
                      alt="ESSDEE international trade conference showcase environmental branding"
                      width={1400}
                      height={788}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Trade showcase</b> — international conference visual
                    presence
                  </div>
                </figure>
              </div>
              <figure>
                <div className="fig r169">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/conference.webp"
                    alt="ESSDEE annual conference stage backdrop environmental design"
                    width={1400}
                    height={788}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Conference stage</b> — large-format environmental backdrop
                </div>
              </figure>
              <figure>
                <div className="fig r169">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/sd/backdrop.webp"
                    alt="ESSDEE modular exhibition backdrop graphics"
                    width={1500}
                    height={844}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Exhibition graphics</b> — modular event branding system
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="wrap grid g5-7" style={{ alignItems: "center" }}>
          <div>
            <div className="eyebrow rv">Brand communication</div>
            <h2 className="quote rv d1" style={{ marginTop: "18px" }}>
              Tailored collateral. <em>One unified voice.</em>
            </h2>
          </div>
          <p className="lede rv d2">
            To strengthen partner relationships across regional distribution
            networks, custom festive motion greetings and presentation kits were
            produced for individual partner agencies—demonstrating how a
            well-structured visual system adapts to personal touchpoints without
            losing brand consistency.
          </p>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="eyebrow rv">What the unified system enabled</div>
          <h2
            className="h2 rv d1"
            style={{ margin: "18px 0 22px", maxWidth: "16ch" }}
          >
            A complete brand and packaging <em>system.</em>
          </h2>
          <p
            className="lede rv d2"
            style={{ marginBottom: "44px", maxWidth: "62ch" }}
          >
            Unifying eight product lines under one master visual architecture
            gave production vendors repeatable print specifications, established
            clear price-tier differentiation on retail shelves, and brought
            catalogues, packaging, and international trade exhibitions under a
            single recognisable identity.
          </p>
          <div className="results">
            <div className="cell rv d1">
              <div className="num">01</div>
              <div className="d">
                Master wordmark, stroke emblem &amp; comprehensive brand
                guidelines manual
              </div>
            </div>
            <div className="cell rv d2">
              <div className="num">08</div>
              <div className="d">
                Apparel category tiers unified under one structured visual
                architecture
              </div>
            </div>
            <div className="cell rv d3">
              <div className="num">360°</div>
              <div className="d">
                Production-ready packaging kits across rigid boxes, pouches,
                tags &amp; inserts
              </div>
            </div>
            <div className="cell rv d4">
              <div className="num">Print</div>
              <div className="d">
                Seasonal product catalogues, partner collateral &amp;
                large-format trade environments
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight dark">
        <div className="wrap">
          <Link className="next rv" href="/work/92">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/cine/92-band.webp"
              alt=""
              width={2000}
              height={1667}
              loading="lazy"
              decoding="async"
            />
            <div className="cap">
              <div className="k">
                Next — Brand &amp; Visual Design · Case study 02
              </div>
              <div className="t">92 Activewear ↗</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
