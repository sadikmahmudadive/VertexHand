"use client";

import { useState } from "react";
import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Full-width 3-row pixelated spectral mosaic transition band + Warm Alabaster
   Approach / Milestones horizontal track with terracotta active numeral and
   sine-wave orbital scrubber (inspired by marble-imaging.de [ 5.0 ] MILESTONES). */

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
  const [active, setActive] = useState(2);

  if (data?.visible === false) return null;

  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.statement.headingLines;

  const milestones = (Array.isArray(steps) && steps.length ? steps : DEFAULT_CONTENT.process.steps).slice(0, 5);
  const ratio = milestones.length > 1 ? active / (milestones.length - 1) : 0;
  const satX = 40 + ratio * 920;
  const satY = 18 + Math.sin(ratio * Math.PI * 3) * 10;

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

      <section className="milestones-sec band-light">
        <div className="container">
          <div className="ms-header">
            <div>
              <div className="kicker">
                <span className="br">[</span> 5.0 <span className="br">]</span> APPROACH &amp; MILESTONES
              </div>
              <SplitHeading lines={lines} className="h2-editorial split" />
            </div>

            <div className="ms-header-right" data-reveal="">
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
              const isAct = active === idx;
              return (
                <article
                  key={`${m.title}-${idx}`}
                  role="listitem"
                  tabIndex={0}
                  className={`ms-col${isAct ? " active" : ""}`}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive(idx);
                    }
                  }}
                >
                  <div className="ms-num-big">0{idx + 1}</div>
                  <div className="ms-mini-card" aria-hidden="true">
                    <svg viewBox="0 0 160 88">
                      {SCHEMATICS[idx % SCHEMATICS.length]}
                    </svg>
                  </div>
                  <div className="ms-code-row">
                    <span>[ 0{idx + 1} ]</span>
                    {isAct && <span className="ms-now">ACTIVE STAGE</span>}
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </article>
              );
            })}
          </div>

          {/* Full-width horizontal sine-wave scrubber with gliding vertex node */}
          <div className="wave-scrubber" aria-hidden="true">
            <span>
              0{active + 1} / 0{milestones.length}
            </span>
            <svg className="wave-svg" viewBox="0 0 1000 36" preserveAspectRatio="none">
              <path
                d="M 0 18 Q 83 4, 166 18 T 333 18 T 500 18 T 666 18 T 833 18 T 1000 18"
                fill="none"
                stroke="rgba(21,24,30,0.22)"
                strokeWidth="1.2"
              />
              <g style={{ transition: "transform 0.45s cubic-bezier(0.22,0.7,0.2,1)" }} transform={`translate(${satX}, ${satY})`}>
                <rect x="-9" y="-3" width="18" height="6" fill="#15181e" />
                <rect x="-3" y="-7" width="6" height="14" fill="var(--accent)" />
              </g>
            </svg>
            <span>SELECT STAGE</span>
          </div>
        </div>
      </section>
    </div>
  );
}
