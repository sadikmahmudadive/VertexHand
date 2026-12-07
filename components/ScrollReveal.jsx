"use client";

import { useEffect } from "react";

/* Repeating scroll animation observer + subtle navbar scroll-progress bar.
   - SSR-safe & SEO-safe: all content renders visible until hydrated.
   - Replays smoothly every time an element scrolls back into the viewport
     (both scrolling down and scrolling back up), with zero edge-bounce jitter.
   - Respects prefers-reduced-motion: reduce. */

export default function ScrollReveal({ version = 0 }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      document.documentElement.classList.remove("z-sr-ready");
      return;
    }

    const observed = new WeakSet();
    const doneTimers = new WeakMap();

    const clearDoneTimer = (el) => {
      const prev = doneTimers.get(el);
      if (prev) {
        window.clearTimeout(prev);
        doneTimers.delete(el);
      }
    };

    const showEl = (el) => {
      clearDoneTimer(el);
      if (el.getAttribute("data-sr-in") === "true") return;
      el.removeAttribute("data-sr-done");
      el.setAttribute("data-sr-in", "true");
      const delayMs = parseInt(el.style.getPropertyValue("--sr-d") || "0", 10) || 0;
      const t = window.setTimeout(() => {
        if (el.getAttribute("data-sr-in") === "true") {
          el.setAttribute("data-sr-done", "true");
        }
        doneTimers.delete(el);
      }, delayMs + 720);
      doneTimers.set(el, t);
    };

    const resetEl = (el, exitedAbove) => {
      clearDoneTimer(el);
      if (el.getAttribute("data-sr-in") !== "true") return;
      el.removeAttribute("data-sr-done");
      el.removeAttribute("data-sr-in");
      // When exiting off the top edge, stage slightly upward (-24px) so
      // it never shifts back into the viewport and enters smoothly on upward scroll
      if (exitedAbove) {
        el.setAttribute("data-sr-from", "top");
      } else {
        el.removeAttribute("data-sr-from");
      }
    };

    // Enter observer: triggers smooth entrance once element is clearly in view
    const enterIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            showEl(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    // Exit observer (full viewport): resets only once completely off-screen
    // so animations reliably replay every time with zero edge flicker
    const exitIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            const exitedAbove = entry.boundingClientRect.bottom <= 0;
            resetEl(entry.target, exitedAbove);
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px 0px 0px" },
    );

    const registerNodes = (root = document) => {
      const nodes = [...root.querySelectorAll("[data-sr]")].filter((el) => !observed.has(el));
      if (!nodes.length) return;

      const byParent = new Map();
      for (const el of nodes) {
        const parent = el.parentElement;
        if (!byParent.has(parent)) byParent.set(parent, []);
        byParent.get(parent).push(el);
      }

      for (const list of byParent.values()) {
        list.forEach((el, idx) => {
          const explicitDelay = el.getAttribute("data-sr-delay");
          if (explicitDelay !== null) {
            el.style.setProperty("--sr-d", `${explicitDelay}ms`);
          } else if (list.length > 1) {
            const isStep = el.getAttribute("data-sr") === "step";
            const gap = isStep ? 130 : 65;
            const maxIdx = isStep ? 6 : 5;
            el.style.setProperty("--sr-d", `${Math.min(idx, maxIdx) * gap}ms`);
          }
        });
      }

      const vh = window.innerHeight;
      for (const el of nodes) {
        observed.add(el);
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          showEl(el);
        } else if (rect.bottom <= 0) {
          el.setAttribute("data-sr-from", "top");
        }
        enterIo.observe(el);
        exitIo.observe(el);
      }
    };

    registerNodes(document);
    document.documentElement.classList.add("z-sr-ready");

    const main = document.getElementById("main-content");
    let mo = null;
    if (main) {
      mo = new MutationObserver(() => registerNodes(main));
      mo.observe(main, { childList: true, subtree: true });
    }

    // Subtle GPU-accelerated top scroll progress hairline
    const bar = document.getElementById("zScrollProgress");
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      if (!bar) return;
      const doc = document.documentElement;
      const max = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(Math.max(window.scrollY / max, 0), 1);
      bar.style.transform = `scaleX(${pct})`;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();

    return () => {
      enterIo.disconnect();
      exitIo.disconnect();
      mo?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [version]);

  return null;
}
