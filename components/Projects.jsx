"use client";

import { useEffect, useRef, useState } from "react";
import SplitHeading from "./SplitHeading";
import { ART } from "@/lib/projects";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

function Visual({ p }) {
  return (
    <div className="pv" style={{ "--h": p.hue ?? 220 }}>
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

const Tags = ({ stack }) => (
  <div className="tags">{(stack || []).map((t, i) => <span key={`${t}-${i}`}>{t}</span>)}</div>
);

export default function Projects({ data = DEFAULT_CONTENT.projects }) {
  const [cat, setCat] = useState("all");
  const [openId, setOpenId] = useState(null);
  const dialog = useRef(null);

  const items = Array.isArray(data?.items) ? data.items : [];
  const rawCats = Array.isArray(data?.categories) && data.categories.length
    ? data.categories
    : DEFAULT_CONTENT.projects.categories;
  const cats = rawCats.filter((c) => c.id === "all" || items.some((p) => p.cat === c.id));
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
  const onCardKey = (e, id) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenId(id); }
  };

  return (
    <>
      <section className="sec" id="projects">
        <div className="wrap">
          {data?.kicker && <p className="kicker" data-reveal="">{data.kicker}</p>}
          <SplitHeading lines={lines} />
          {data?.lede && <p className="lede" data-reveal="">{data.lede}</p>}
          <div className="proj-filters" id="projFilters" data-reveal="" role="group" aria-label="Filter projects">
            {cats.map((c) => (
              <button
                key={c.id}
                type="button"
                className={cat === c.id ? "chip on" : "chip"}
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="proj-grid" id="projGrid">
            {items.map((p) => (
              <article
                key={p.id}
                className="proj"
                data-reveal=""
                hidden={cat !== "all" && p.cat !== cat}
                tabIndex={0}
                role="button"
                aria-label={`${p.title} — view details`}
                onClick={() => setOpenId(p.id)}
                onKeyDown={(e) => onCardKey(e, p.id)}
              >
                <Visual p={p} />
                {p.sample && <span className="sample">Sample</span>}
                <div className="pbody">
                  <span className="pcat">{p.catLabel}</span>
                  <h3>{p.title}</h3>
                  <p>{p.tagline}</p>
                  <Tags stack={p.stack} />
                  <span className="more">{data?.viewMoreLabel || "View project"} <i aria-hidden="true">→</i></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* detail popup; clicking the backdrop (the dialog itself) closes it */}
      <dialog
        id="projModal"
        aria-label="Project details"
        data-lenis-prevent=""
        ref={dialog}
        onClose={() => setOpenId(null)}
        onClick={(e) => { if (e.target === dialog.current) close(); }}
      >
        {current && (
          <>
            <button type="button" className="pclose" aria-label="Close" onClick={close}>×</button>
            <div className="pm-grid">
              <div>
                <Visual p={current} />
                {current.sample && <p className="pm-note">Sample project — shown to illustrate the kind of work we build.</p>}
              </div>
              <div className="pm-body">
                <span className="pcat">{current.catLabel}</span>
                <h3>{current.title}</h3>
                <p className="pm-desc">{current.desc}</p>
                {Array.isArray(current.highlights) && current.highlights.length > 0 && (
                  <ul className="checks">
                    {current.highlights.map((h, i) => <li key={`${h}-${i}`}>{h}</li>)}
                  </ul>
                )}
                <Tags stack={current.stack} />
                <div className="ctas left">
                  <a className="cta solid" href="#contact" onClick={close}>
                    {data?.ctaLabel || "Start a similar project"}
                  </a>
                  {current.url && (
                    <a className="cta" href={current.url} target="_blank" rel="noopener noreferrer">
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
