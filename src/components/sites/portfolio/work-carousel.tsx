"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { WORK_CARDS, type WorkCardItem } from "./data";

export function WorkCarousel({
  cards = WORK_CARDS,
  label = "Selected projects",
}: {
  cards?: WorkCardItem[];
  label?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLElement>(null);
  const dragState = useRef({
    down: false,
    sx: 0,
    sl: 0,
    moved: false,
  });

  const updateProgress = useCallback(() => {
    const rail = railRef.current;
    const prog = progRef.current;
    if (!rail || !prog) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const w = Math.max(0.12, rail.clientWidth / (rail.scrollWidth || 1));
    prog.style.width = `${w * 100}%`;
    prog.style.transform = `translateX(${
      max > 0 ? (rail.scrollLeft / max) * (100 / w - 100) : 0
    }%)`;
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    updateProgress();
    rail.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    const onPointerMove = (e: PointerEvent) => {
      if (!dragState.current.down) return;
      const dx = e.clientX - dragState.current.sx;
      if (Math.abs(dx) > 4) {
        dragState.current.moved = true;
      }
      rail.scrollLeft = dragState.current.sl - dx;
    };

    const onPointerUp = () => {
      if (!dragState.current.down) return;
      dragState.current.down = false;
      rail.classList.remove("drag");
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      rail.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [updateProgress]);

  const getStep = () => {
    const rail = railRef.current;
    if (!rail) return 400;
    const card = rail.querySelector(".card");
    return card ? card.getBoundingClientRect().width + 20 : 400;
  };

  const handlePrev = () => {
    railRef.current?.scrollBy({ left: -getStep(), behavior: "smooth" });
  };

  const handleNext = () => {
    railRef.current?.scrollBy({ left: getStep(), behavior: "smooth" });
  };

  return (
    <div className="caro" role="region" aria-label={label}>
      <div
        ref={railRef}
        className="rail"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          const rail = railRef.current;
          if (!rail) return;
          dragState.current.down = true;
          dragState.current.moved = false;
          dragState.current.sx = e.clientX;
          dragState.current.sl = rail.scrollLeft;
          rail.classList.add("drag");
        }}
        onClickCapture={(e) => {
          if (dragState.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            dragState.current.moved = false;
          }
        }}
      >
        {cards.map((card) => (
          <Link
            key={card.idx}
            className="card rv"
            href={card.href}
            draggable={false}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={card.image}
              alt={card.alt}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
              draggable={false}
              width={card.width ?? 720}
              height={card.height ?? 984}
            />
            <span className="idx">{card.idx}</span>
            <span className="yr">{card.yr}</span>
            <div className="cap">
              <div>
                <h3 className="name">{card.name}</h3>
                <div className="sub">{card.sub}</div>
                <div className="tags">
                  {card.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <span className="arrow" aria-hidden="true">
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
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="prog" aria-hidden="true">
        <i ref={progRef} />
      </div>
      <div className="nav">
        <button
          type="button"
          data-prev
          aria-label={`Previous ${label}`}
          onClick={handlePrev}
        >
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
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          data-next
          aria-label={`Next ${label}`}
          onClick={handleNext}
        >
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
        </button>
      </div>
    </div>
  );
}
