"use client";

import { useEffect, useRef, useState } from "react";
import SplitHeading from "./SplitHeading";
import MaquetteCanvas from "./MaquetteCanvas";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { resolveServiceIcon } from "@/lib/icons";

const PILLAR_GROUPS = [
  {
    code: "2.1",
    tag: "MOBILE & WEB PLATFORMS",
    title: "Consumer apps & high-speed web",
    lead: "Precision-crafted Flutter & native apps paired with search-ready React and Next.js web platforms.",
    matchIndices: [0, 1],
  },
  {
    code: "2.2",
    tag: "COMMERCE & POINT OF SALE",
    title: "E-commerce & live retail checkout",
    lead: "Online storefronts and shop-floor POS terminals running on one synchronized real-time inventory.",
    matchIndices: [2, 5],
  },
  {
    code: "2.3",
    tag: "ENTERPRISE OPERATIONS",
    title: "ERP, CRM, HRM & custom systems",
    lead: "Tailored internal operations software that replaces fragile spreadsheets across finance, teams, and clients.",
    matchIndices: [3, 4, 6, 7],
  },
  {
    code: "2.4",
    tag: "CONNECTED HARDWARE & CLOUD",
    title: "IoT telemetry, hosting & domains",
    lead: "Embedded firmware and sensor gateways wired to live dashboards, hosted and monitored by our team.",
    matchIndices: [8, 9],
  },
];

export default function Services({
  data = DEFAULT_CONTENT.services,
  theme = DEFAULT_CONTENT.theme,
}) {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const onScroll = () => {
      if (window.innerWidth <= 960) return;
      const rect = track.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      if (rect.top > window.innerHeight * 0.3 || rect.bottom < window.innerHeight * 0.3) {
        return;
      }
      const p = Math.min(Math.max(-rect.top / total, 0), 0.999);
      const idx = Math.min(PILLAR_GROUPS.length - 1, Math.floor(p * PILLAR_GROUPS.length));
      setActive(idx);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (data?.visible === false) return null;

  const items = Array.isArray(data?.items) ? data.items : [];
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.services.headingLines;

  const currentGroup = PILLAR_GROUPS[active] || PILLAR_GROUPS[0];
  const groupItems = currentGroup.matchIndices
    .map((idx) => items[idx])
    .filter(Boolean);
  const displayItems = groupItems.length ? groupItems : items.slice(0, 3);

  const jumpToPillar = (idx) => {
    setActive(idx);
    const track = trackRef.current;
    if (!track || window.innerWidth <= 960) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const total = Math.max(track.offsetHeight - window.innerHeight, 1);
    const targetY = top + (total * (idx + 0.35)) / PILLAR_GROUPS.length;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, { duration: 0.9 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section className="svc-sec band-light" id="services" data-nav-theme="light">
      <div className="container">
        <div className="sec-intro-split">
          <div>
            <div className="kicker">
              <span className="br">[</span> 2.0 <span className="br">]</span>{" "}
              {data?.kicker || "Services"}
            </div>
            <SplitHeading lines={lines} className="h2-editorial split" />
          </div>
          <p data-reveal="">
            Operational software across mobile, web, enterprise systems, and connected
            devices — designed, engineered, and hosted under one roof.
          </p>
        </div>

        {/* Sticky 4-step monochrome isometric maquette showcase */}
        <div className="svc-showcase-track" ref={trackRef}>
          <div className="svc-showcase-sticky">
            <div className="svc-split">
              <MaquetteCanvas activeIndex={active} theme={theme} />

              <div className="svc-detail">
                <div className="svc-tabs" role="tablist" aria-label="Service domains">
                  {PILLAR_GROUPS.map((g, idx) => (
                    <button
                      key={g.code}
                      type="button"
                      role="tab"
                      aria-selected={active === idx}
                      className={`svc-tab${active === idx ? " active" : ""}`}
                      onClick={() => jumpToPillar(idx)}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </button>
                  ))}
                </div>

                <div className="kicker" style={{ marginBottom: 14 }}>
                  <span className="br">[</span> {currentGroup.code} <span className="br">]</span>{" "}
                  {currentGroup.tag}
                </div>
                <h3>{currentGroup.title}</h3>
                <p className="svc-detail-lead">{currentGroup.lead}</p>

                <div className="svc-feature-rows">
                  {displayItems.map((item, i) => (
                    <div className="svc-feature-row" key={`${item.title}-${i}`}>
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{ __html: resolveServiceIcon(item.icon) }}
                      />
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.text}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <a className="btn-sharp accent" href="#contact">
                  Get in contact
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Complete hairline architectural services matrix (all CMS services) */}
        <div className="svc-catalog-head">
          <div className="kicker" style={{ marginBottom: 0 }}>
            <span className="br">[</span> 2.5 <span className="br">]</span> FULL CAPABILITY INDEX
          </div>
          <span style={{ font: "400 11px/1 var(--mono)", color: "var(--muted)", letterSpacing: "0.1em" }}>
            {String(items.length).padStart(2, "0")} DISCIPLINES
          </span>
        </div>
        <div className="svc-matrix">
          {items.map((item, i) => (
            <article className="svc-cell" data-reveal="" key={`${item.title}-${i}`}>
              <div className="svc-cell-top">
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: resolveServiceIcon(item.icon) }}
                />
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
