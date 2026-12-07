/* Brand Amber-Gold All-in-One Suite Band (#FFB300), inspired by zoho.com's Zoho One section.
   Features a 2-column grid split by a subtle vertical dashed rule:
   Left: Isometric wireframe cube emblem + VertexHand Suite positioning + crimson red CTA.
   Right: Black circular quote badge + engineering philosophy quote + studio leadership attribution. */

export default function SuiteBanner() {
  return (
    <section className="z-suite-band" aria-label="VertexHand Connected Ecosystem">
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
            <div className="z-eyebrow" style={{ color: "#222" }}>
              Connected Ecosystem
            </div>
            <h2>VertexHand Suite</h2>
            <p className="z-suite-sub">The operating system for growing businesses</p>
            <p className="z-suite-desc">
              Unify commerce, workforce, inventory, and custom enterprise workflows under
              one engineering roof — from FBecommerce, VertexHand HRM, and PetMaya to
              bespoke ERP platforms built around your exact operations.
            </p>
            <a className="z-btn red" href="#projects">
              Explore the suite <span aria-hidden="true">›</span>
            </a>
          </div>
        </div>

        <div className="z-suite-right" data-sr="right" data-sr-delay="110">
          <div className="z-quote-badge" aria-hidden="true">
            &ldquo;
          </div>
          <blockquote className="z-suite-quote">
            Software should simplify operations, not add friction. We build fast,
            connected systems designed to feel effortless on day one and remain easy to
            extend in year five.
          </blockquote>
          <div className="z-suite-author">
            <div className="z-suite-avatar" aria-hidden="true">
              VH
            </div>
            <div>
              <strong>VertexHand Engineering</strong>
              <span>Software, SaaS, AI &amp; Automation Studio · Dhaka</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
