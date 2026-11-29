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
  "MeeroLink Case Study — Agritech UX, Mobile Product & Operations Dashboard Design | Vedansh Wandalkar";
const PAGE_DESCRIPTION =
  "Dual-surface agritech UX design connecting a vernacular Android farmer app and web operations dashboard across 2,400+ tracked farms, achieving 94% adoption and 1-day triage turnaround.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/work/meerolink",
  ogImage: "/assets/meerolink/dash-2.webp",
  ogImageAlt:
    "MeeroLink dual-surface agritech farmer Android app and web operations dashboard case study",
  ogImageWidth: 2160,
  ogImageHeight: 1437,
  type: "article",
});

export default function WorkMeeroLinkPage() {
  return (
    <>
      <JsonLd
        data={[
          getCaseStudySchema({
            name: "MeeroLink — Agritech UX, Mobile Product & Operations Dashboard Design",
            headline: "One platform. Two realities.",
            description: PAGE_DESCRIPTION,
            path: "/work/meerolink",
            image: "/assets/meerolink/dash-2.webp",
            genre: "Product & Digital Design",
            keywords: [
              "AgriTech UX Design",
              "Mobile App Design",
              "Operations Dashboard UX",
              "Vernacular Interface Design",
              "Design System",
              "Field Research",
            ],
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "MeeroLink", path: "/work/meerolink" },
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
            <span aria-current="page">Case study 06 · MeeroLink</span>
          </nav>
          <h1 className="h1 rv d1">
            One platform. <em>Two realities.</em>
          </h1>
          <p className="lede rv d2">
            MeeroLink is an agritech platform coordinating agronomists, 53+
            field agents, and farmers across 2,400+ tracked farms. I led
            end-to-end UX and UI design across both product surfaces—a
            vernacular Android app for farmers in the field and a web operations
            dashboard for agronomy coordinators—unified by one shared data model
            and design system.
          </p>
          <div className="meta rv">
            <div>
              <div className="k">Role</div>
              <div className="v">UX Designer · ScreenRoot</div>
            </div>
            <div>
              <div className="k">Scope</div>
              <div className="v">
                Product strategy, end-to-end UX &amp; UI across mobile and web,
                shared design system &amp; field research
              </div>
            </div>
            <div>
              <div className="k">Timeline</div>
              <div className="v">
                Sept 2025 – Apr 2026 · Web &amp; Android (53+ field agents)
              </div>
            </div>
            <div>
              <div className="k">Verified Impact</div>
              <div className="v">
                94% dashboard adoption · 6 days → 1 day triage time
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
              poster="/assets/meerolink/dash-2.webp"
              aria-label="MeeroLink dual-surface agritech operations platform walkthrough"
            >
              <source src="/assets/meerolink/hero.mp4" type="video/mp4" />
            </video>
            <div className="cap">
              MeeroLink — Dual-Surface AgriTech Operations Platform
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
              Designing one data model for two users with opposite relationships
              to technology and urgency.
            </h2>
            <p className="lede rv d1">
              Before MeeroLink, sensor readings, drone scans, soil lab reports,
              and crop advisories lived across disconnected spreadsheets and
              WhatsApp groups. It took an average of six days for a soil or
              pest anomaly to reach the farmer as an actionable instruction. We
              needed a single platform that felt effortless to a farmer in
              bright sunlight and comprehensive to an agronomist triaging
              thousands of acres.
            </p>
            <div className="house rv d2">
              <div className="tile core">
                <div>
                  <div className="k">System Architecture</div>
                  <div className="n">Symmetric Data, Asymmetric UX</div>
                </div>
                <p>
                  Every farm event—soil moisture reading, multispectral scan, or
                  agronomist advisory—renders differently depending on who is
                  looking: a plain-language action card on mobile, or a
                  filterable regional cohort row on web.
                </p>
              </div>
              <div className="tile">
                <div className="k">Surface 01</div>
                <div className="n">Farmer Android App</div>
                <div className="s">
                  Vernacular onboarding (English, Marathi, Hindi) &amp; daily
                  farm vitals
                </div>
              </div>
              <div className="tile">
                <div className="k">Surface 02</div>
                <div className="n">Farm Health Card</div>
                <div className="s">
                  Shared diagnostic model bridging farmer vitals and agronomist
                  telemetry
                </div>
              </div>
              <div className="tile">
                <div className="k">Surface 03</div>
                <div className="n">Ops Web Dashboard</div>
                <div className="s">
                  Fleet triage across Soil Moisture, Multispectral Imaging &amp;
                  Advisory
                </div>
              </div>
              <div className="tile">
                <div className="k">Surface 04</div>
                <div className="n">MeeTag Traceability</div>
                <div className="s">
                  QR-linked batch tracking from farm plot to post-harvest bag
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
              <div className="n">
                Move 01 — Farmer Mobile App &amp; The Health Card
              </div>
              <h2 className="h3">
                Translating raw agronomy telemetry into a{" "}
                <em>Health Report Card.</em>
              </h2>
              <p>
                Unlike operations coordinators who monitor thousands of plots on
                wide desktop monitors, a farmer opening the Android app in
                bright sunlight only wants to answer one question: “How is my
                farm today, and what must I do next?” Borrowing the familiar
                visual literacy of a medical lab report card, we designed the
                <b> Farm Health Card</b> as the shared centrepiece of the
                experience—engineered to communicate information, urgency, and
                action at a glance.
              </p>
              <ul>
                <li>
                  <b>Information:</b> Four diagnostic vitals—Weather, Soil
                  Moisture (centibar reading + plain-language status), Crops
                  &amp; Produce harvest countdown, and Soil Report due dates—paired
                  with an overall crop-health percentage bar
                </li>
                <li>
                  <b>Urgency:</b> Notifications are split into high-priority{" "}
                  <i>Needs Attention</i> alerts (dry soil probes, pest risks,
                  overdue lab tests) versus routine <i>Advisory Updates</i>,
                  preventing alert fatigue
                </li>
                <li>
                  <b>Action:</b> Immediate one-tap field actions (
                  <i>Add Irrigation</i>, <i>Record Spray</i>, and QR-based{" "}
                  <i>MeeTag</i> harvest traceability) in English, Marathi, and
                  Hindi—lifting advisory delivery from 64% to 98%
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r1 night doc"
                  style={{ background: "#1e1e1e" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/app-health-card.webp"
                    alt="MeeroLink farmer mobile app Farm Health Card showing Weather, Soil Moisture, Crops and Soil Report vitals"
                    width={2400}
                    height={2400}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Farm Health Card</b> — four diagnostic vitals &amp; crop
                  health bar
                </div>
              </figure>
              <figure>
                <div
                  className="fig r1 night doc"
                  style={{ background: "#1e1e1e" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/app-needs-att.webp"
                    alt="MeeroLink farmer mobile app urgency-split Needs Attention alerts"
                    width={2400}
                    height={2400}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Urgency triage</b> — separating immediate actions from
                  routine updates
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#0e1711" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/app-1.webp"
                    alt="MeeroLink farmer Android app vernacular language selection for English, Marathi and Hindi"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Vernacular entry</b> — English, Marathi &amp; Hindi
                  onboarding
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#0e1711" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/app-2.webp"
                    alt="MeeroLink farmer Android app home screen with Farm Health Card and quick field actions"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Daily farm pulse</b> — multi-farm switcher &amp; quick field
                  actions
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#0e1711" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/app-3-top.webp"
                    alt="MeeroLink farmer Android app crop advisory and irrigation logging view"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Crop health &amp; advisory</b> — stage-specific agronomy
                  guidance
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#0e1711" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/app-4.webp"
                    alt="MeeroLink MeeTag QR scanner linking harvested produce bags to farm plot history"
                    width={720}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>MeeTag scanner</b> — linking harvested produce bags to plot
                  history
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">Move 02 — Operations Web Dashboard</div>
              <h2 className="h3">
                From scattered spreadsheets to real-time{" "}
                <em>regional triage.</em>
              </h2>
              <p>
                On the web dashboard, the same Farm Health Card scales up for
                agronomists and operations managers—surfacing Crop Health, Soil
                Moisture sensor depth, Soil Nutrition, and Advisory Risk side by
                side with multispectral drone scan comparisons. At the fleet
                level, Needs Attention queues are organised by technical domain
                so specialists can filter 2,400+ farms by state, district, crop,
                or sensor status in seconds.
              </p>
              <ul>
                <li>
                  Reduced advisory report-to-action turnaround from 6 days to
                  under 1 day
                </li>
                <li>
                  Reached 94% adoption across 53+ field agents and coordinators
                  within 3 months
                </li>
                <li>
                  Direct drill-down from regional sensor overview to individual
                  farm block telemetry
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r1 night doc"
                  style={{ background: "#1e1e1e" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/dash-health-card.webp"
                    alt="MeeroLink web operations dashboard Farm Health Card with soil depth telemetry and multispectral drone scan comparison"
                    width={2400}
                    height={2400}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Desktop Farm Health Card</b> — sensor depth &amp;
                  multispectral scan comparison
                </div>
              </figure>
              <figure>
                <div
                  className="fig r1 night doc"
                  style={{ background: "#1e1e1e" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/dash-needs-att.webp"
                    alt="MeeroLink web dashboard domain-based Needs Attention queues for Soil, Drone and Advisory teams"
                    width={2400}
                    height={2400}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Domain triage</b> — Needs Attention organised by Soil,
                  Drone &amp; Advisory teams
                </div>
              </figure>
              <div className="span2">
                <figure>
                  <div
                    className="fig r169 night doc"
                    style={{ background: "#111914" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/meerolink/dash-2.webp"
                      alt="MeeroLink Moisture Sensors Overview web table tracking top, middle and bottom soil probes across farms"
                      width={2160}
                      height={1437}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Moisture Sensors Overview</b> — live gateway telemetry
                    across top, middle &amp; bottom soil probes
                  </div>
                </figure>
              </div>
              <figure>
                <div
                  className="fig r169 night doc"
                  style={{ background: "#111914" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/dash-3.webp"
                    alt="MeeroLink multi-criteria regional filter slicing farms by state, district, crop and sensor status"
                    width={2160}
                    height={1395}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Regional filtering</b> — slice farms by state, district,
                  crop &amp; sensor status
                </div>
              </figure>
              <figure>
                <div
                  className="fig r169 night doc"
                  style={{ background: "#111914" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/dash-1-top.webp"
                    alt="MeeroLink national executive operations dashboard showing farm onboarding and regional sensor health"
                    width={2160}
                    height={1350}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Executive overview</b> — farm onboarding, active sensors
                  &amp; regional health
                </div>
              </figure>
            </div>
          </div>

          <div className="move">
            <div className="txt">
              <div className="n">Move 03 — Shared Design System</div>
              <h2 className="h3">
                One visual token system bridging outdoor Android screens and{" "}
                <em>enterprise tables.</em>
              </h2>
              <p>
                To keep engineering velocity high across Android and React web,
                we built a shared design system around high-contrast agritech
                greens (#3EA249 / #236529), semantic alert nudges for moisture
                and pest risks, an Inter typographic hierarchy, and shared status
                badges that carry identical meaning on a 5-inch phone and a
                27-inch monitor.
              </p>
              <ul>
                <li>
                  Semantic colour tokens for Needs Attention, Insights, Action
                  Nudges, and Failed sensor states
                </li>
                <li>
                  High-contrast touch targets (48px minimum) tested for outdoor
                  glare on budget Android panels
                </li>
                <li>
                  Modular data table cells, filter drawers, and diagnostic cards
                  for web operations
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r43 paper doc"
                  style={{ background: "#ffffff" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/ds-1.webp"
                    alt="MeeroLink design system colour tokens, semantic alert nudges and Inter typographic scale"
                    width={1697}
                    height={1335}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Colour &amp; Typography</b> — primary palette, semantic
                  nudges &amp; Inter scale
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 paper doc"
                  style={{ background: "#ffffff" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/ds-2.webp"
                    alt="MeeroLink design system buttons, form inputs, status pills and agronomy iconography"
                    width={1697}
                    height={1335}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Component tokens</b> — buttons, inputs, status pills &amp;
                  agronomy icons
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 paper doc"
                  style={{ background: "#ffffff" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/ds-3.webp"
                    alt="MeeroLink shared cross-surface card patterns for mobile and web dashboard"
                    width={1697}
                    height={1053}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Cross-surface cards</b> — shared diagnostic modules across
                  mobile and web
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 paper doc"
                  style={{ background: "#ffffff" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/meerolink/ds-5.webp"
                    alt="MeeroLink web operations dashboard table rows, filter drawers and sidebar navigation components"
                    width={1469}
                    height={1221}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Navigation &amp; tables</b> — sidebar shells, filters &amp;
                  telemetry rows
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
            Faster field response across <em>2,400+ farms.</em>
          </h2>
          <div className="results">
            <div className="cell rv d1">
              <div className="num">94%</div>
              <div className="d">
                <b>Dashboard Adoption</b> — Reached across 53+ field agents and
                agronomy coordinators within 3 months of launch
              </div>
            </div>
            <div className="cell rv d2">
              <div className="num">6d → 1d</div>
              <div className="d">
                <b>Report-to-Action Turnaround</b> — Faster triage from sensor
                or drone anomaly to farmer field instruction
              </div>
            </div>
            <div className="cell rv d3">
              <div className="num">64% → 98%</div>
              <div className="d">
                <b>Advisory Delivery Rate</b> — Increase in farmers receiving
                and completing crop advisories via the vernacular app
              </div>
            </div>
            <div className="cell rv d4">
              <div className="num">73% → 99.6%</div>
              <div className="d">
                <b>Field-Data Sync Reliability</b> — Offline-resilient telemetry
                and field-agent sync across rural connectivity zones
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight dark">
        <div className="wrap">
          <Link className="next rv" href="/work/verizon-ucaas">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/verizon/banner.webp"
              alt=""
              width={2400}
              height={1410}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "center center" }}
            />
            <div className="cap">
              <div className="k">
                Next — Product &amp; Digital Design · Case study 07
              </div>
              <div className="t">Verizon UCaaS ↗</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
