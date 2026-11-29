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
  "Tata Capital Wealth Case Study — Fintech UX & Wealth Management Product Design | Vedansh Wandalkar";
const PAGE_DESCRIPTION =
  "End-to-end UX redesign and design system for Tata Capital Wealth’s HNI investment platform across dual KYC onboarding, portfolio tracking and fund discovery—lifting task success from 81% to 95%.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/work/tata-capital-wealth",
  ogImage: "/assets/tata/design-system.webp",
  ogImageAlt:
    "Tata Capital Wealth mobile investment platform UX redesign and visual design system case study",
  ogImageWidth: 2400,
  ogImageHeight: 911,
  type: "article",
});

export default function WorkTataCapitalWealthPage() {
  return (
    <>
      <JsonLd
        data={[
          getCaseStudySchema({
            name: "Tata Capital Wealth — Fintech UX & Wealth Management Product Design",
            headline: "Designing confidence across the investment journey.",
            description: PAGE_DESCRIPTION,
            path: "/work/tata-capital-wealth",
            image: "/assets/tata/design-system.webp",
            genre: "Product & Digital Design",
            keywords: [
              "Fintech UX Design",
              "Wealth Management App",
              "Product Design",
              "Design System",
              "KYC Onboarding UX",
              "Usability Testing",
            ],
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "Tata Capital Wealth", path: "/work/tata-capital-wealth" },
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
            <Link href="/work#product-work">Product &amp; Digital Design</Link>
            <span className="sep" aria-hidden="true">
              ·
            </span>
            <span aria-current="page">
              Case study 05 · Tata Capital Wealth
            </span>
          </nav>
          <h1 className="h1 rv d1">
            Designing confidence across the <em>investment journey.</em>
          </h1>
          <p className="lede rv d2">
            Tata Capital Wealth is the wealth management division of Tata
            Capital, serving high-net-worth individuals across India with 5M+
            downloads, 600K+ registered users, and a 4.1★ rating. I led the
            end-to-end UX redesign across five connected workflows—self-serve
            onboarding, RM-assisted onboarding, portfolio evaluation, fund
            discovery, and post-investment follow-through—while building a
            unified design system in parallel.
          </p>
          <div className="meta rv">
            <div>
              <div className="k">Role</div>
              <div className="v">UX Designer · ScreenRoot</div>
            </div>
            <div>
              <div className="k">Scope</div>
              <div className="v">
                End-to-end UX &amp; UI redesign, information architecture,
                interaction design, usability testing &amp; design system
              </div>
            </div>
            <div>
              <div className="k">Timeline</div>
              <div className="v">
                Sept 2025 – Apr 2026 · iOS &amp; Android (5M+ downloads)
              </div>
            </div>
            <div>
              <div className="k">Verified Impact</div>
              <div className="v">
                81% → 95% task success · 42% → 22% form abandonment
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
          <div className="bleed video rv">
            <video
              data-auto
              muted
              loop
              playsInline
              preload="none"
              poster="/assets/tata/design-system.webp"
              aria-label="Tata Capital Wealth end-to-end investment mobile app walkthrough"
            >
              <source src="/assets/tata/hero.mp4" type="video/mp4" />
            </video>
            <div className="cap">
              Tata Capital Wealth — End-to-End Investment Experience
            </div>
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
              A platform that grew feature by feature, losing clarity where
              trust mattered most.
            </h2>
            <p className="lede rv d1">
              Over time, new investment products and compliance steps had been
              layered onto the app without a shared experience architecture.
              Investors struggled to complete KYC onboarding, compare funds
              without hitting dead ends, or understand what happened after money
              left their bank account—leading to avoidable drop-offs and heavy
              support calls to Relationship Managers.
            </p>
            <div className="house rv d2">
              <div className="tile core">
                <div>
                  <div className="k">Experience Architecture</div>
                  <div className="n">Five Connected Workflows</div>
                </div>
                <p>
                  Rather than patching screens in isolation, we reframed the
                  product around three questions every investor asks: how do I
                  become an investor, how do I make a confident decision, and
                  how do I stay in control after I invest?
                </p>
              </div>
              <div className="tile">
                <div className="k">Workflow 01–02</div>
                <div className="n">Dual Onboarding</div>
                <div className="s">
                  Self-serve KYC with upfront clarity + RM-assisted pre-fill
                  flow
                </div>
              </div>
              <div className="tile">
                <div className="k">Workflow 03</div>
                <div className="n">Portfolio Overview</div>
                <div className="s">
                  Asset-class breakdown &amp; human Relationship Manager access
                </div>
              </div>
              <div className="tile">
                <div className="k">Workflow 04</div>
                <div className="n">Fund Discovery</div>
                <div className="s">
                  Goal-led filtering, progressive accordions &amp; split
                  One-Time / SIP CTAs
                </div>
              </div>
              <div className="tile">
                <div className="k">Workflow 05</div>
                <div className="n">Lifecycle &amp; RM Sync</div>
                <div className="s">
                  Explicit order stages, recovery-first failure states &amp; RM
                  updates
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
              <div className="n">Move 01 — Becoming an Investor</div>
              <h2 className="h3">
                Two paths into the platform: transparent self-serve and{" "}
                <em>RM-assisted onboarding.</em>
              </h2>
              <p>
                Regulated KYC cannot be skipped, so we redesigned self-serve
                onboarding around three anchors at every step: what is being
                asked, why regulation requires it, and what comes next. For
                high-net-worth clients who prefer white-glove service, we
                introduced an RM-assisted path that shifts data entry from the
                investor to their Relationship Manager—leaving the client to
                simply review, verify via OTP, and approve.
              </p>
              <ul>
                <li>
                  <b>User problem:</b> Investors dropped off mid-KYC when asked
                  for PAN, bank details, and risk profiles without knowing why
                  each step was needed or how many steps remained
                </li>
                <li>
                  <b>Design decision (Self-Serve):</b> Added an upfront document
                  readiness checklist, regulatory rationale microcopy, and
                  persistent stage progress
                </li>
                <li>
                  <b>Design decision (RM-Assisted):</b> Let the Relationship
                  Manager pre-populate application forms from advisory notes so
                  the investor only reviews and approves via OTP—cutting form
                  abandonment from 42% to 22%
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/onboarding-self-1.webp"
                    alt="Tata Capital Wealth self-serve onboarding welcome screen with upfront KYC readiness checklist"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Self-serve onboarding</b> — upfront expectations before KYC
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/onboarding-self-2.webp"
                    alt="Tata Capital Wealth self-serve KYC step progress with regulatory rationale microcopy"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Guided verification</b> — contextual regulatory rationale
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/onboarding-rm-1.webp"
                    alt="Tata Capital Wealth Relationship Manager pre-filled onboarding summary screen"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>RM-assisted flow</b> — Relationship Manager prepares the
                  application
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/onboarding-rm-2.webp"
                    alt="Tata Capital Wealth investor single-screen review and OTP consent verification"
                    width={720}
                    height={1552}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Investor review</b> — single-screen verification &amp;
                  consent
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">Move 02 — Portfolio &amp; Fund Discovery</div>
              <h2 className="h3">
                Elevating human advisory and removing friction from{" "}
                <em>fund evaluation.</em>
              </h2>
              <p>
                In wealth management, trust is anchored in a real person—not a
                generic support bot. We elevated the investor’s dedicated
                Relationship Manager directly onto the portfolio surface while
                demoting automated help. In Fund Discovery, we replaced four
                disjointed horizontal tabs with progressive accordions and split
                the ambiguous “Invest Now” CTA into two explicit actions:
                One-Time and Start SIP.
              </p>
              <ul>
                <li>
                  <b>User problem:</b> Critical fund parameters were buried
                  across four horizontal tabs, and a single “Invest Now” button
                  forced users to choose between lump-sum and SIP late in the
                  checkout funnel
                </li>
                <li>
                  <b>Design decision (Fund Discovery):</b> Replaced fragmented
                  tabs with progressive scannable accordions and intent-based
                  filters, cutting fund search time from 95s to 45s
                </li>
                <li>
                  <b>Design decision (Split CTA):</b> Separated the primary
                  footer into explicit One-Time and Start SIP actions, reducing
                  SIP setup time from 4.5 minutes to 2.5 minutes
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/portfolio-1-top.webp"
                    alt="Tata Capital Wealth portfolio overview wireframe showing multi-asset allocation and Wealth Score"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Portfolio architecture</b> — multi-asset overview &amp;
                  Wealth Score
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/fund-1.webp"
                    alt="Tata Capital Wealth Explore Funds screen with intent-driven investment categories"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Explore Funds</b> — intent-driven categories &amp; return
                  sorting
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/fund-2.webp"
                    alt="Tata Capital Wealth mutual fund filtering by risk appetite, investment horizon and fund house"
                    width={720}
                    height={1282}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Smart filtering</b> — risk appetite, horizon &amp; fund
                  house
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/fund-3-top.webp"
                    alt="Tata Capital Wealth fund detail screen with progressive disclosure accordions and split One-Time and Start SIP buttons"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Fund evaluation</b> — progressive disclosures &amp; split
                  One-Time / SIP CTA
                </div>
              </figure>
            </div>
          </div>

          <div className="move">
            <div className="txt">
              <div className="n">Move 03 — Transactions &amp; RM Updates</div>
              <h2 className="h3">
                Closing the anxiety gap after money <em>leaves the bank.</em>
              </h2>
              <p>
                Mutual fund settlement takes days, and previously the app went
                silent between payment deduction and unit allotment. We mapped
                every order stage—Payment Confirmed, Order Sent to AMC, Units
                Allotted—into a live status tracker, paired with recovery-first
                failed states and an auditable feed for Relationship Manager
                recommendations.
              </p>
              <ul>
                <li>
                  Step-by-step settlement timeline eliminates “where did my
                  money go?” support queries
                </li>
                <li>
                  Failed transactions explain the exact cause and provide a
                  one-tap retry without re-entering order details
                </li>
                <li>
                  Dedicated RM Updates inbox lets investors review and approve
                  advisor-initiated portfolio changes in one place
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/tx-1.webp"
                    alt="Tata Capital Wealth transaction history ledger with status badges"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Transaction ledger</b> — clear status badges across all
                  orders
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/tx-2-top.webp"
                    alt="Tata Capital Wealth live order stage settlement tracker from payment confirmation to unit allotment"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Live settlement tracker</b> — payment to AMC unit allotment
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/rm-update-1-top.webp"
                    alt="Tata Capital Wealth Relationship Manager portfolio recommendation review inbox"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>RM updates</b> — advisor-initiated action items ready for
                  approval
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#141416" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/rm-update-2.webp"
                    alt="Tata Capital Wealth auditable investor approval and confirmation screen"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Auditable consent</b> — transparent confirmation &amp;
                  status history
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">Move 04 — Visual System &amp; Final Craft</div>
              <h2 className="h3">
                A scalable design system built in parallel with{" "}
                <em>product workflows.</em>
              </h2>
              <p>
                To keep five parallel workflows visually coherent, we codified a
                complete visual styleguide anchored in Tata Capital Wealth’s
                burgundy primary palette (#8A1716), warm cream card surfaces,
                Manrope typographic scale, accessible form states, and reusable
                data visualization components.
              </p>
              <ul>
                <li>
                  Semantic colour tokens for portfolio gains, alerts, surface
                  elevation, and multi-asset charts
                </li>
                <li>
                  Manrope type hierarchy tuned for dense financial tables and
                  rupee numerals
                </li>
                <li>
                  Standardised button styles, chips, inputs, sliders, and status
                  indicators ready for engineering handoff
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div
                    className="fig r21 night doc"
                    style={{ background: "#1c1c1e" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/tata/design-system.webp"
                      alt="Tata Capital Wealth visual design styleguide showing burgundy colour tokens, Manrope typography and UI component library"
                      width={2400}
                      height={911}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Visual Design Styleguide</b> — colour tokens, Manrope
                    typography, button hierarchy &amp; UI components
                  </div>
                </figure>
              </div>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#18090b" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/final-01-top.webp"
                    alt="Tata Capital Wealth final high-fidelity Investment Overview dashboard screen"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Investment Overview</b> — high-fidelity portfolio home
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#18090b" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/final-02-top.webp"
                    alt="Tata Capital Wealth high-fidelity Mutual Funds internal and external portfolio consolidation screen"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Mutual Funds</b> — internal &amp; external portfolio
                  consolidation
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#18090b" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/final-03-top.webp"
                    alt="Tata Capital Wealth high-fidelity Explore Funds discovery cards interface"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Fund Discovery</b> — high-clarity comparison cards
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#18090b" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/tata/final-04-top.webp"
                    alt="Tata Capital Wealth high-fidelity Fund Detail charting and dual-action footer interface"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Fund Detail</b> — performance charting &amp; dual-action
                  footer
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="wrap">
          <div className="eyebrow rv">Outcome</div>
          <h2
            className="h2 rv d1"
            style={{ marginTop: "14px", maxWidth: "18ch" }}
          >
            Measurable gains in investor confidence and <em>task speed.</em>
          </h2>
          <div className="results">
            <div className="cell rv d1">
              <div className="num">81% → 95%</div>
              <div className="d">
                <b>Task Success Rate</b> — Measured across end-to-end
                onboarding, portfolio evaluation, and investment flows
              </div>
            </div>
            <div className="cell rv d2">
              <div className="num">42% → 22%</div>
              <div className="d">
                <b>Form Abandonment</b> — Reduction in KYC drop-off after
                introducing the RM-assisted pre-fill workflow
              </div>
            </div>
            <div className="cell rv d3">
              <div className="num">4.5m → 2.5m</div>
              <div className="d">
                <b>SIP Setup Time</b> — Faster recurring investment creation via
                split One-Time and Start SIP actions
              </div>
            </div>
            <div className="cell rv d4">
              <div className="num">95s → 45s</div>
              <div className="d">
                <b>Fund Discovery Time</b> — Faster fund evaluation using
                goal-led filters and progressive accordions
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight dark">
        <div className="wrap">
          <Link className="next rv" href="/work/meerolink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/meerolink/dash-2.webp"
              alt=""
              width={2160}
              height={1437}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "center top" }}
            />
            <div className="cap">
              <div className="k">
                Next — Product &amp; Digital Design · Case study 06
              </div>
              <div className="t">MeeroLink ↗</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
