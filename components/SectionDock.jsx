"use client";

import { useEffect, useState } from "react";

/* Persistent bottom floating wayfinder dock inspired by marble-imaging.de:
   [ < | 01 VISION | 02 SERVICES | 03 PROCESS | 04 PROJECTS | 05 APPROACH | 06 STACK | > ] */

const DOCK_ITEMS = [
  { id: "about", num: "01", label: "Vision" },
  { id: "services", num: "02", label: "Services" },
  { id: "process", num: "03", label: "Process" },
  { id: "projects", num: "04", label: "Projects" },
  { id: "approach", num: "05", label: "Approach" },
  { id: "stack", num: "06", label: "Technology" },
];

export default function SectionDock({ content }) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("about");

  const items = DOCK_ITEMS.filter((item) => {
    if (item.id === "about") return content?.about?.visible !== false;
    if (item.id === "services") return content?.services?.visible !== false;
    if (item.id === "process") return content?.process?.visible !== false;
    if (item.id === "projects") return content?.projects?.visible !== false;
    if (item.id === "approach") return content?.statement?.visible !== false;
    if (item.id === "stack") return content?.stack?.visible !== false;
    return true;
  });

  useEffect(() => {
    const sync = () => {
      const hero = document.getElementById("hero");
      const footer = document.querySelector("footer");
      const vh = window.innerHeight;

      const pastHero = hero ? hero.getBoundingClientRect().bottom < vh * 0.45 : window.scrollY > vh * 0.6;
      const inFooter = footer ? footer.getBoundingClientRect().top < vh * 0.85 : false;
      setVisible(pastHero && !inFooter);

      // Determine active section
      const probe = vh * 0.35;
      let current = items[0]?.id || "about";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probe) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    sync();
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [items]);

  if (!items.length) return null;

  const activeIdx = Math.max(0, items.findIndex((i) => i.id === activeId));

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`section-dock${visible ? " visible" : ""}`}
      role="navigation"
      aria-label="Section wayfinder"
    >
      <button
        type="button"
        className="dock-arrow"
        aria-label="Previous section"
        onClick={() => scrollToSection(items[Math.max(0, activeIdx - 1)].id)}
      >
        ‹
      </button>

      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`dock-item${activeId === item.id ? " active" : ""}`}
          onClick={() => scrollToSection(item.id)}
        >
          <span className="dock-num">{item.num}</span>
          <span>{item.label}</span>
        </button>
      ))}

      <button
        type="button"
        className="dock-arrow"
        aria-label="Next section"
        onClick={() => scrollToSection(items[Math.min(items.length - 1, activeIdx + 1)].id)}
      >
        ›
      </button>
    </div>
  );
}
