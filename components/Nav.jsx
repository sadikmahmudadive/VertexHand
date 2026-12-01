"use client";

import { useEffect, useRef, useState } from "react";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

function splitBrandName(name) {
  const clean = (name || "VertexHand").trim();
  if (clean.includes(" ")) {
    const parts = clean.split(/\s+/);
    return [parts[0].toLowerCase(), parts.slice(1).join(" ").toLowerCase()];
  }
  const camel = clean.replace(/([a-z])([A-Z])/g, "$1 $2").split(" ");
  if (camel.length > 1) return [camel[0].toLowerCase(), camel.slice(1).join("").toLowerCase()];
  return [clean.toLowerCase(), "studio"];
}

export default function Nav({ data = DEFAULT_CONTENT.nav, meta = DEFAULT_CONTENT.meta }) {
  const [hidden, setHidden] = useState(false);
  const [lightTheme, setLightTheme] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const sync = () => {
      const y = window.scrollY;
      // Headroom: hide when scrolling down past hero top, reveal on upward scroll
      if (y < 90) {
        setHidden(false);
      } else if (y > lastY.current + 8) {
        setHidden(true);
        setDrawerOpen(false);
      } else if (y < lastY.current - 6) {
        setHidden(false);
      }
      lastY.current = y;

      // Detect whether the section currently behind the navbar center is light or dark
      const probeY = 38;
      const bands = document.querySelectorAll("[data-nav-theme]");
      let theme = "dark";
      for (const el of bands) {
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom > probeY) {
          theme = el.getAttribute("data-nav-theme") || "dark";
        }
      }
      setLightTheme(theme === "light");
    };

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    sync();
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const links = Array.isArray(data?.links) ? data.links : [];
  const [brandTop, brandBottom] = splitBrandName(meta?.brandName);
  const logoSrc = lightTheme
    ? meta?.logoDark || "/assets/vertexhand-dark.png"
    : meta?.logoLight || meta?.logoDark || "/assets/vertexhand-white.png";

  return (
    <>
      <nav
        id="brandnav"
        className={`${hidden ? "nav-hidden " : ""}${lightTheme ? "theme-light" : "theme-dark"}`}
        aria-label="Primary navigation"
      >
        <a
          className="nav-emblem"
          href="#top"
          aria-label={`${meta?.brandName || "VertexHand"} home`}
        >
          <img src={logoSrc} alt="" width="20" height="20" />
        </a>

        <div className="nav-capsule">
          <div className="nav-links">
            {links.map((link, i) => (
              <a key={`${link.href}-${i}`} href={link.href}>
                {link.label}
              </a>
            ))}
            {data?.secondaryCta?.label && (
              <a href={data.secondaryCta.href || "#stack"}>
                {data.secondaryCta.label}
              </a>
            )}
          </div>
          <button
            type="button"
            className="nav-mobile-toggle"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            {drawerOpen ? "Close ×" : "Menu ☰"}
          </button>
          {data?.primaryCta?.label && (
            <a className="nav-cta-flush" href={data.primaryCta.href || "#contact"}>
              {data.primaryCta.label}
            </a>
          )}
        </div>

        <a className="nav-wordmark" href="#top" aria-label={meta?.brandName || "VertexHand"}>
          <span>{brandTop}</span>
          <span>{brandBottom}</span>
        </a>
      </nav>

      <div className={`nav-mobile-drawer${drawerOpen ? " open" : ""}`}>
        {links.map((link, i) => (
          <a
            key={`${link.href}-${i}`}
            href={link.href}
            onClick={() => setDrawerOpen(false)}
          >
            {link.label}
          </a>
        ))}
        {data?.secondaryCta?.label && (
          <a
            href={data.secondaryCta.href || "#stack"}
            onClick={() => setDrawerOpen(false)}
          >
            {data.secondaryCta.label}
          </a>
        )}
      </div>
    </>
  );
}
