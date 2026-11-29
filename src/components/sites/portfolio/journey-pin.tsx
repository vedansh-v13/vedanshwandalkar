"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { JOURNEY_STAGES } from "./data";

export function JourneySection() {
  const journeyRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLElement>(null);
  const metricsRef = useRef({ dist: 0, hh: 0, total: 1 });

  useEffect(() => {
    const j = journeyRef.current;
    const track = trackRef.current;
    const head = headRef.current;
    const bar = barRef.current;
    if (!j || !track) return;

    const mq = window.matchMedia("(max-width:860px)");
    const rm =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId: number | null = null;

    const updateScrollPosition = () => {
      rafId = null;
      if (mq.matches || rm) return;
      const rect = j.getBoundingClientRect();
      const { dist, hh, total } = metricsRef.current;
      const start = -hh;
      const y = Math.min(Math.max((start - rect.top) / (total || 1), 0), 1);
      track.style.transform = `translate3d(${-y * dist}px,0,0)`;
      if (bar) {
        bar.style.width = `${y * 100}%`;
      }
    };

    const onScroll = () => {
      if (mq.matches || rm) return;
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrollPosition);
      }
    };

    const layout = () => {
      if (mq.matches || rm) {
        j.style.height = "";
        track.style.transform = "";
        return;
      }
      let dist = track.scrollWidth - window.innerWidth;
      if (dist < 0) dist = 0;
      const hh = head ? head.offsetHeight : 0;
      const totalHeight = window.innerHeight + dist + hh;
      j.style.setProperty("--dist", `${dist}px`);
      j.style.height = `${totalHeight}px`;
      metricsRef.current = {
        dist,
        hh,
        total: Math.max(totalHeight - window.innerHeight - hh, 1),
      };
      updateScrollPosition();
    };

    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <section ref={journeyRef} className="journey" id="journey">
      <div ref={headRef} className="head">
        <div className="wrap">
          <div className="eyebrow rv">
            The layer underneath · brand to digital execution
          </div>
          <h2
            className="h2 rv d1"
            style={{ marginTop: "18px", maxWidth: "16ch" }}
          >
            Visual systems should live beyond the deck.{" "}
            <em>They belong in the product.</em>
          </h2>
          <p className="lede rv d2" style={{ marginTop: "22px" }}>
            Follow the 92 Activewear engagement across seven connected stages—from
            category positioning and brand guidelines to campaign direction and
            the 92.zone e-commerce storefront.
          </p>
        </div>
      </div>
      <div className="pin">
        <div ref={trackRef} className="track">
          <div className="stage first">
            <div className="code">
              92
              <small>
                Ninety Two · Brand Identity · Campaign · E-commerce →
              </small>
            </div>
            <p style={{ marginTop: "22px" }}>
              One cohesive system. Seven stages.{" "}
              <span className="dsk">Scroll</span>
              <span className="mob">Swipe</span> →
            </p>
          </div>
          {JOURNEY_STAGES.map((stage) => (
            <div key={stage.num} className="stage">
              <div className="k">
                <b>{stage.num}</b>
                {stage.k}
              </div>
              <h3 className="t">{stage.t}</h3>
              <p>{stage.p}</p>
              <figure>
                <div className={stage.figClass} style={stage.figStyle}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={stage.imgSrc}
                    alt={stage.imgAlt}
                    width={stage.imgWidth}
                    height={stage.imgHeight}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </figure>
            </div>
          ))}
          <div className="stage last">
            <h3 className="t">
              Every project on this site connects brand craft to real-world
              delivery.
            </h3>
            <p style={{ marginTop: "18px" }}>
              Designed as living systems across print, packaging, and digital
              interfaces.
            </p>
            <div style={{ marginTop: "26px" }}>
              <Link className="btn primary" href="/about">
                How I work{" "}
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
            </div>
          </div>
        </div>
      </div>
      <div className="bar" aria-hidden="true">
        <i ref={barRef} />
      </div>
    </section>
  );
}
