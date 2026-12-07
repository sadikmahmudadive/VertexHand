import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Clean, static, zero-animation Zoho-inspired Hero section.
   Left column: Editorial <h1> headline, crisp subheadline, crimson red primary CTA,
   and secondary cobalt blue action link.
   Right column: Floating white "FEATURED PRODUCTS & WORK" 2x3 directory card. */

const APP_BADGES = [
  {
    bg: "#edeff9",
    stroke: "#1b235e",
    svg: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  },
  {
    bg: "#fef1f0",
    stroke: "#f0483e",
    svg: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  },
  {
    bg: "#edf9f3",
    stroke: "#22a06b",
    svg: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
  },
  {
    bg: "#fff6e0",
    stroke: "#ffb300",
    svg: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  },
  {
    bg: "#f3f1fe",
    stroke: "#5b47d6",
    svg: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  },
  {
    bg: "#eaf7f8",
    stroke: "#0e8590",
    svg: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  },
];

export default function Hero({
  data = DEFAULT_CONTENT.hero,
  projects = DEFAULT_CONTENT.projects,
  onSelectProject,
}) {
  const lines =
    Array.isArray(data?.headingLines) && data.headingLines.length
      ? data.headingLines
      : DEFAULT_CONTENT.hero.headingLines;

  const featuredApps = (Array.isArray(projects?.items) ? projects.items : []).slice(0, 6);
  const noteText =
    data?.scrollCueText ||
    "Custom ERP, SaaS & Mobile · AI & Workflow Automation · Managed Cloud & Support";
  const noteParts = noteText.split("·").map((s) => s.trim()).filter(Boolean);

  return (
    <section className="z-hero" id="hero" aria-labelledby="hero-heading">
      <span id="top" />
      <div className="container z-hero-grid">
        <div className="z-hero-copy">
          <h1 id="hero-heading">
            {lines.map((line, i) => (
              <span key={i} className="z-hero-line">
                {line}
              </span>
            ))}
          </h1>

          {data?.subtitle && <p className="z-hero-lead">{data.subtitle}</p>}

          <div className="z-hero-actions">
            <a className="z-btn red" href={data?.primaryCtaHref || "#contact"}>
              {data?.primaryCtaLabel || "Start a project"} <span aria-hidden="true">›</span>
            </a>
            <a className="z-link" href={data?.secondaryCtaHref || "#labs"}>
              {data?.secondaryCtaLabel || "Estimate ROI & scope"} <span aria-hidden="true">›</span>
            </a>
          </div>

          {noteParts.length > 0 && (
            <div className="z-hero-note" aria-label="Core studio highlights">
              {noteParts.map((part, idx) => (
                <span key={`${part}-${idx}`}>
                  {idx > 0 ? "·  " : ""}
                  {part}
                </span>
              ))}
            </div>
          )}
        </div>

        <aside className="z-featured-card" aria-label="Featured products and work">
          <div className="z-featured-head">
            {data?.featuredHeading || "Featured Products & Work"}
          </div>

          <div className="z-featured-grid">
            {featuredApps.map((app, i) => {
              const badge = APP_BADGES[i % APP_BADGES.length];
              return (
                <a
                  key={app.id || `${app.title}-${i}`}
                  href="#projects"
                  className="z-app-item"
                  onClick={(e) => {
                    if (onSelectProject && app.id) {
                      e.preventDefault();
                      onSelectProject(app.id);
                    }
                  }}
                >
                  <span
                    className="z-app-icon"
                    style={{ background: badge.bg }}
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      style={{ stroke: badge.stroke }}
                      dangerouslySetInnerHTML={{ __html: badge.svg }}
                    />
                  </span>
                  <span className="z-app-info">
                    <strong>{app.title}</strong>
                    <span>{app.tagline}</span>
                  </span>
                  <span className="z-app-chev" aria-hidden="true">
                    ›
                  </span>
                </a>
              );
            })}
          </div>

          <div className="z-featured-foot">
            <a className="z-link" href={data?.scrollCueHref || "#projects"}>
              {data?.featuredFootLabel || "Explore all products & work"} <span aria-hidden="true">›</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
