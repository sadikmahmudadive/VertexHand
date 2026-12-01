"use client";

import { useEffect } from "react";

/* One-shot entrances. Each [data-reveal] block eases in ONCE as it enters the
   viewport, and each .split heading rises word by word — CSS transitions only,
   no per-scroll JavaScript. State lives in data-* attributes (not className)
   so React re-renders never wipe it. */
export default function Reveal({ version = 0 }) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers = [];
    const passed = (e) => e.isIntersecting || e.boundingClientRect.top < 0; // on screen, or skipped past by an anchor jump

    const headings = [...document.querySelectorAll(".split:not([data-in])")];
    const hio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!passed(e)) continue;
          e.target.setAttribute("data-in", "");
          timers.push(setTimeout(() => e.target.setAttribute("data-done", ""), 2200));
          hio.unobserve(e.target);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    headings.forEach((h) => hio.observe(h));

    const items = [...document.querySelectorAll("[data-reveal]:not([data-in])")];
    // stagger siblings of the same grid/row a little
    const groups = new Map();
    for (const el of items) groups.set(el.parentElement, [...(groups.get(el.parentElement) ?? []), el]);
    for (const list of groups.values()) {
      if (list.length > 1) list.forEach((el, i) => el.style.setProperty("--d", `${Math.min(i, 5) * 70}ms`));
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!passed(e)) continue;
          const el = e.target;
          el.setAttribute("data-in", "");
          // once settled, drop the reveal styles so the element's own hover transitions apply
          timers.push(setTimeout(() => { el.removeAttribute("data-reveal"); el.style.removeProperty("--d"); }, 1700));
          io.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((el) => io.observe(el));

    return () => {
      hio.disconnect();
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [version]);
  return null;
}
