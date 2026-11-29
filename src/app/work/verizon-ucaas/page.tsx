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
  "Verizon UCaaS Case Study — Enterprise Messaging UX & Cross-Platform Product Design | Vedansh Wandalkar";
const PAGE_DESCRIPTION =
  "Enterprise messaging, calling and multitasking UX across Web, iOS and Android for BlueJeans by Verizon UCaaS, backed by 60+ hours of user research and 30+ reusable design system components.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/work/verizon-ucaas",
  ogImage: "/assets/verizon/banner.webp",
  ogImageAlt:
    "BlueJeans by Verizon UCaaS cross-platform enterprise messaging, calling and design system case study",
  ogImageWidth: 2400,
  ogImageHeight: 1410,
  type: "article",
});

export default function WorkVerizonUcaasPage() {
  return (
    <>
      <JsonLd
        data={[
          getCaseStudySchema({
            name: "Verizon UCaaS — Enterprise Messaging UX & Cross-Platform Product Design",
            headline: "Designing inside a machine that’s already running.",
            description: PAGE_DESCRIPTION,
            path: "/work/verizon-ucaas",
            image: "/assets/verizon/banner.webp",
            genre: "Product & Digital Design",
            keywords: [
              "Enterprise SaaS UX",
              "Unified Communications (UCaaS)",
              "Cross-Platform Product Design",
              "Messaging UX",
              "Design Systems",
              "User Research",
            ],
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work", path: "/work" },
            { name: "Verizon UCaaS", path: "/work/verizon-ucaas" },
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
            <span aria-current="page">Case study 07 · Verizon UCaaS</span>
          </nav>
          <h1 className="h1 rv d1">
            Designing inside a machine that’s <em>already running.</em>
          </h1>
          <p className="lede rv d2">
            BlueJeans by Verizon UCaaS is an enterprise unified communications
            platform combining Messaging, Calling, Meetings, and Contacts across
            web, desktop, hardware desk phones, iOS, and Android. As UX
            Designer within a 10+ designer distributed US and India team, I led
            the Messaging experience across platforms, collaborated on Calling
            and Contacts workflows, and expanded the shared design system by
            30+ reusable components.
          </p>
          <div className="meta rv">
            <div>
              <div className="k">Role</div>
              <div className="v">UX Designer · NOCT</div>
            </div>
            <div>
              <div className="k">Scope</div>
              <div className="v">
                Messaging UX lead across Web, iOS &amp; Android, Calling &amp;
                Contacts integration, 30+ design system components
              </div>
            </div>
            <div>
              <div className="k">Timeline</div>
              <div className="v">
                May 2022 – March 2023 · Web, iOS &amp; Android
              </div>
            </div>
            <div>
              <div className="k">Research &amp; Scale</div>
              <div className="v">
                60+ hrs user research · 8 SMB personas · 10+ designer team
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
              poster="/assets/verizon/banner.webp"
              aria-label="BlueJeans by Verizon UCaaS cross-platform enterprise messaging and calling walkthrough"
            >
              <source src="/assets/verizon/hero.mp4" type="video/mp4" />
            </video>
            <div className="cap">
              Verizon UCaaS — Cross-Platform Enterprise Messaging &amp; Calling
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
              Making enterprise telephony and team messaging feel like one
              coherent workspace.
            </h2>
            <p className="lede rv d1">
              Joining a live enterprise platform mid-cycle meant every design
              decision had to respect existing technical constraints while
              elevating usability for small-to-medium business teams. Grounded
              in 60+ hours of user research across eight SMB personas—from retail
              owners routing customer calls through Hunt Groups to field
              contractors coordinating on mobile—we used Messaging as the daily
              habit spine connecting calls, meetings, and shared files.
            </p>
            <div className="house rv d2">
              <div className="tile core">
                <div>
                  <div className="k">Platform Architecture</div>
                  <div className="n">Four Pillars, Three Device Classes</div>
                </div>
                <p>
                  A single conversation had to travel seamlessly from a hardware
                  desk phone to a desktop browser and an iOS or Android handset
                  without dropping presence states, call logs, or thread context.
                </p>
              </div>
              <div className="tile">
                <div className="k">Pillar 01</div>
                <div className="n">Messaging Spine</div>
                <div className="s">
                  Direct messages, channels, pinned items, bookmarks &amp; file
                  repositories
                </div>
              </div>
              <div className="tile">
                <div className="k">Pillar 02</div>
                <div className="n">Calling &amp; Hunt Groups</div>
                <div className="s">
                  Shared line routing, missed-call threads &amp; one-tap call
                  escalation
                </div>
              </div>
              <div className="tile">
                <div className="k">Pillar 03</div>
                <div className="n">In-Meeting Multitasking</div>
                <div className="s">
                  Floating mini-meeting window while browsing messages and files
                </div>
              </div>
              <div className="tile">
                <div className="k">Pillar 04</div>
                <div className="n">30+ System Components</div>
                <div className="s">
                  Tokenised UI library shared across web, iOS &amp; Android
                  engineering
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
              <div className="n">Move 01 — Web &amp; Desktop Messaging Spine</div>
              <h2 className="h3">
                The everyday workspace where conversations and calls{" "}
                <em>converge.</em>
              </h2>
              <p>
                Unlike standalone video tools that are only opened for scheduled
                meetings, Messaging is where teams live all day. We designed a
                three-pane web architecture that keeps Recent, Direct, and
                Channel threads scannable on the left, active conversation flow
                in the centre, and contextual metadata—pinned messages,
                bookmarks, shared files, and links—on demand in the right drawer.
              </p>
              <ul>
                <li>
                  Unified filter tabs (Recent, Direct, Channel) with unread
                  priority indicators and draft persistence
                </li>
                <li>
                  Instant escalation from any chat thread into an audio call or
                  video meeting without losing message context
                </li>
                <li>
                  Synchronised call history logging missed, incoming, and
                  voicemail events directly alongside chat activity
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <div className="span2">
                <figure>
                  <div
                    className="fig r169 night doc"
                    style={{ background: "#12151c" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/assets/verizon/banner.webp"
                      alt="BlueJeans by Verizon UCaaS multi-device ecosystem spanning desktop web client, hardware desk phone, tablet and mobile"
                      width={2400}
                      height={1410}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="figcap">
                    <b>Multi-device ecosystem</b> — desktop web client, hardware
                    desk phone, tablet meeting &amp; mobile handset
                  </div>
                </figure>
              </div>
              <figure>
                <div
                  className="fig r169 night doc"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/web-dm-info.webp"
                    alt="Verizon UCaaS three-pane desktop messaging view with direct message thread and right-hand contextual info drawer"
                    width={1680}
                    height={1020}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Three-pane messaging</b> — active thread with pinned items,
                  bookmarks &amp; files drawer
                </div>
              </figure>
              <figure>
                <div
                  className="fig r169 night doc"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/web-create-channel.webp"
                    alt="Verizon UCaaS channel creation modal with public and private visibility controls"
                    width={1680}
                    height={1020}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Channel creation</b> — public/private visibility controls
                  &amp; member provisioning
                </div>
              </figure>
              <figure>
                <div
                  className="fig r169 night doc"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/web-calls-log.webp"
                    alt="Verizon UCaaS unified call history ledger showing missed, dialled and voicemail events"
                    width={1680}
                    height={1017}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Unified call ledger</b> — missed, dialled &amp; voicemail
                  records with one-click callback
                </div>
              </figure>
              <figure>
                <div
                  className="fig r169 night doc"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/web-recent-dm.webp"
                    alt="Verizon UCaaS recent conversations view with presence indicators, mentions and draft badges"
                    width={1680}
                    height={1020}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Recent threads</b> — presence indicators, @mentions &amp;
                  inline draft badges
                </div>
              </figure>
            </div>
          </div>

          <div className="move flip">
            <div className="txt">
              <div className="n">
                Move 02 — Research-to-Design Interaction Decisions
              </div>
              <h2 className="h3">
                Validating critical UX trade-offs through{" "}
                <em>iterative user testing.</em>
              </h2>
              <p>
                Across 60+ hours of moderated usability sessions and comparative
                preference tests across our eight SMB personas, we evaluated
                competing interaction prototypes for three high-friction
                workflows: first-time device permission onboarding (FTUX), new
                message initiation across filtered tabs, and live meeting
                multitasking while reading or replying to chat threads.
              </p>
              <ul>
                <li>
                  <b>75% user preference · Bundled FTUX Permissions:</b> Testing
                  a single upfront permissions checklist (microphone, camera,
                  notifications) against contextual mid-call popups showed 75%
                  of participants preferred completing setup in one predictable
                  step before their first call
                </li>
                <li>
                  <b>68% user preference · Anchored Compose Entry Point:</b>{" "}
                  Comparing a persistent top-rail Compose button against
                  tab-specific floating actions showed 68% of participants
                  started DMs and Channels faster from a single anchored
                  location
                </li>
                <li>
                  <b>73% user preference · Essential Multitasking Controls:</b>{" "}
                  When users navigated to Messaging during an active video
                  meeting, 73% preferred a compact floating window restricted to
                  essential controls (mute, camera, end call) so chat threads
                  remained unobstructed
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r169 night doc"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/decision-permissions.webp"
                    alt="Verizon UCaaS user testing comparison showing 75% preference for bundled FTUX permissions checklist"
                    width={2400}
                    height={1364}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Decision 01 · FTUX Permissions</b> — 75% preferred a
                  single upfront permissions checklist
                </div>
              </figure>
              <figure>
                <div
                  className="fig r169 night doc"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/decision-compose.webp"
                    alt="Verizon UCaaS user testing comparison showing 68% preference for persistent top-rail compose button"
                    width={2400}
                    height={1160}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Decision 02 · Persistent Compose</b> — 68% preferred a
                  dedicated top-rail entry point
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 night doc"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/decision-multitask.webp"
                    alt="Verizon UCaaS floating meeting multitasking window showing 73% preference for essential-only controls"
                    width={916}
                    height={920}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Decision 03 · In-Meeting Multitasking</b> — 73% preferred
                  essential-only floating controls
                </div>
              </figure>
              <figure>
                <div
                  className="fig r43 night doc"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/web-attachments.webp"
                    alt="Verizon UCaaS structured file attachment and shared link repository inside active channels"
                    width={1680}
                    height={1020}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>File &amp; link repository</b> — structured attachment
                  browser inside active channels
                </div>
              </figure>
            </div>
          </div>

          <div className="move">
            <div className="txt">
              <div className="n">
                Move 03 — Mobile Experience &amp; Component System
              </div>
              <h2 className="h3">
                Full enterprise capability on iOS and Android, powered by{" "}
                <em>30+ components.</em>
              </h2>
              <p>
                For SMB owners and field teams away from their desks, the mobile
                app could not be a companion viewer—it had to support Hunt Group
                call routing, rich link previews, pinned announcements, and
                multi-recipient message composition. I designed and documented
                30+ reusable components across web, iOS, and Android to keep
                interaction states consistent across engineering squads.
              </p>
              <ul>
                <li>
                  Hunt Group mobile threads allow retail and clinic teams to
                  monitor shared reception lines on the move
                </li>
                <li>
                  Pinned message banners and rich link unfurling preserve
                  desktop context on compact screens
                </li>
                <li>
                  30+ documented Figma components covering message bubbles,
                  composer bars, presence avatars, and call banners
                </li>
              </ul>
            </div>
            <div className="gal c2">
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/mob-channel.webp"
                    alt="Verizon UCaaS mobile channel thread interface with rich link unfurling and presence avatars"
                    width={750}
                    height={1624}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Mobile Channel</b> — rich link unfurling &amp; presence
                  avatars
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/mob-hunt-group.webp"
                    alt="Verizon UCaaS mobile Hunt Group shared team line routing conversation"
                    width={750}
                    height={1624}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Hunt Group routing</b> — shared team line coordination on
                  mobile
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/mob-new-message.webp"
                    alt="Verizon UCaaS mobile new message composer with fast recipient lookup"
                    width={750}
                    height={1624}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Mobile Composer</b> — fast recipient lookup &amp; group
                  thread creation
                </div>
              </figure>
              <figure>
                <div
                  className="fig r45 night contain"
                  style={{ background: "#12151c" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verizon/mob-pinned.webp"
                    alt="Verizon UCaaS mobile pinned messages drawer for quick channel decisions"
                    width={750}
                    height={1624}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="figcap">
                  <b>Pinned context</b> — quick access to critical channel
                  decisions
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section light">
        <div className="wrap">
          <div className="eyebrow rv">
            Research validation &amp; system deliverables
          </div>
          <h2
            className="h2 rv d1"
            style={{ marginTop: "14px", maxWidth: "20ch" }}
          >
            User-tested interaction preferences &amp; <em>shipped system.</em>
          </h2>
          <p
            className="lede rv d2"
            style={{ marginTop: "16px", maxWidth: "64ch" }}
          >
            In usability testing across 60+ hours and 8 SMB personas, the first
            three figures reflect validated participant preferences between
            competing interaction prototypes, paired with 30+ production design
            system components delivered across web, iOS, and Android.
          </p>
          <div className="results">
            <div className="cell rv d1">
              <div className="num">75%</div>
              <div className="d">
                <b>Research Preference · FTUX</b> — Participants preferred
                bundled first-time permissions over fragmented mid-call prompts
              </div>
            </div>
            <div className="cell rv d2">
              <div className="num">68%</div>
              <div className="d">
                <b>Research Preference · Compose</b> — Participants preferred
                an anchored top-rail Compose button across messaging tabs
              </div>
            </div>
            <div className="cell rv d3">
              <div className="num">73%</div>
              <div className="d">
                <b>Research Preference · Multitasking</b> — Participants
                preferred essential-only controls in the floating meeting window
              </div>
            </div>
            <div className="cell rv d4">
              <div className="num">30+</div>
              <div className="d">
                <b>Shipped System Deliverables</b> — Reusable cross-platform
                design system components built for Web, iOS &amp; Android
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight dark">
        <div className="wrap">
          <Link className="next rv" href="/work#product-work">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/tata/design-system.webp"
              alt=""
              width={2400}
                      height={911}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "left center" }}
            />
            <div className="cap">
              <div className="k">
                Completed Product &amp; Digital Design Sequence
              </div>
              <div className="t">Back to Product &amp; Digital Design ↗</div>
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
