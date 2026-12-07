import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Brand Amber-Gold All-in-One Suite Band (#FFB300), fully CMS-editable via /admin. */

export default function SuiteBanner({ data = DEFAULT_CONTENT.suite }) {
  if (data?.visible === false) return null;

  return (
    <section className="z-suite-band" id="suite" aria-label={data?.title || "VertexHand Suite"}>
      <div className="container z-suite-grid">
        <div className="z-suite-left" data-sr="left">
          <div className="z-suite-cube" aria-hidden="true">
            <svg viewBox="0 0 64 64">
              <polygon points="32 6 56 20 56 44 32 58 8 44 8 20" />
              <polyline points="8 20 32 34 56 20" />
              <line x1="32" y1="34" x2="32" y2="58" />
              <polygon points="32 16 45 23.5 45 38.5 32 46 19 38.5 19 23.5" opacity="0.45" />
            </svg>
          </div>
          <div>
            {data?.eyebrow && (
              <div className="z-eyebrow" style={{ color: "#222" }}>
                {data.eyebrow}
              </div>
            )}
            <h2>{data?.title || "VertexHand Suite"}</h2>
            {data?.subtitle && <p className="z-suite-sub">{data.subtitle}</p>}
            {data?.description && <p className="z-suite-desc">{data.description}</p>}
            {data?.ctaLabel && (
              <a className="z-btn red" href={data?.ctaHref || "#projects"}>
                {data.ctaLabel} <span aria-hidden="true">›</span>
              </a>
            )}
          </div>
        </div>

        <div className="z-suite-right" data-sr="right" data-sr-delay="110">
          <div className="z-quote-badge" aria-hidden="true">
            &ldquo;
          </div>
          {data?.quote && <blockquote className="z-suite-quote">{data.quote}</blockquote>}
          <div className="z-suite-author">
            <div className="z-suite-avatar" aria-hidden="true">
              {data?.authorInitials || "VH"}
            </div>
            <div>
              <strong>{data?.authorName || "VertexHand Engineering"}</strong>
              <span>{data?.authorRole || "Software, SaaS, AI & Automation Studio · Dhaka"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
