"use client";

import { useEffect, useRef, useState } from "react";

/* Scroll-pinned precision resolution reveal inspired by marble-imaging.de (20 M -> 0.5 M).
   Starts as coarse architectural pixels and progressively sharpens into a razor-crisp
   full-stack system topology schematic with terracotta telemetry markers as you scroll. */

export default function ResolutionReveal({ theme }) {
  const secRef = useRef(null);
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const accent = theme?.accent || "#d6492a";
  const bg = theme?.bg || "#111419";

  useEffect(() => {
    const sec = secRef.current;
    const canvas = canvasRef.current;
    if (!sec || !canvas) return;

    const ctx = canvas.getContext("2d");
    const off = document.createElement("canvas");
    const offCtx = off.getContext("2d");

    // Pre-draw crisp architectural engineering blueprint onto offscreen canvas
    function buildBlueprint(w, h) {
      off.width = w;
      off.height = h;
      const g = offCtx;

      // Deep dark slate terrain / system grid
      const grad = g.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#10151d");
      grad.addColorStop(0.5, "#17202c");
      grad.addColorStop(1, "#12161d");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);

      // Subtle atmospheric spectral wash
      const rad = g.createRadialGradient(w * 0.62, h * 0.44, 20, w * 0.62, h * 0.44, Math.max(w, h) * 0.55);
      rad.addColorStop(0, "rgba(123, 142, 157, 0.24)");
      rad.addColorStop(0.6, "rgba(37, 48, 63, 0.14)");
      rad.addColorStop(1, "transparent");
      g.fillStyle = rad;
      g.fillRect(0, 0, w, h);

      // Architectural isometric blueprint grid
      const step = Math.max(36, Math.round(w / 28));
      g.strokeStyle = "rgba(244, 243, 239, 0.08)";
      g.lineWidth = 1;
      for (let x = 0; x < w; x += step) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      for (let y = 0; y < h; y += step) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(w, y);
        g.stroke();
      }

      // Concentric orbital radar contours
      const cx = w * 0.54;
      const cy = h * 0.48;
      [0.14, 0.25, 0.37, 0.5].forEach((mult, idx) => {
        g.beginPath();
        g.arc(cx, cy, Math.min(w, h) * mult, 0, Math.PI * 2);
        g.strokeStyle = idx === 1 ? "rgba(214, 73, 42, 0.48)" : "rgba(244, 243, 239, 0.14)";
        g.lineWidth = idx === 1 ? 1.5 : 1;
        g.stroke();
      });

      // Architectural system modules (wireframe blocks + data buses)
      const modules = [
        [cx - step * 6.5, cy - step * 2.8, step * 3.8, step * 2.2, "CLIENT // MOBILE & WEB"],
        [cx - step * 1.4, cy - step * 3.4, step * 4.2, step * 2.5, "API CORE // EDGE CLUSTER"],
        [cx + step * 3.6, cy - step * 1.2, step * 3.4, step * 2.4, "ERP / CRM / DATA LAKE"],
        [cx - step * 4.2, cy + step * 1.1, step * 4.4, step * 2.1, "IOT GATEWAY // TELEMETRY"],
        [cx + step * 1.4, cy + step * 1.9, step * 3.8, step * 1.8, "CLOUDFLARE // ZERO-DOWNTIME"],
      ];

      // Inter-module terracotta telemetry routes
      g.strokeStyle = accent;
      g.lineWidth = 1.6;
      const centers = modules.map(([x, y, mw, mh]) => [x + mw / 2, y + mh / 2]);
      const links = [
        [0, 1],
        [1, 2],
        [1, 3],
        [2, 4],
        [3, 4],
        [0, 3],
      ];
      links.forEach(([a, b]) => {
        g.beginPath();
        g.moveTo(centers[a][0], centers[a][1]);
        g.lineTo(centers[b][0], centers[a][1]);
        g.lineTo(centers[b][0], centers[b][1]);
        g.stroke();
      });

      modules.forEach(([x, y, mw, mh, label], i) => {
        g.fillStyle = "rgba(17, 20, 25, 0.86)";
        g.fillRect(x, y, mw, mh);
        g.strokeStyle = i === 1 ? accent : "rgba(244, 243, 239, 0.34)";
        g.lineWidth = 1.2;
        g.strokeRect(x, y, mw, mh);

        // Internal micro-bars
        g.fillStyle = "rgba(244, 243, 239, 0.14)";
        g.fillRect(x + 12, y + 32, mw - 24, 6);
        g.fillRect(x + 12, y + 46, (mw - 24) * 0.65, 5);
        g.fillRect(x + 12, y + 58, (mw - 24) * 0.45, 5);

        // Terracotta corner pin
        g.fillStyle = accent;
        g.fillRect(x - 3, y - 3, 6, 6);

        // Crisp monospace label
        g.fillStyle = "rgba(244, 243, 239, 0.85)";
        g.font = "500 11px 'JetBrains Mono', monospace";
        g.fillText(label, x + 12, y + 20);
      });
    }

    let w = 0;
    let h = 0;
    let currentP = 0;

    function draw(p) {
      if (!w || !h) return;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Quantize pixel block size from 34px down to 1px smoothly
      const eased = p * p * (3 - 2 * p);
      const scale = Math.max(0.035, Math.pow(eased, 1.55));
      if (eased > 0.94) {
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, 0, 0, w, h);
      } else {
        const sw = Math.max(24, Math.round(w * scale));
        const sh = Math.max(16, Math.round(h * scale));
        const tmp = document.createElement("canvas");
        tmp.width = sw;
        tmp.height = sh;
        const tg = tmp.getContext("2d");
        tg.drawImage(off, 0, 0, sw, sh);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(tmp, 0, 0, sw, sh, 0, 0, w, h);
      }
    }

    function resize() {
      w = canvas.clientWidth || window.innerWidth;
      h = canvas.clientHeight || window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      buildBlueprint(w, h);
      draw(currentP);
    }

    function onScroll() {
      const rect = sec.getBoundingClientRect();
      const total = Math.max(rect.height - window.innerHeight, 1);
      const p = Math.min(Math.max(-rect.top / total, 0), 1);
      currentP = p;
      setProgress(p);
      draw(p);
    }

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [accent, bg]);

  const metric = (20 - progress * 19.5).toFixed(1);
  const stageLabel =
    progress < 0.35
      ? "DISCOVERY // COARSE SPEC"
      : progress < 0.78
        ? "ARCHITECTURE // WIREFRAME"
        : "PRODUCTION // PIXEL LOCKED";

  return (
    <section
      className="res-reveal"
      ref={secRef}
      data-nav-theme="dark"
      aria-label="Precision engineering reveal"
    >
      <div className="res-sticky">
        <canvas className="res-canvas" ref={canvasRef} aria-hidden="true" />
        <div className="res-scrim" aria-hidden="true" />

        <div className="container res-top">
          <div className="kicker" style={{ marginBottom: 0 }}>
            <span className="br">[</span> 01.B <span className="br">]</span> ARCHITECTURE CLARITY
          </div>
          <div className="res-hud">
            <div>VERTEXHAND CORE · {stageLabel}</div>
            <strong>
              SYSTEM RESOLUTION <span>{metric} PX</span>
            </strong>
          </div>
        </div>

        <div className="container res-bottom">
          <div>
            <h2>Engineering software down to half a pixel</h2>
          </div>
          <div>
            <p>
              From initial rough scope to production-grade mobile apps, web platforms, ERP
              systems and connected hardware — every layer sharpens before release.
            </p>
            <div className="res-bar-track">
              <div className="res-bar-fill" style={{ width: `${Math.round(progress * 100)}%` }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
