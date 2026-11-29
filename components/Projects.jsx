"use client";

import { useEffect, useRef, useState } from "react";
import SplitHeading from "./SplitHeading";
import { PROJECTS, CATS, ART } from "@/lib/projects";

function Visual({ p }) {
  return (
    <div className="pv" style={{ "--h": p.hue }}>
      {p.image ? (
        <img src={p.image} alt={p.title} loading="lazy" />
      ) : (
        <svg viewBox="0 0 320 200" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART[p.kind] }} />
      )}
    </div>
  );
}

const Tags = ({ stack }) => (
  <div className="tags">{stack.map((t) => <span key={t}>{t}</span>)}</div>
);

export default function Projects() {
  const [cat, setCat] = useState("all");
  const [openId, setOpenId] = useState(null);
  const dialog = useRef(null);
  const cats = CATS.filter(([id]) => id === "all" || PROJECTS.some((p) => p.cat === id));
  const current = PROJECTS.find((p) => p.id === openId);

  useEffect(() => {
    const d = dialog.current;
    if (current && !d.open) d.showModal();
  }, [current]);

  const close = () => dialog.current?.open && dialog.current.close();
  const onCardKey = (e, id) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpenId(id); }
  };

  return (
    <>
      <section className="sec" id="projects">
        <div className="wrap">
          <p className="kicker" data-reveal="">Projects</p>
          <SplitHeading lines={["Built, shipped, running."]} />
          <p className="lede" data-reveal="">Live products we've designed, built and shipped. Pick one for the details.</p>
          <div className="proj-filters" id="projFilters" data-reveal="" role="group" aria-label="Filter projects">
            {cats.map(([id, label]) => (
              <button key={id} type="button" className={cat === id ? "chip on" : "chip"} aria-pressed={cat === id} onClick={() => setCat(id)}>
                {label}
              </button>
            ))}
          </div>
          <div className="proj-grid" id="projGrid">
            {PROJECTS.map((p) => (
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
                  <span className="more">View project <i aria-hidden="true">→</i></span>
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
                <ul className="checks">{current.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                <Tags stack={current.stack} />
                <div className="ctas left">
                  <a className="cta solid" href="#contact" onClick={close}>Start a similar project</a>
                  {current.url && <a className="cta" href={current.url} target="_blank" rel="noopener">Visit live site ↗</a>}
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
