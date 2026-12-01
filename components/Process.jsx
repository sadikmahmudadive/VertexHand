"use client";

import { useState } from "react";
import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Dark full-bleed process & engineering architecture showcase inspired by
   marble-imaging.de [ 3.0 ] TECHNOLOGY with framed interactive accordion. */

export default function Process({ data = DEFAULT_CONTENT.process }) {
  const [openIdx, setOpenIdx] = useState(0);

  if (data?.visible === false) return null;

  const steps = Array.isArray(data?.steps) && data.steps.length
    ? data.steps
    : DEFAULT_CONTENT.process.steps;

  return (
    <section
      className="proc-dark band-dark"
      id="process"
      data-nav-theme="dark"
      aria-label={data?.ariaLabel || "How we work"}
    >
      {/* Subtle geometric orbital schematic backdrop */}
      <svg
        className="proc-bg-orbit"
        viewBox="0 0 800 800"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="procGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7b8e9d" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#25303f" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#111419" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="360" cy="400" r="340" fill="url(#procGlow)" />
        <circle cx="360" cy="400" r="280" stroke="rgba(244,243,239,0.09)" strokeWidth="1" />
        <circle cx="360" cy="400" r="200" stroke="rgba(244,243,239,0.12)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="360" cy="400" r="120" stroke="rgba(214,73,42,0.45)" strokeWidth="1.2" />
        <line x1="20" y1="400" x2="700" y2="400" stroke="rgba(244,243,239,0.07)" />
        <line x1="360" y1="60" x2="360" y2="740" stroke="rgba(244,243,239,0.07)" />
        <rect x="355" y="275" width="10" height="10" fill="var(--accent)" />
        <rect x="475" y="395" width="8" height="8" fill="#f4f3ef" />
      </svg>

      <div className="container proc-grid">
        <div className="proc-left">
          <div>
            <div className="kicker">
              <span className="br">[</span> 3.0 <span className="br">]</span> PROCESS
            </div>
            <SplitHeading
              lines={["From discovery", "to live systems"]}
              className="h2-editorial split"
            />
          </div>

          <div className="proc-spec-strip" data-reveal="">
            <div>
              <strong>VERTEXHAND DELIVERY PROTOCOL</strong>
            </div>
            <div>WEEKLY DEMOS · AUTOMATED QA · ZERO-DRAMA RELEASES · LONG-TERM OPS</div>
          </div>
        </div>

        <div>
          <div className="proc-accordion" role="list">
            {steps.map((step, i) => {
              const isOpen = openIdx === i;
              return (
                <div
                  key={`${step.title}-${i}`}
                  className={`proc-acc-item${isOpen ? " on" : ""}`}
                  role="listitem"
                >
                  <button
                    type="button"
                    className="proc-acc-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  >
                    <span className="proc-acc-title">
                      <span className="proc-acc-code">
                        [ 3.{i + 1} ]
                      </span>
                      <span>{step.title}</span>
                    </span>
                    <span className="proc-acc-plus" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div className="proc-acc-body">
                    <div className="proc-acc-inner">
                      <p>{step.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="proc-cta-wrap">
            <a className="btn-sharp accent" href="#contact">
              Start a conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
