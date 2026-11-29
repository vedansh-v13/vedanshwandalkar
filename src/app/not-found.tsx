import type { Metadata } from "next";
import Link from "next/link";
import { Aurora } from "@/components/sites/portfolio/aurora";

export const metadata: Metadata = {
  title: {
    absolute: "404 — Page Not Found | Vedansh Wandalkar",
  },
  description:
    "The requested page could not be found. Explore brand identity, visual systems and digital product case studies by Vedansh Wandalkar.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFoundPage() {
  return (
    <section className="nf dark">
      <Aurora />
      <div className="wrap">
        <div className="eyebrow rv">404</div>
        <h1 className="h1 rv d1" style={{ marginTop: "22px" }}>
          This page never made it to the <em>shelf.</em>
        </h1>
        <p className="lede rv d2" style={{ marginTop: "24px" }}>
          The link is wrong or the page has moved. The work is still here.
        </p>
        <div
          style={{
            marginTop: "34px",
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
          }}
          className="rv d3"
        >
          <Link className="btn primary" href="/">
            Home{" "}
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
          <Link className="btn ghost" href="/work">
            Selected work
          </Link>
        </div>
      </div>
    </section>
  );
}
