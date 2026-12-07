"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { resolveServiceIcon } from "@/lib/icons";
import { LABS_TOOLS_CATALOG, slugify } from "@/lib/catalog";

const PRODUCT_ICONS = [
  {
    color: "#1b235e",
    svg: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  },
  {
    color: "#f0483e",
    svg: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  },
  {
    color: "#0d9488",
    svg: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
  },
  {
    color: "#d97706",
    svg: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  },
  {
    color: "#4f46e5",
    svg: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  },
  {
    color: "#0284c7",
    svg: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  },
];

const LABS_TOOLS = LABS_TOOLS_CATALOG.map((t) => ({
  id: t.slug,
  overline: t.overline,
  title: t.title,
  desc: t.summary,
  badge: t.badge,
  href: `/labs/${t.slug}`,
  color: t.color,
  svg: t.svg,
}));

function resolveNavHref(href) {
  if (!href) return "/";
  if (href === "#contact") return "#contact";
  if (href.startsWith("#")) return `/${href}`;
  return href;
}

function linkToMegaTab(href) {
  const h = (href || "").trim().toLowerCase();
  if (h === "#projects") return "products";
  if (h === "#services") return "capabilities";
  if (h === "#industries") return "industries";
  if (h === "#labs") return "ai";
  return null;
}

export default function Nav({
  data = DEFAULT_CONTENT.nav,
  meta = DEFAULT_CONTENT.meta,
  content = DEFAULT_CONTENT,
  onSelectProject,
}) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [megaTab, setMegaTab] = useState(null); // null | "products" | "capabilities" | "suite" | "industries" | "ai"
  const [activeCat, setActiveCat] = useState("all");
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 380);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!megaTab) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMegaTab(null);
    };
    const onResize = () => {
      if (window.innerWidth <= 960) setMegaTab(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [megaTab]);

  const openMega = (tab) => {
    if (megaTab === tab) {
      setMegaTab(null);
    } else {
      setMegaTab(tab);
      setActiveCat("all");
      setQuery("");
    }
  };

  const switchMegaTab = (tab) => {
    setMegaTab(tab);
    setActiveCat("all");
    setQuery("");
  };

  const links = Array.isArray(data?.links) ? data.links : [];
  const secondaryCta =
    data?.secondaryCta?.label &&
    data.secondaryCta.href !== "/admin" &&
    data.secondaryCta.label.trim().toLowerCase() !== "admin"
      ? data.secondaryCta
      : null;
  const logoSrc = meta?.logoDark || meta?.logoLight || "/assets/vertexhand-dark.png";
  const brandName = meta?.brandName || "VertexHand";

  const projectItems = content?.projects?.items || DEFAULT_CONTENT.projects.items;
  const projectCats = content?.projects?.categories || DEFAULT_CONTENT.projects.categories;
  const serviceItems = content?.services?.items || DEFAULT_CONTENT.services.items;
  const industryItems = content?.industries?.items || DEFAULT_CONTENT.industries.items;
  const insightItems = content?.labs?.insights || DEFAULT_CONTENT.labs.insights;
  const suiteData = content?.suite || DEFAULT_CONTENT.suite;

  // Build sidebar categories & cards for the active mega-menu tab
  const megaModel = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchesQuery = (title, desc, extra = "") =>
      !q ||
      title.toLowerCase().includes(q) ||
      desc.toLowerCase().includes(q) ||
      extra.toLowerCase().includes(q);

    if (megaTab === "products") {
      const cats = [
        { id: "all", label: "Featured & Recent Launches" },
        ...projectCats
          .filter((c) => c.id !== "all")
          .map((c) => ({ id: c.id, label: c.label })),
      ];
      const cards = projectItems
        .filter((p) => (activeCat === "all" || p.cat === activeCat) && matchesQuery(p.title, p.tagline || p.desc || "", p.catLabel || ""))
        .map((p, idx) => {
          const ic = PRODUCT_ICONS[idx % PRODUCT_ICONS.length];
          return {
            id: p.id,
            overline: brandName,
            title: p.title,
            desc: p.tagline || p.desc,
            badge: p.cat === "products" ? "SAAS" : p.sample ? "SUITE" : "LIVE",
            cta: "EXPLORE",
            color: ic.color,
            svg: ic.svg,
            href: `/products/${p.id || slugify(p.title)}`,
          };
        });
      return {
        heading: cats.find((c) => c.id === activeCat)?.label || "Featured Products & Work",
        cats,
        cards,
        ctaLabel: "Explore all products",
        ctaHref: "/#projects",
      };
    }

    if (megaTab === "capabilities") {
      const cats = [
        { id: "all", label: "All Capabilities" },
        { id: "platforms", label: "SaaS, Web & Mobile" },
        { id: "enterprise", label: "ERP, CRM & Automation" },
        { id: "cloud", label: "Cloud, Data & Security" },
      ];
      const bucketOf = (s) => {
        const txt = `${s.title} ${s.icon}`.toLowerCase();
        if (/saas|web|mobile|ui|ux|commerce/.test(txt)) return "platforms";
        if (/erp|crm|ai|automation|api/.test(txt)) return "enterprise";
        return "cloud";
      };
      const cards = serviceItems
        .filter((s) => (activeCat === "all" || bucketOf(s) === activeCat) && matchesQuery(s.title, s.text || ""))
        .map((s, idx) => ({
          id: `${s.title}-${idx}`,
          overline: "Capability",
          title: s.title,
          desc: s.text,
          badge: "",
          cta: "LEARN MORE",
          color: PRODUCT_ICONS[idx % PRODUCT_ICONS.length].color,
          svg: resolveServiceIcon(s.icon),
          href: `/capabilities/${slugify(s.title)}`,
        }));
      return {
        heading: cats.find((c) => c.id === activeCat)?.label || "All Capabilities",
        cats,
        cards,
        ctaLabel: "Explore capabilities",
        ctaHref: "/#services",
      };
    }

    if (megaTab === "suite") {
      const cats = [
        { id: "all", label: "VertexHand Ecosystem" },
        { id: "products", label: "Core SaaS Products" },
        { id: "custom", label: "Enterprise & Custom" },
      ];
      const suiteCards = [
        {
          id: "suite-all",
          overline: suiteData.eyebrow || "Connected Ecosystem",
          title: suiteData.title || "VertexHand Suite",
          desc: suiteData.description || "Unify commerce, workforce, inventory, and custom enterprise workflows.",
          badge: "SUITES",
          cta: "EXPLORE SUITE",
          color: "#d97706",
          svg: '<polygon points="12 2 22 8 22 16 12 22 2 16 2 8"/><polyline points="2 8 12 14 22 8"/><line x1="12" y1="14" x2="12" y2="22"/>',
          href: "/suite",
          group: "all",
        },
        ...projectItems.map((p, idx) => ({
          id: `suite-${p.id}`,
          overline: p.catLabel || "Suite Module",
          title: p.title,
          desc: p.tagline,
          badge: p.cat === "products" ? "SUITES" : "SYSTEM",
          cta: "INSPECT",
          color: PRODUCT_ICONS[idx % PRODUCT_ICONS.length].color,
          svg: PRODUCT_ICONS[idx % PRODUCT_ICONS.length].svg,
          href: `/products/${p.id || slugify(p.title)}`,
          group: p.cat === "products" ? "products" : "custom",
        })),
      ].filter((c) => (activeCat === "all" || c.group === activeCat) && matchesQuery(c.title, c.desc || ""));

      return {
        heading: cats.find((c) => c.id === activeCat)?.label || "VertexHand Suite",
        cats,
        cards: suiteCards,
        ctaLabel: "Explore the suite",
        ctaHref: "/suite",
      };
    }

    if (megaTab === "industries") {
      const cats = [
        { id: "all", label: "All Industries" },
        { id: "commerce", label: "Commerce & Retail" },
        { id: "industrial", label: "RMG, Mfg & Logistics" },
        { id: "services", label: "Care, Education & Services" },
      ];
      const bucketOf = (ind) => {
        const txt = `${ind.name} ${ind.solution}`.toLowerCase();
        if (/commerce|retail|restaurant/.test(txt)) return "commerce";
        if (/textile|rmg|manufactur|logistics/.test(txt)) return "industrial";
        return "services";
      };
      const cards = industryItems
        .filter((ind) => (activeCat === "all" || bucketOf(ind) === activeCat) && matchesQuery(ind.name, ind.desc || "", ind.solution || ""))
        .map((ind, idx) => ({
          id: `${ind.name}-${idx}`,
          overline: "Industry",
          title: ind.name,
          desc: ind.desc,
          badge: ind.solution,
          cta: "VIEW SECTOR",
          color: PRODUCT_ICONS[idx % PRODUCT_ICONS.length].color,
          svg: PRODUCT_ICONS[idx % PRODUCT_ICONS.length].svg,
          href: `/industries/${slugify(ind.name)}`,
        }));
      return {
        heading: cats.find((c) => c.id === activeCat)?.label || "Industries We Serve",
        cats,
        cards,
        ctaLabel: "Explore all industries",
        ctaHref: "/#industries",
      };
    }

    if (megaTab === "ai") {
      const cats = [
        { id: "all", label: "All AI & Labs Tools" },
        { id: "tools", label: "Interactive Calculators" },
        { id: "insights", label: "Engineering Insights" },
      ];
      const insightCards = insightItems.map((art, idx) => ({
        id: art.id || `ins-${idx}`,
        overline: art.category || "Insight",
        title: art.title,
        desc: art.summary,
        badge: "GUIDE",
        cta: "READ INSIGHT",
        color: "#1b235e",
        svg: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
        href: `/labs/${art.id || slugify(art.title)}`,
        group: "insights",
      }));
      const allCards = [
        ...LABS_TOOLS.map((t) => ({ ...t, cta: "TRY NOW", group: "tools" })),
        ...insightCards,
      ].filter((c) => (activeCat === "all" || c.group === activeCat) && matchesQuery(c.title, c.desc || ""));

      return {
        heading: cats.find((c) => c.id === activeCat)?.label || "AI & VertexHand Labs",
        cats,
        cards: allCards,
        ctaLabel: "Open VertexHand Labs",
        ctaHref: "/#labs",
      };
    }

    return null;
  }, [megaTab, activeCat, query, projectItems, projectCats, serviceItems, industryItems, insightItems, suiteData, brandName]);

  return (
    <>
      <header className="z-nav" id="brandnav">
        <div className="container z-nav-inner">
          <div className="z-nav-left">
            <Link
              className="z-brand"
              href="/"
              aria-label={`${brandName} home`}
              onClick={() => setMegaTab(null)}
            >
              <img src={logoSrc} alt="" width="28" height="28" />
              <span>{brandName}</span>
            </Link>

            <nav className="z-nav-links" aria-label="Primary navigation">
              {links.map((link, i) => {
                const targetTab = linkToMegaTab(link.href);
                if (targetTab) {
                  const isOpen = megaTab === targetTab;
                  return (
                    <button
                      key={`${link.href}-${i}`}
                      type="button"
                      className={`z-nav-trigger${isOpen ? " on" : ""}`}
                      aria-expanded={isOpen}
                      onClick={() => openMega(targetTab)}
                    >
                      <span>{link.label}</span>
                      <svg className="z-nav-chev" viewBox="0 0 12 12" aria-hidden="true">
                        <polyline points="2.5 4.2 6 7.8 9.5 4.2" />
                      </svg>
                    </button>
                  );
                }
                return (
                  <Link
                    key={`${link.href}-${i}`}
                    href={resolveNavHref(link.href)}
                    onClick={() => setMegaTab(null)}
                  >
                    {link.label}
                  </Link>
                );
              })}
              {secondaryCta && (
                <Link
                  href={resolveNavHref(secondaryCta.href || "#stack")}
                  onClick={() => setMegaTab(null)}
                >
                  {secondaryCta.label}
                </Link>
              )}
            </nav>
          </div>

          <div className="z-nav-right">
            {data?.primaryCta?.label && (
              <a
                className={`z-btn sm ${scrolledPastHero ? "red" : "red-outline"}`}
                href={data.primaryCta.href || "#contact"}
                onClick={() => setMegaTab(null)}
              >
                {data.primaryCta.label}
              </a>
            )}
            <button
              type="button"
              className={`z-menu-btn${drawerOpen ? " open" : ""}`}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <span className="z-bar" aria-hidden="true" />
              <span className="z-bar" aria-hidden="true" />
              <span className="z-bar" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div id="zScrollProgress" className="z-scroll-progress" aria-hidden="true" />
      </header>

      {/* Zoho-Style Full-Width Mega-Menu Sub-Navigation */}
      {megaTab && megaModel && (
        <>
          <div
            className="z-mega-backdrop"
            aria-hidden="true"
            onClick={() => setMegaTab(null)}
          />
          <div
            className="z-mega-panel"
            role="region"
            aria-label={`${megaModel.heading} navigation`}
          >
            {/* Top Sub-Navigation Tab Bar */}
            <div className="z-mega-bar">
              <div className="container z-mega-bar-inner">
                <div className="z-mega-tabs" role="tablist">
                  {[
                    ["products", "Products"],
                    ["capabilities", "Capabilities"],
                    ["suite", "VertexHand Suite"],
                    ["industries", "Industries"],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={megaTab === id}
                      className={`z-mega-tab${megaTab === id ? " on" : ""}`}
                      onClick={() => switchMegaTab(id)}
                    >
                      {label}
                    </button>
                  ))}

                  <button
                    type="button"
                    role="tab"
                    aria-selected={megaTab === "ai"}
                    className={`z-mega-ai-pill${megaTab === "ai" ? " on" : ""}`}
                    onClick={() => switchMegaTab("ai")}
                  >
                    <span aria-hidden="true">✦</span> AI &amp; Labs
                  </button>

                  <span className="z-mega-sep" aria-hidden="true" />

                  <Link
                    className="z-mega-all-link"
                    href="/#projects"
                    onClick={() => setMegaTab(null)}
                  >
                    Explore all products <span aria-hidden="true">›</span>
                  </Link>
                </div>

                <button
                  type="button"
                  className="z-mega-close"
                  aria-label="Close sub navigation"
                  onClick={() => setMegaTab(null)}
                >
                  ×
                </button>
              </div>
            </div>

            {/* Two-Column Mega-Menu Body */}
            <div className="container z-mega-body">
              <aside className="z-mega-sidebar">
                <label className="z-mega-search">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    ref={searchRef}
                    value={query}
                    placeholder="I'm looking for..."
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>

                <div className="z-mega-cats" role="list">
                  {megaModel.cats.map((c) => {
                    const isAct = activeCat === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="listitem"
                        className={`z-mega-cat${isAct ? " on" : ""}`}
                        onClick={() => setActiveCat(c.id)}
                      >
                        <span>{c.label}</span>
                        {isAct && <span aria-hidden="true">›</span>}
                      </button>
                    );
                  })}
                </div>

                <Link
                  className="z-mega-side-cta"
                  href={megaModel.ctaHref}
                  onClick={() => setMegaTab(null)}
                >
                  <span>{megaModel.ctaLabel}</span>
                  <span aria-hidden="true">›</span>
                </Link>
              </aside>

              <div className="z-mega-content">
                <div className="z-mega-content-head">
                  <h3>{megaModel.heading}</h3>
                  {query && (
                    <span className="z-mega-count">
                      {megaModel.cards.length} result{megaModel.cards.length === 1 ? "" : "s"}
                    </span>
                  )}
                </div>

                {megaModel.cards.length === 0 ? (
                  <div className="z-mega-empty">
                    No items match &ldquo;{query}&rdquo;. Try another keyword or switch tabs above.
                  </div>
                ) : (
                  <div className="z-mega-grid">
                    {megaModel.cards.map((card) => (
                      <Link
                        key={card.id}
                        href={card.href}
                        className="z-mega-card"
                        onClick={() => setMegaTab(null)}
                      >
                        {card.badge && <span className="z-mega-badge">{card.badge}</span>}
                        <div className="z-mega-card-head">
                          <span className="z-mega-card-ico" aria-hidden="true">
                            <svg
                              viewBox="0 0 24 24"
                              style={{ stroke: card.color }}
                              dangerouslySetInnerHTML={{ __html: card.svg }}
                            />
                          </span>
                          <div>
                            <span className="z-mega-overline">{card.overline}</span>
                            <strong>{card.title}</strong>
                          </div>
                        </div>
                        <p>{card.desc}</p>
                        <span className="z-mega-card-cta">
                          {card.cta} <span aria-hidden="true">›</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Mobile Drawer */}
      <nav
        className={`z-mobile-drawer${drawerOpen ? " open" : ""}`}
        aria-label="Mobile navigation"
      >
        {links.map((link, i) => (
          <Link
            key={`${link.href}-${i}`}
            href={resolveNavHref(link.href)}
            onClick={() => setDrawerOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <Link href="/suite" onClick={() => setDrawerOpen(false)}>
          VertexHand Suite
        </Link>
        {secondaryCta && (
          <Link
            href={resolveNavHref(secondaryCta.href || "#stack")}
            onClick={() => setDrawerOpen(false)}
          >
            {secondaryCta.label}
          </Link>
        )}
      </nav>
    </>
  );
}
