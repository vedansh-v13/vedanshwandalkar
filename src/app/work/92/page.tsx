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
  "92 Activewear Case Study — Brand Identity, Campaign & E-commerce Design | Vedansh Wandalkar";
const PAGE_DESCRIPTION =
  "Brand identity system, Air/Dry/Quick performance fabric zone storytelling, high-contrast campaign art direction and 92.zone e-commerce storefront design for 92 Activewear.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/work/92",
  ogImage: "/assets/cine/92-band.webp",
  ogImageAlt:
    "92 Activewear brand identity, high-contrast campaign art direction and 92.zone e-commerce storefront case study",
  ogImageWidth: 2000,
  ogImageHeight: 1667,
  type: "article",
});

export default function Work92Page() {
  return (
    <>
      <JsonLd
        data={[
          getCaseStudySchema({
            name: "92 Activewear — Brand Identity, Campaign & E-commerce Design",
            headline: "Movement as a visual language.",
            description: PAGE_DESCRIPTION,
            path: "/work/92",
            image: "/assets/cine/92-band.webp",
            genre: "Brand & Visual Design",
            keywords: [
              "Brand Identity",
              "Campaign Art Direction",
              "E-commerce Design",
              "Activewear Branding",
              "Visual Merchandising",
              "Shopify Storefront",
            ],
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "92 Activewear", path: "/work/92" },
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
            <span aria-current="page">Case study 02 · 92 Activewear</span>
          </nav>
          <h1 className="h1 rv d1">
            Movement as a <em>visual language.</em>
          </h1>
          <p className="lede rv d2">
            A performance activewear brand built to stand out in a crowded
            athletic category. As Creative Director, I led the brand identity
            and style guidelines, zone-based product storytelling, high-contrast
            campaign art direction, e-commerce photography, launch creatives,
            and the 92.zone digital storefront experience.
          </p>
          <div className="meta rv">
            <div>
              <div className="k">Role</div>
              <div className="v">Creative Director</div>
            </div>
            <div>
              <div className="k">Focus</div>
              <div className="v">
                Brand Identity · Campaign Design · E-commerce
              </div>
            </div>
            <div>
              <div className="k">Deliverables</div>
              <div className="v">
                Brand identity, campaign art direction, e-commerce photography,
                launch creatives &amp; 92.zone storefront
              </div>
            </div>
            <div>
              <div className="k">Platforms</div>
              <div className="v">
                Brand manual · Print &amp; packaging · Desktop &amp; mobile web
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
              src="/assets/cine/92-band.webp"
              alt="92 Activewear high-contrast campaign key visual with athletic stretch and studio colour direction"
              width={2000}
              height={1667}
              fetchPriority="high"
              decoding="async"
            />
            <span className="cap">
              92 Activewear — High-contrast campaign art direction and visual
              identity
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
              Standing out in a category saturated with generic gym wear through
              distinctive visual storytelling and clear product UX.
            </h2>
            <p className="lede rv d1">
              To differentiate 92 Activewear, the visual system needed to do two
              jobs simultaneously: establish an unmistakable, energetic brand
              world across campaign and social channels, and clearly explain
              technical fabric performance across packaging and the e-commerce
              storefront.
            </p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="move">
            <div className="txt">
              <div className="n">Move 01 — Identity &amp; Brand Guide</div>
              <h2 className="h3">A cohesive world, not just a logo.</h2>
              <p>
                The visual identity combines a dark, technical foundation with
                electric lime accents. The 92 monogram, a Space Age + Made Tommy
                typographic pairing, colour rules, and layout grids were
                compiled into a comprehensive brand manual so graphic, apparel,
                and digital assets stay consistent.
              </p>
              <ul>
                <li>Logo system, geometric construction, and clear-space rules</li>
                <li>
                  Typographic hierarchy for garment prints, packaging, and UI
                </li>
                <li>
                  Application standards across stationery, social, and web
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div
                    className="fig r169 doc"
                    style={{ background: "#383838" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/92/bg-01.webp"
                      alt="92 Activewear brand identity style guide cover and layout system"
                      width={1200}
                      height={848}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Brand identity guidelines</b> — comprehensive visual
                    specification manual
                  </div>
                </figure>
              </div>
              <figure>
                <div className="fig r43 contain paper">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/logo.webp"
                    alt="92 Activewear monogram logo in electric lime and monochrome black lockups"
                    width={600}
                    height={801}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>92 monogram &amp; wordmark</b> — electric lime and
                  monochrome lockups
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 top doc"
                  style={{ background: "#383838" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/bg-typo.webp"
                    alt="92 Activewear typography specification pairing Space Age display with Made Tommy"
                    width={1200}
                    height={848}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Typographic hierarchy</b> — Space Age display paired with
                  Made Tommy
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">Move 02 — Product Storytelling</div>
              <h2 className="h3">
                Performance translated into <em>visual zones.</em>
              </h2>
              <p>
                To make garment engineering immediately legible to shoppers,
                fabric technologies were organised into three visual
                zones—Air, Dry, and Quick. Each zone carries a distinct visual
                badge and concise benefit statement carried across hangtags,
                packaging, and digital product pages.
              </p>
              <ul>
                <li>
                  Visual zone system across vests, tees, polos, joggers, and
                  sleeves
                </li>
                <li>
                  Consistent iconography and technical callouts for product
                  education
                </li>
                <li>
                  Unified information hierarchy from physical tags to 92.zone
                </li>
              </ul>
            </div>
            <div className="zones rv">
              <div className="z">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/92/zone-air.webp"
                  alt="92 Activewear Air Zone breathable ventilated knit graphic"
                  width={887}
                  height={1577}
                  loading="lazy"
                  decoding="async"
                />
                <div className="l">
                  <b>Air Zone</b>
                  <span>Breathable, ventilated knit</span>
                </div>
              </div>
              <div className="z">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/92/zone-dry.webp"
                  alt="92 Activewear Dry Zone moisture-wicking fast-dry graphic"
                  width={887}
                  height={1577}
                  loading="lazy"
                  decoding="async"
                />
                <div className="l">
                  <b>Dry Zone</b>
                  <span>Moisture-wicking, fast-dry</span>
                </div>
              </div>
              <div className="z">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/92/zone-quick.webp"
                  alt="92 Activewear Quick Zone compression and recovery graphic"
                  width={887}
                  height={1577}
                  loading="lazy"
                  decoding="async"
                />
                <div className="l">
                  <b>Quick Zone</b>
                  <span>Compression &amp; recovery</span>
                </div>
              </div>
            </div>
          </div>

          <div className="move">
            <div className="txt">
              <div className="n">Move 03 — Campaign &amp; Merchandising</div>
              <h2 className="h3">
                High-contrast art <em>direction.</em>
              </h2>
              <p>
                Campaign visuals paired bold colour-block studio lighting and
                expressive paint-splash key visuals with a clean, consistent
                e-commerce photography system—giving the brand high-impact hero
                imagery alongside clear product views for online retail.
              </p>
              <ul>
                <li>
                  Campaign key visuals and e-commerce photography direction
                </li>
                <li>Motion cut-downs and social media launch formats</li>
                <li>
                  Seasonal and promotional creative templates across channels
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div className="fig r169">
                    <video
                      data-auto
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster="/assets/cine/92-film-poster.webp"
                      preload="metadata"
                      aria-label="92 Activewear campaign film motion direction"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    >
                      <source src="/assets/cine/92-film.mp4" type="video/mp4" />
                    </video>
                  </div>
                  <div className="figcap">
                    <b>Campaign film</b> — motion direction and athletic pacing
                  </div>
                </figure>
              </div>
              <figure>
                <div className="fig r45">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/camp/01.webp"
                    alt="92 Activewear compression wear studio lighting campaign photography"
                    width={1100}
                    height={1650}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Compression series</b> — studio lighting direction
                </div>
              </figure>
              <figure>
                <div className="fig r45">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/camp/07.webp"
                    alt="92 Activewear high-contrast orange and black colour-block campaign portrait"
                    width={1100}
                    height={1650}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Colour-block direction</b> — high-contrast editorial look
                </div>
              </figure>
              <figure>
                <div className="fig r45">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/camp/03.webp"
                    alt="92 Activewear athlete movement study with resistance bands"
                    width={1100}
                    height={1650}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Movement study</b> — active stretch and silhouette testing
                </div>
              </figure>
              <figure>
                <div className="fig r45">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/camp/05.webp"
                    alt="92 Activewear boxing training lookbook photography"
                    width={1100}
                    height={1650}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Training lookbook</b> — performance range in motion
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">Move 04 — Digital &amp; E-commerce</div>
              <h2 className="h3">
                The brand experience on <em>92.zone.</em>
              </h2>
              <p>
                The 92.zone e-commerce storefront translates the brand manual
                directly into a high-clarity shopping experience—structuring
                product discovery across Compression Gear, Active Gear, and
                Champion Essentials, surfacing garment pricing and fit at a
                glance, and optimising mobile product detail pages for quick
                thumb navigation.
              </p>
              <ul>
                <li>
                  Desktop storefront architecture—category hero banners,
                  3-column product listing cards, and clear price hierarchy
                </li>
                <li>
                  Mobile PDP experience—sticky promotional bar, zoomable studio
                  gallery, and thumbnail strip
                </li>
                <li>
                  Coordinated e-commerce studio photography and launch campaign
                  creatives across social and web
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div
                    className="fig r43 doc"
                    style={{ background: "#22201f" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/92/web/desktop-2.webp"
                      alt="92.zone desktop e-commerce storefront showing category splits and 3-column product listing grid"
                      width={1400}
                      height={1094}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>92.zone desktop storefront</b> — category splits
                    (Compression &amp; Active Gear) and 3-column product listing
                    grid
                  </div>
                </figure>
              </div>
              <figure>
                <div
                  className="fig r45 contain"
                  style={{ background: "#1b1819" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/web/mobile.webp"
                    alt="92.zone mobile product detail page interface with multi-angle garment gallery"
                    width={600}
                    height={1148}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Mobile product detail (PDP)</b> — offer banner, header nav
                  &amp; multi-angle garment gallery
                </div>
              </figure>
              <figure>
                <div className="fig r45 top">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/ecom/m03.webp"
                    alt="92 Activewear e-commerce studio merchandising photography"
                    width={825}
                    height={1100}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>E-commerce merchandising</b> — consistent studio
                  photography across the garment range
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 doc"
                  style={{ background: "#7fafc7" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/ad-double.webp"
                    alt="92 Activewear dual-garment promotional campaign layout"
                    width={1600}
                    height={972}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Promotional system</b> — dual-garment campaign layout
                </div>
              </figure>
              <figure>
                <div className="fig r45 doc" style={{ background: "#000000" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/92/social/insta.webp"
                    alt="92 Activewear social media launch announcement creative"
                    width={800}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Social launch creative</b> — high-contrast digital
                  announcement asset
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="wrap">
          <div className="eyebrow rv">Scope &amp; deliverables</div>
          <h2
            className="h2 rv d1"
            style={{ margin: "18px 0 44px", maxWidth: "16ch" }}
          >
            Identity, campaign and storefront in <em>sync.</em>
          </h2>
          <div className="results">
            <div className="cell rv d1">
              <div className="num">01</div>
              <div className="d">
                Brand identity system &amp; style manual across monogram, type,
                and colour
              </div>
            </div>
            <div className="cell rv d2">
              <div className="num">03</div>
              <div className="d">
                Air, Dry &amp; Quick performance fabric zones across tags and
                product pages
              </div>
            </div>
            <div className="cell rv d3">
              <div className="num">360°</div>
              <div className="d">
                Campaign photography, motion film, e-commerce shoots &amp;
                social launch creatives
              </div>
            </div>
            <div className="cell rv d4">
              <div className="num">Web</div>
              <div className="d">
                92.zone e-commerce storefront across desktop listings and mobile
                PDPs
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight dark">
        <div className="wrap">
          <Link className="next rv" href="/work/aerele">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/aerele/stand.webp"
              alt=""
              width={1740}
              height={746}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "center top" }}
            />
            <div className="cap">
              <div className="k">
                Next — Brand &amp; Visual Design · Case study 03
              </div>
              <div className="t">Aerele ↗</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
