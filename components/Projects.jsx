"use client";

import { useEffect, useRef, useState } from "react";
import { ART } from "@/lib/projects";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

function Visual({ p }) {
  return (
    <div className="pv" style={{ "--h": p.hue ?? 208, width: "100%", height: "100%" }}>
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

export default function Projects({
  data = DEFAULT_CONTENT.projects,
  externalOpenId = null,
  onClearExternalOpen,
}) {
  const [cat, setCat] = useState("all");
  const [openId, setOpenId] = useState(null);
  const dialog = useRef(null);

  const items = Array.isArray(data?.items) ? data.items : [];
  const rawCats =
    Array.isArray(data?.categories) && data.categories.length
      ? data.categories
      : DEFAULT_CONTENT.projects.categories;
  const cats = rawCats.filter((c) => c.id === "all" || items.some((p) => p.cat === c.id));
  const filtered = cat === "all" ? items : items.filter((p) => p.cat === cat);
  const activeId = externalOpenId || openId;
  const current = items.find((p) => p.id === activeId);

  useEffect(() => {
    const d = dialog.current;
    if (d && current && !d.open) d.showModal();
  }, [current]);

  if (data?.visible === false) return null;

  const lines =
    Array.isArray(data?.headingLines) && data.headingLines.length
      ? data.headingLines
      : DEFAULT_CONTENT.projects.headingLines;

  const close = () => {
    if (dialog.current?.open) dialog.current.close();
    setOpenId(null);
    onClearExternalOpen?.();
  };

  return (
    <>
      <section className="z-proj-band" id="projects" aria-labelledby="projects-heading">
        <div className="container">
          <div className="z-sec-head" data-sr="up">
            <div>
              <div className="z-eyebrow">{data?.kicker || "Products & Selected Work"}</div>
              <h2 className="z-h2" id="projects-heading">
                {lines.join(" ")}
              </h2>
              {data?.lede && <p className="z-sub">{data.lede}</p>}
            </div>

            <div className="z-filter-bar" role="group" aria-label="Filter products and projects">
              {cats.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`z-filter-btn${cat === c.id ? " on" : ""}`}
                  aria-pressed={cat === c.id}
                  onClick={() => setCat(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="z-proj-grid">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="z-proj-card"
                data-sr="up"
                tabIndex={0}
                role="button"
                aria-label={`${p.title} — view details`}
                onClick={() => setOpenId(p.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenId(p.id);
                  }
                }}
              >
                <div className="z-proj-media">
                  <Visual p={p} />
                  {p.sample && <span className="z-proj-badge">Sample</span>}
                </div>
                <div className="z-proj-body">
                  <span className="z-proj-cat">{p.catLabel}</span>
                  <h3>{p.title}</h3>
                  <p>{p.tagline}</p>
                  {Array.isArray(p.stack) && p.stack.length > 0 && (
                    <div className="z-proj-tags">
                      {p.stack.slice(0, 4).map((t, ti) => (
                        <span key={`${t}-${ti}`}>{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="z-proj-more">
                    <span className="z-link">
                      {data?.viewMoreLabel || "View details"} <span aria-hidden="true">›</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <dialog
        id="projModal"
        aria-label="Project details"
        ref={dialog}
        onClose={() => {
          setOpenId(null);
          onClearExternalOpen?.();
        }}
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
                <div className="z-eyebrow" style={{ color: "var(--blue)", marginBottom: 6 }}>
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
                {Array.isArray(current.stack) && current.stack.length > 0 && (
                  <div className="z-proj-tags">
                    {current.stack.map((t, i) => (
                      <span key={`${t}-${i}`}>{t}</span>
                    ))}
                  </div>
                )}
                <div className="pm-ctas">
                  <a className="z-btn red" href="#contact" onClick={close}>
                    {data?.ctaLabel || "Start a similar project"} <span aria-hidden="true">›</span>
                  </a>
                  {current.url && (
                    <a
                      className="z-btn blue-outline"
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
