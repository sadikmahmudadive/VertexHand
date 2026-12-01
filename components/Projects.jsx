"use client";

import { useEffect, useRef, useState } from "react";
import SplitHeading from "./SplitHeading";
import { ART } from "@/lib/projects";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

function Visual({ p }) {
  return (
    <div className="pv" style={{ "--h": p.hue ?? 20, width: "100%", height: "100%" }}>
      {p.image ? (
        <img src={p.image} alt={p.title} loading="lazy" />
      ) : (
        <svg
          viewBox="0 0 320 200"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: ART[p.kind] || ART.web }}
        />
      )}
    </div>
  );
}

export default function Projects({ data = DEFAULT_CONTENT.projects }) {
  const [cat, setCat] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [openId, setOpenId] = useState(null);
  const dialog = useRef(null);

  const items = Array.isArray(data?.items) ? data.items : [];
  const rawCats = Array.isArray(data?.categories) && data.categories.length
    ? data.categories
    : DEFAULT_CONTENT.projects.categories;
  const cats = rawCats.filter((c) => c.id === "all" || items.some((p) => p.cat === c.id));
  const filtered = cat === "all" ? items : items.filter((p) => p.cat === cat);
  const featured = filtered.find((p) => p.id === selectedId) || filtered[0] || null;
  const current = items.find((p) => p.id === openId);

  useEffect(() => {
    const d = dialog.current;
    if (d && current && !d.open) d.showModal();
  }, [current]);

  if (data?.visible === false) return null;

  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.projects.headingLines;

  const close = () => dialog.current?.open && dialog.current.close();

  return (
    <>
      <section className="proj-dark band-dark" id="projects" data-nav-theme="dark">
        <div className="container">
          <div className="proj-top-bar">
            <div>
              <div className="kicker">
                <span className="br">[</span> 4.0 <span className="br">]</span>{" "}
                {data?.kicker || "Projects"}
              </div>
              <SplitHeading lines={lines} className="h2-editorial split" />
              {data?.lede && <p className="proj-lede" data-reveal="">{data.lede}</p>}
            </div>

            <div className="proj-filter-bar" role="group" aria-label="Filter projects">
              {cats.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`proj-filter-btn${cat === c.id ? " on" : ""}`}
                  aria-pressed={cat === c.id}
                  onClick={() => {
                    setCat(c.id);
                    setSelectedId(null);
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {featured && (
            <div className="proj-editorial">
              {/* Left: Featured dark editorial showcase card */}
              <article
                className="proj-featured"
                tabIndex={0}
                role="button"
                aria-label={`${featured.title} — view project details`}
                onClick={() => setOpenId(featured.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenId(featured.id);
                  }
                }}
              >
                <div className="proj-featured-media">
                  <Visual p={featured} />
                </div>
                <div className="proj-featured-scrim" aria-hidden="true" />
                <div className="proj-featured-body">
                  <div className="proj-meta-row">
                    <span className="proj-dot" aria-hidden="true" />
                    <span>{featured.catLabel}</span>
                    {featured.sample && <span>· SAMPLE</span>}
                  </div>
                  <h3>{featured.title}</h3>
                  <p>{featured.tagline}</p>
                  <span className="proj-read-more">
                    {data?.viewMoreLabel || "View project"} →
                  </span>
                </div>
              </article>

              {/* Right: Hairline-separated compact stacked feed */}
              <div className="proj-feed-list" role="list">
                {filtered.map((p, idx) => {
                  const isSelected = featured?.id === p.id;
                  return (
                    <div
                      key={p.id}
                      role="listitem"
                      tabIndex={0}
                      className={`proj-feed-row${isSelected ? " selected" : ""}`}
                      onMouseEnter={() => setSelectedId(p.id)}
                      onClick={() => setOpenId(p.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setOpenId(p.id);
                        }
                      }}
                    >
                      <div className="proj-feed-meta">
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                          <span className="proj-dot" aria-hidden="true" />
                          <span>{String(idx + 1).padStart(2, "0")} · {p.catLabel}</span>
                        </span>
                        <span className="proj-feed-tag">
                          {idx === 0 ? "FEATURED" : p.cat.toUpperCase()}
                        </span>
                      </div>
                      <h4>{p.title}</h4>
                      <p>{p.tagline}</p>
                      <div className="proj-feed-foot">
                        <div className="proj-stack-inline">
                          {(p.stack || []).slice(0, 4).map((t, ti) => (
                            <span key={`${t}-${ti}`}>{t}</span>
                          ))}
                        </div>
                        <span style={{ font: "400 10.5px/1 var(--mono)", color: "var(--accent)", letterSpacing: "0.1em" }}>
                          INSPECT ↗
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sharp architectural detail modal */}
      <dialog
        id="projModal"
        aria-label="Project details"
        data-lenis-prevent=""
        ref={dialog}
        onClose={() => setOpenId(null)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        {current && (
          <>
            <button type="button" className="pclose" aria-label="Close" onClick={close}>
              ×
            </button>
            <div className="pm-grid">
              <div className="pm-visual">
                <Visual p={current} />
              </div>
              <div className="pm-body">
                <div className="kicker" style={{ marginBottom: 10 }}>
                  <span className="br">[</span> {current.cat.toUpperCase()} <span className="br">]</span>{" "}
                  {current.catLabel}
                </div>
                <h3>{current.title}</h3>
                <p className="pm-desc">{current.desc}</p>
                {Array.isArray(current.highlights) && current.highlights.length > 0 && (
                  <ul className="pm-checks">
                    {current.highlights.map((h, i) => (
                      <li key={`${h}-${i}`}>{h}</li>
                    ))}
                  </ul>
                )}
                <div className="pm-tags">
                  {(current.stack || []).map((t, i) => (
                    <span key={`${t}-${i}`}>{t}</span>
                  ))}
                </div>
                <div className="pm-ctas">
                  <a className="btn-sharp accent" href="#contact" onClick={close}>
                    {data?.ctaLabel || "Start a similar project"}
                  </a>
                  {current.url && (
                    <a
                      className="btn-sharp outline-dark"
                      href={current.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {data?.liveSiteLabel || "Visit live site ↗"}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
