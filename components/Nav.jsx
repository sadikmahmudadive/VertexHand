"use client";

import { useEffect, useState } from "react";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Nav({ data = DEFAULT_CONTENT.nav, meta = DEFAULT_CONTENT.meta }) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 380);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = Array.isArray(data?.links) ? data.links : [];
  const secondaryCta =
    data?.secondaryCta?.label &&
    data.secondaryCta.href !== "/admin" &&
    data.secondaryCta.label.trim().toLowerCase() !== "admin"
      ? data.secondaryCta
      : null;
  const logoSrc = meta?.logoDark || meta?.logoLight || "/assets/vertexhand-dark.png";
  const brandName = meta?.brandName || "VertexHand";

  return (
    <>
      <header className="z-nav" id="brandnav">
        <div className="container z-nav-inner">
          <div className="z-nav-left">
            <a className="z-brand" href="#top" aria-label={`${brandName} home`}>
              <img src={logoSrc} alt="" width="28" height="28" />
              <span>{brandName}</span>
            </a>

            <nav className="z-nav-links" aria-label="Primary navigation">
              {links.map((link, i) => (
                <a key={`${link.href}-${i}`} href={link.href}>
                  {link.label}
                </a>
              ))}
              {secondaryCta && (
                <a href={secondaryCta.href || "#stack"}>
                  {secondaryCta.label}
                </a>
              )}
            </nav>
          </div>

          <div className="z-nav-right">
            <a className="z-nav-signin" href="/admin">
              Admin
            </a>
            {data?.primaryCta?.label && (
              <a
                className={`z-btn sm ${scrolledPastHero ? "red" : "red-outline"}`}
                href={data.primaryCta.href || "#contact"}
              >
                {data.primaryCta.label}
              </a>
            )}
            <button
              type="button"
              className="z-menu-btn"
              aria-expanded={drawerOpen}
              aria-label="Toggle menu"
              onClick={() => setDrawerOpen((v) => !v)}
            >
              {drawerOpen ? "Close ×" : "Menu ☰"}
            </button>
          </div>
        </div>
      </header>

      <nav
        className={`z-mobile-drawer${drawerOpen ? " open" : ""}`}
        aria-label="Mobile navigation"
      >
        {links.map((link, i) => (
          <a
            key={`${link.href}-${i}`}
            href={link.href}
            onClick={() => setDrawerOpen(false)}
          >
            {link.label}
          </a>
        ))}
        {secondaryCta && (
          <a
            href={secondaryCta.href || "#stack"}
            onClick={() => setDrawerOpen(false)}
          >
            {secondaryCta.label}
          </a>
        )}
        <a href="/admin" onClick={() => setDrawerOpen(false)}>
          Admin Portal
        </a>
      </nav>
    </>
  );
}
