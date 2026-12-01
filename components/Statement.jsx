"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Full-width 3-row pixelated spectral mosaic transition band + Warm Alabaster
   Scroll-Pinned Approach & Milestones where steps 01 -> 05 reveal one by one
   with scroll-driven animation, SVG schematic draw-in, and a live terracotta
   sine-wave scrubber. */

const MOSAIC_ROWS = [
  [
    "#111419", "#151a22", "#18202c", "#1d2635", "#243042", "#283649",
    "#324256", "#3d4f63", "#4c5f73", "#5e7285", "#718496", "#8394a3",
    "#96a4af", "#a8b3bc", "#bcc3c8", "#cccac4", "#d6cfc5", "#d8c4b3",
    "#d8ae95", "#da9376", "#da795a", "#d96342", "#d6492a", "#c53f22",
  ],
  [
    "#1b222d", "#242e3d", "#2d3a4c", "#39485b", "#46576b", "#596a7d",
    "#6d7e90", "#8292a1", "#98a5b0", "#adb6be", "#c2c6c9", "#d2d1cd",
    "#dddad4", "#e3ded7", "#e6dcd2", "#e7d3c4", "#e6c3ae", "#e5ae94",
    "#e39476", "#e07b5a", "#dc6241", "#d6492a", "#df7356", "#e6a48e",
  ],
  [
    "#637384", "#7b8c9c", "#95a3af", "#aeb7be", "#c5c9cc", "#d7d8d6",
    "#e2e0da", "#e8e6e0", "#eceae4", "#eceae4", "#eceae4", "#eceae4",
    "#eceae4", "#eceae4", "#eceae4", "#eceae4", "#ede5dc", "#eee0d3",
    "#eed6c5", "#ecc9b5", "#ebbca6", "#e9c6b5", "#ebe1da", "#eceae4",
  ],
];

const SCHEMATICS = [
  // 01: Discovery radar
  <g key="s1">
    <circle cx="80" cy="44" r="28" strokeDasharray="3 3" />
    <circle cx="80" cy="44" r="14" className="ms-accent-stroke" />
    <line x1="36" y1="44" x2="124" y2="44" />
    <line x1="80" y1="10" x2="80" y2="78" />
  </g>,
  // 02: Wireframe screens
  <g key="s2">
    <rect x="26" y="16" width="66" height="54" />
    <line x1="26" y1="28" x2="92" y2="28" />
    <rect x="98" y="22" width="34" height="48" className="ms-accent-stroke" />
    <line x1="36" y1="40" x2="74" y2="40" />
    <line x1="36" y1="50" x2="62" y2="50" />
  </g>,
  // 03: Modular sprint build
  <g key="s3">
    <rect x="24" y="48" width="28" height="22" />
    <rect x="58" y="34" width="28" height="36" className="ms-accent-stroke" />
    <rect x="92" y="20" width="28" height="50" />
    <path d="M 38 42 L 72 28 L 106 14" className="ms-accent-stroke" />
  </g>,
  // 04: Launch trajectory
  <g key="s4">
    <path d="M 22 68 Q 76 62, 134 16" className="ms-accent-stroke" />
    <circle cx="134" cy="16" r="4" className="ms-accent-stroke" />
    <line x1="22" y1="68" x2="138" y2="68" strokeDasharray="2 4" />
  </g>,
  // 05: Continuous orbit support
  <g key="s5">
    <ellipse cx="80" cy="44" rx="52" ry="20" />
    <ellipse cx="80" cy="44" rx="28" ry="28" className="ms-accent-stroke" strokeDasharray="4 4" />
    <circle cx="132" cy="44" r="3.5" className="ms-accent-stroke" />
  </g>,
];

export default function Statement({
  data = DEFAULT_CONTENT.statement,
  steps = DEFAULT_CONTENT.process.steps,
}) {
  const trackWrapRef = useRef(null);
  const cardRefs = useRef([]);
  const [progress, setProgress] = useState(0);
  const [mobileShown, setMobileShown] = useState(() => new Set([0]));
  const [mobileActive, setMobileActive] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const milestones = (
    Array.isArray(steps) && steps.length ? steps : DEFAULT_CONTENT.process.steps
  ).slice(0, 5);
  const count = milestones.length;

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 760);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Desktop/tablet: scroll-pinned continuous progress (0..1) reveals steps one by one
  useEffect(() => {
    if (isMobile) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      return;
    }

    const wrap = trackWrapRef.current;
    if (!wrap) return;

    const onScroll = () => {
      const rect = wrap.getBoundingClientRect();
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      setProgress(p);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isMobile]);

  // Mobile: reveal stacked cards one by one as each enters the viewport
  useEffect(() => {
    if (!isMobile) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMobileShown(new Set(milestones.map((_, i) => i)));
      return;
    }

    const els = cardRefs.current.filter(Boolean);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-ms-idx"));
          if (Number.isNaN(idx)) return;
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            setMobileShown((prev) => {
              if (prev.has(idx)) return prev;
              const next = new Set(prev);
              next.add(idx);
              return next;
            });
            if (entry.isIntersecting) {
              setMobileActive(idx);
            }
          }
        });
      },
      { threshold: 0.35, rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isMobile, count]);

  if (data?.visible === false) return null;

  const lines =
    Array.isArray(data?.headingLines) && data.headingLines.length
      ? data.headingLines
      : DEFAULT_CONTENT.statement.headingLines;

  // Map scroll progress 0..1 across N equal slices so active stage, reveal, and fill bar stay 100% locked
  const stepProgress = progress * count;
  const activeIdx = isMobile
    ? mobileActive
    : Math.min(count - 1, Math.floor(stepProgress));

  const smoothRatio = isMobile
    ? count > 1
      ? mobileActive / (count - 1)
      : 1
    : progress;

  const satX = 40 + smoothRatio * 920;
  const satY = 18 + Math.sin(smoothRatio * Math.PI * 3) * 10;

  // Jump cleanly to the middle of a specific step's scroll slice when clicked on desktop
  const scrollToStep = (idx) => {
    if (isMobile) {
      setMobileActive(idx);
      return;
    }
    const wrap = trackWrapRef.current;
    if (!wrap) return;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(wrap.offsetHeight - window.innerHeight, 1);
    const targetP = count > 0 ? (idx + 0.5) / count : 0;
    const targetY = top + scrollable * targetP;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <div id="approach" data-nav-theme="light">
      {/* 3-row pixelated spectral mosaic transition band */}
      <div className="mosaic-band" aria-hidden="true">
        {MOSAIC_ROWS.map((row, rIdx) => (
          <div className="mosaic-row" key={rIdx}>
            {row.map((hex, cIdx) => (
              <div key={cIdx} style={{ backgroundColor: hex }} />
            ))}
          </div>
        ))}
      </div>

      <section className="milestones-sec band-light" ref={trackWrapRef}>
        <div className="ms-sticky">
          <div className="container">
            <div className="ms-header">
              <div>
                <div className="kicker" style={{ marginBottom: 14 }}>
                  <span className="br">[</span> 5.0 <span className="br">]</span>{" "}
                  APPROACH &amp; MILESTONES
                </div>
                <h2 className="h2-editorial">
                  {lines.map((line, li) => (
                    <Fragment key={li}>
                      {li > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </h2>
              </div>

              <div className="ms-header-right">
                {data?.lede && <p>{data.lede}</p>}
                {data?.ctaLabel && (
                  <a className="btn-sharp dark" href={data.ctaHref || "#projects"}>
                    {data.ctaLabel}
                  </a>
                )}
              </div>
            </div>

            <div className="ms-track" role="list">
              {milestones.map((m, idx) => {
                // Step 0 is revealed on entry; steps 1..N-1 unlock sequentially as scroll enters each slice
                const isRevealed = isMobile
                  ? mobileShown.has(idx)
                  : idx <= activeIdx;
                const isAct = activeIdx === idx;
                const isPast = idx < activeIdx;
                const stepFill = isMobile
                  ? isRevealed ? 1 : 0
                  : isPast
                    ? 1
                    : isAct
                      ? Math.min(Math.max(stepProgress - idx, 0.08), 1)
                      : 0;

                return (
                  <article
                    key={`${m.title}-${idx}`}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    data-ms-idx={idx}
                    role="listitem"
                    tabIndex={0}
                    className={`ms-col${isRevealed ? " revealed" : ""}${isAct ? " active" : ""}${isPast ? " passed" : ""}`}
                    onClick={() => scrollToStep(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        scrollToStep(idx);
                      }
                    }}
                  >
                    <div className="ms-step-progress" aria-hidden="true">
                      <i style={{ transform: `scaleX(${isRevealed ? stepFill : 0})` }} />
                    </div>
                    <div className="ms-num-big">0{idx + 1}</div>
                    <div className="ms-mini-card" aria-hidden="true">
                      <svg viewBox="0 0 160 88">
                        {SCHEMATICS[idx % SCHEMATICS.length]}
                      </svg>
                    </div>
                    <div className="ms-code-row">
                      <span>[ 0{idx + 1} ]</span>
                      {isAct && <span className="ms-now">ACTIVE STAGE</span>}
                      {isPast && <span className="ms-done">COMPLETE</span>}
                    </div>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </article>
                );
              })}
            </div>

            {/* Full-width horizontal sine-wave scrubber synced with scroll */}
            <div className="wave-scrubber" aria-hidden="true">
              <span>
                0{activeIdx + 1} / 0{milestones.length}
              </span>
              <svg className="wave-svg" viewBox="0 0 1000 36" preserveAspectRatio="none">
                <path
                  d="M 0 18 Q 83 4, 166 18 T 333 18 T 500 18 T 666 18 T 833 18 T 1000 18"
                  fill="none"
                  stroke="rgba(21,24,30,0.18)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 0 18 Q 83 4, 166 18 T 333 18 T 500 18 T 666 18 T 833 18 T 1000 18"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.6"
                  pathLength="100"
                  strokeDasharray="100"
                  strokeDashoffset={100 - smoothRatio * 100}
                />
                <g transform={`translate(${satX}, ${satY})`}>
                  <rect x="-9" y="-3" width="18" height="6" fill="#15181e" />
                  <rect x="-3" y="-7" width="6" height="14" fill="var(--accent)" />
                </g>
              </svg>
              <span>SCROLL TO ADVANCE</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
