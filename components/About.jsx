"use client";

import { useEffect, useState } from "react";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { resolveFeatureIcon } from "@/lib/icons";

export default function About({ data = DEFAULT_CONTENT.about }) {
  const [clock, setClock] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }),
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  if (data?.visible === false) return null;

  const features = Array.isArray(data?.features) ? data.features : [];
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.about.headingLines;

  const firstPart = lines[0] || "One team for every screen,";
  const secondPart = lines.slice(1).join(" ") || "system and server.";

  return (
    <section className="vision-sec band-light" id="about" data-nav-theme="light">
      <div className="vision-glow-left" aria-hidden="true" />
      <div className="vision-glow-right" aria-hidden="true" />

      <div className="container">
        <div className="vision-top-meta">
          <div className="vision-watermark" aria-hidden="true">
            OUR VISION
          </div>
          <div className="vision-time">
            <div>[ 1.0 ] VISION</div>
            <div>TIME {clock || "00:00:00"}</div>
          </div>
        </div>

        <div className="vision-orbit-wrap">
          <svg
            className="vision-orbit-svg"
            viewBox="0 0 1400 220"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="700"
              cy="110"
              rx="660"
              ry="78"
              stroke="rgba(21,24,30,0.14)"
              strokeWidth="1"
            />
            <circle r="4.5" fill="var(--accent)">
              <animateMotion
                dur="18s"
                repeatCount="indefinite"
                path="M 40 110 A 660 78 0 1 1 1360 110 A 660 78 0 1 1 40 110"
              />
            </circle>
          </svg>

          <div className="vision-statement-box" data-reveal="">
            <h2 className="vision-statement">
              {firstPart}
              <span className="inline-wave" aria-hidden="true">
                <svg viewBox="0 0 80 28">
                  <path d="M 2 14 Q 12 2, 22 14 T 42 14 T 62 14 T 78 14" />
                </svg>
              </span>
              {secondPart}
            </h2>

            <div className="vision-cta">
              <a className="btn-sharp accent" href="#services">
                Discover more
              </a>
            </div>
          </div>
        </div>

        {features.length > 0 && (
          <div className="pillar-matrix">
            {features.map((f, i) => (
              <article className="pillar-cell" data-reveal="" key={`${f.title}-${i}`}>
                <div className="pillar-head">
                  <svg
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: resolveFeatureIcon(f.icon) }}
                  />
                  <span className="pillar-num">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
