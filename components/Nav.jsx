"use client";

import { useEffect, useState } from "react";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Nav({ data = DEFAULT_CONTENT.nav, meta = DEFAULT_CONTENT.meta }) {
  // turns white once the 3D scene is behind us
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const sync = () => {
      const target = document.getElementById("process") || document.getElementById("hero");
      if (!target) {
        setSolid(window.scrollY > 40);
        return;
      }
      setSolid(target.getBoundingClientRect().bottom < innerHeight * 0.66);
    };
    addEventListener("scroll", sync, { passive: true });
    sync();
    return () => removeEventListener("scroll", sync);
  }, []);

  const links = Array.isArray(data?.links) ? data.links : [];

  return (
    <nav id="brandnav" className={solid ? "solid" : undefined}>
      <div className="nav-left">
        {links.map((link, i) => (
          <a key={`${link.href}-${i}`} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <a className="brand" href="#top" aria-label={`${meta?.brandName || "VertexHand"} home`}>
        <img src={meta?.logoDark || "/assets/vertexhand-dark.png"} alt="" width="30" height="30" />
        <span>{meta?.brandName || "VertexHand"}</span>
      </a>
      <div className="nav-right">
        {data?.secondaryCta?.label && (
          <a className="pill soft hide-sm" href={data.secondaryCta.href || "#process"}>
            {data.secondaryCta.label}
          </a>
        )}
        {data?.primaryCta?.label && (
          <a className="pill dark" href={data.primaryCta.href || "#contact"}>
            {data.primaryCta.label}
          </a>
        )}
      </div>
    </nav>
  );
}
