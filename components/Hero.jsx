import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Hero({ data = DEFAULT_CONTENT.hero }) {
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.hero.headingLines;

  return (
    <header id="hero">
      <span id="top" />
      <div className="hero-copy">
        <h1>
          {lines.map((line, i) => (
            <span className="ln" key={i}>
              <span style={{ "--i": i }}>{line}</span>
            </span>
          ))}
        </h1>
        {data?.subtitle && <p>{data.subtitle}</p>}
      </div>
      {data?.scrollCueText && (
        <a className="cue" href={data.scrollCueHref || "#process"}>
          <span>{data.scrollCueText}</span>
          <svg viewBox="0 0 120 56" aria-hidden="true">
            <path d="M2 54 H40 Q58 54 58 36 V22 Q58 4 78 4 H118" />
          </svg>
        </a>
      )}
    </header>
  );
}
