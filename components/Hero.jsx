"use client";

import HeroCanvas from "./HeroCanvas";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Hero({ data = DEFAULT_CONTENT.hero, theme = DEFAULT_CONTENT.theme }) {
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.hero.headingLines;

  return (
    <header id="hero" data-nav-theme="dark">
      <span id="top" />
      <HeroCanvas theme={theme} />
      {theme?.vignetteEnabled !== false && <div className="hero-vignette" aria-hidden="true" />}

      <div className="hero-hud-top" aria-hidden="true">
        <span>SYS // VERTEXHAND STUDIO</span>
        <span>SOFTWARE · SAAS · AI · AUTOMATION</span>
      </div>

      <div className="container hero-inner">
        <h1>
          {lines.map((line, i) => (
            <span className="ln" key={i}>
              <span style={{ "--i": i }}>{line}</span>
            </span>
          ))}
        </h1>

        <div className="hero-right">
          {data?.scrollCueText && (
            <div className="hero-eyebrow">
              <i aria-hidden="true" />
              <span>{data.scrollCueText}</span>
            </div>
          )}
          {data?.subtitle && <p>{data.subtitle}</p>}
          <a className="hero-scroll-link" href={data?.scrollCueHref || "#about"}>
            Explore systems ↓
          </a>
        </div>
      </div>

      <div className="spectral-bar" aria-hidden="true" />
    </header>
  );
}
