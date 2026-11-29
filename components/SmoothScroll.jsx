"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/* Smooth scrolling: wheel steps glide instead of jumping 100px at a time. */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, anchors: true });
    window.__lenis = lenis;
    window.__jump = (y) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y)); // debug / tests

    let id = 0;
    const raf = (t) => {
      lenis?.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);

    // safety net: the hero copy waits for .ready — never leave it hidden if the 3D scene is slow or unavailable
    const safety = setTimeout(() => document.body.classList.add("ready"), 6000);

    return () => {
      cancelAnimationFrame(id);
      clearTimeout(safety);
      lenis?.destroy();
      delete window.__lenis;
      delete window.__jump;
    };
  }, []);
  return null;
}
