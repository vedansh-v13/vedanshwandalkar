"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const pendingCvScrollRef = useRef(false);

  const scrollToCvSection = useCallback(
    (behavior: ScrollBehavior = "smooth") => {
      const scrollNow = (scrollBehavior: ScrollBehavior) => {
        const cvEl = document.getElementById("cv");
        if (!cvEl) return false;

        // Reveal all elements inside #cv and nearby sections so there is no blank unrevealed space
        document.querySelectorAll("#cv .rv:not(.in)").forEach((el) => {
          el.classList.add("in");
        });

        const rect = cvEl.getBoundingClientRect();
        const targetTop = Math.max(0, window.scrollY + rect.top);
        try {
          window.scrollTo({
            top: targetTop,
            left: 0,
            behavior: scrollBehavior,
          });
        } catch {
          window.scrollTo(0, targetTop);
        }
        return true;
      };

      requestAnimationFrame(() => {
        scrollNow(behavior);

        // When arriving on /#cv, #journey above #cv calculates its pinned height after mount.
        // Re-align once layout settles so #cv is always in the viewport.
        if (behavior !== "smooth") {
          setTimeout(() => scrollNow("instant" as ScrollBehavior), 90);
          setTimeout(() => scrollNow("instant" as ScrollBehavior), 260);
        } else {
          setTimeout(() => {
            const cvEl = document.getElementById("cv");
            if (!cvEl) return;
            const rect = cvEl.getBoundingClientRect();
            if (Math.abs(rect.top) > 64) {
              scrollNow("smooth");
            }
          }, 550);
        }
      });
    },
    []
  );

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    html.classList.add("js");
    html.classList.remove("smooth");
    body.classList.remove("leaving");
    body.classList.add("ready");

    const rm =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const shouldScrollToCv =
      pendingCvScrollRef.current ||
      (pathname === "/" && window.location.hash === "#cv");

    if (shouldScrollToCv && pathname === "/") {
      pendingCvScrollRef.current = false;
      if (window.location.hash !== "#cv") {
        window.history.replaceState(null, "", "/#cv");
      }
      scrollToCvSection("instant" as ScrollBehavior);
    } else if (!window.location.hash) {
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
    }, 300);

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

    // Handle browser back/forward hash changes (e.g., navigating to /#cv)
    const onHashChange = () => {
      if (window.location.pathname === "/" && window.location.hash === "#cv") {
        scrollToCvSection(rm ? "auto" : "smooth");
      }
    };
    window.addEventListener("hashchange", onHashChange);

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
      window.removeEventListener("hashchange", onHashChange);
      videoTimers.forEach((vt) => clearTimeout(vt));
      io?.disconnect();
      mo?.disconnect();
      videoObservers.forEach((vo) => vo.disconnect());
    };
  }, [pathname, scrollToCvSection]);

  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    document.documentElement.classList.remove("smooth");
    if (pathname === "/about") {
      e.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/about");
      }
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  const handleCvClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname === "/") {
      if (window.location.hash !== "#cv") {
        window.history.pushState(null, "", "/#cv");
      }
      scrollToCvSection("smooth");
    } else {
      pendingCvScrollRef.current = true;
      document.documentElement.classList.remove("smooth");
      router.push("/#cv", { scroll: false });
    }
  };

  const isHomeActive = pathname === "/";
  const isWorkActive = pathname.startsWith("/work");
  const isAboutActive = pathname === "/about";
  const mailtoHref =
    "mailto:vedansh.wandalkar@gmail.com?subject=Project%20Enquiry%20%E2%80%94%20Vedansh%20Wandalkar";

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
      <nav className="dock" aria-label="Primary navigation">
        <Link
          href="/"
          prefetch={true}
          aria-current={isHomeActive ? "page" : undefined}
        >
          Home
        </Link>
        <Link
          href="/work"
          prefetch={true}
          aria-current={isWorkActive ? "page" : undefined}
        >
          Work
        </Link>
        <Link
          href="/about"
          prefetch={true}
          aria-current={isAboutActive ? "page" : undefined}
          onClick={handleAboutClick}
        >
          About
        </Link>
        <Link href="/#cv" prefetch={true} onClick={handleCvClick}>
          CV
        </Link>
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
              download="Vedansh-Wandalkar-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
