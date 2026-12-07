/* Zoho-style Dual Tinted Spotlight Cards (50/50 split directly below the Hero).
   Left: Soft Navy-Tinted (#F2F3FA) Full-Stack Cloud & SaaS spotlight.
   Right: Pale Lavender (#FBF3FA) AI & Automation Studio spotlight. */

export default function DualSpotlight() {
  return (
    <section className="z-dual-wrap" aria-label="Core engineering platforms">
      <div className="container z-dual-grid">
        <article className="z-spot-card blue" data-sr="left">
          <span className="z-spot-tag">Cloud &amp; SaaS</span>
          <div className="z-spot-brand">
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ stroke: "#1b235e" }}>
              <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
            </svg>
            <span>VertexHand Cloud</span>
          </div>
          <h2>Build, deploy, and scale connected business software</h2>
          <p>
            From multi-tenant SaaS products and Flutter mobile apps to tailored ERP,
            CRM, and POS infrastructure engineered with full data ownership.
          </p>
          <a className="z-link" href="#services">
            Explore capabilities <span aria-hidden="true">›</span>
          </a>
        </article>

        <article className="z-spot-card lavender" data-sr="right">
          <span className="z-spot-tag">AI &amp; Automation</span>
          <div className="z-spot-brand">
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ stroke: "#9b3fb5" }}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>Vertex AI &amp; Labs</span>
          </div>
          <h2>Turn manual workflows into intelligent, measurable systems</h2>
          <p>
            Embed grounded RAG assistants, approval agents, and courier/API pipelines —
            or model your automation ROI and investment scope in minutes.
          </p>
          <a className="z-link" href="#labs">
            Try VertexHand Labs <span aria-hidden="true">›</span>
          </a>
        </article>
      </div>
    </section>
  );
}
