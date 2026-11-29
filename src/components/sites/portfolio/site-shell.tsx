"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [dockHidden, setDockHidden] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    html.classList.add("js");
    body.classList.remove("leaving");
    requestAnimationFrame(() => {
      body.classList.add("ready");
    });

    const rm =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!window.location.hash) {
      try {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "instant" as ScrollBehavior,
        });
      } catch {
        window.scrollTo(0, 0);
      }
    }

    const timer = setTimeout(() => {
      html.classList.add("smooth");
    }, 150);

    // Reveal observer (.rv)
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;
    const isInInitialView = (el: Element) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || html.clientHeight;
      return rect.top < vh * 0.96 && rect.bottom > 0;
    };
    const observeRevealElements = () => {
      const els = Array.from(document.querySelectorAll(".rv:not(.in)"));
      if ("IntersectionObserver" in window && io) {
        els.forEach((el) => {
          if (isInInitialView(el)) {
            el.classList.add("in");
          } else {
            io?.observe(el);
          }
        });
      } else {
        els.forEach((el) => el.classList.add("in"));
      }
    };
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px 40px 0px", threshold: 0.02 }
      );
      observeRevealElements();
      if ("MutationObserver" in window) {
        mo = new MutationObserver(() => {
          observeRevealElements();
        });
        mo.observe(document.body, { childList: true, subtree: true });
      }
    } else {
      observeRevealElements();
    }

    // Floating dock observer: hidden while .hero, .cs-hero, or .nf is on screen (> 0.35 ratio)
    const hero = document.querySelector(".hero, .cs-hero, .nf");
    let dio: IntersectionObserver | null = null;
    let rafId: number | null = null;
    if (hero && "IntersectionObserver" in window) {
      dio = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setDockHidden(
              entry.isIntersecting && entry.intersectionRatio > 0.35
            );
          }
        },
        { threshold: [0, 0.35, 0.6] }
      );
      dio.observe(hero);
    } else {
      rafId = requestAnimationFrame(() => setDockHidden(false));
    }

    // Autoplay videos in view after initial paint settles
    const videos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[data-auto]")
    );
    const videoObservers: IntersectionObserver[] = [];
    const videoTimers: Array<ReturnType<typeof setTimeout>> = [];
    videos.forEach((v) => {
      if (rm) {
        v.removeAttribute("autoplay");
        v.pause();
        return;
      }
      if ("IntersectionObserver" in window) {
        const vo = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const vt = setTimeout(() => {
                  const p = v.play();
                  if (p && p.catch) p.catch(() => {});
                }, 2200);
                videoTimers.push(vt);
              } else {
                v.pause();
              }
            });
          },
          { threshold: 0.2 }
        );
        vo.observe(v);
        videoObservers.push(vo);
      }
    });

    return () => {
      clearTimeout(timer);
      videoTimers.forEach((vt) => clearTimeout(vt));
      if (rafId !== null) cancelAnimationFrame(rafId);
      io?.disconnect();
      mo?.disconnect();
      dio?.disconnect();
      videoObservers.forEach((vo) => vo.disconnect());
    };
  }, [pathname]);

  const isHomeActive = pathname === "/";
  const isWorkActive = pathname.startsWith("/work");
  const isAboutActive = pathname === "/about";
  const mailtoHref =
    "mailto:vedansh.wandalkar@gmail.com?subject=Project%20Enquiry%20%E2%80%94%20Vedansh%20Wandalkar";
  const cvHref = pathname === "/about" ? "#cv" : "/#cv";

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Vedansh Wandalkar — Home">
          Vedansh<i>.</i>
        </Link>
        <a className="cta" href={mailtoHref}>
          Get in touch
        </a>
      </header>
      <nav
        className={`dock${dockHidden ? " hidden" : ""}`}
        aria-label="Primary navigation"
      >
        <Link href="/" aria-current={isHomeActive ? "page" : undefined}>
          Home
        </Link>
        <Link href="/work" aria-current={isWorkActive ? "page" : undefined}>
          Work
        </Link>
        <Link href="/about" aria-current={isAboutActive ? "page" : undefined}>
          About
        </Link>
        <Link href={cvHref}>CV</Link>
        <a className="go" href={mailtoHref} aria-label="Get in touch via email">
          <span>Get in touch</span>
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
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </a>
      </nav>
      <main id="main-content">{children}</main>
      <footer className="dark">
        <div className="wrap footer">
          <div>© 2026 Vedansh Wandalkar · Multidisciplinary Designer</div>
          <div style={{ display: "flex", gap: "22px", flexWrap: "wrap" }}>
            <a href={mailtoHref}>vedansh.wandalkar@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/vedansh-wandalkar/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="/assets/Vedansh-Wandalkar-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              CV (PDF)
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
