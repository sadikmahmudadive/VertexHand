"use client";

import { useEffect, useState } from "react";

export default function Nav() {
  // turns white once the 3D scene is behind us
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const proc = document.getElementById("process");
    const sync = () => setSolid(proc.getBoundingClientRect().bottom < innerHeight * 0.66);
    addEventListener("scroll", sync, { passive: true });
    sync();
    return () => removeEventListener("scroll", sync);
  }, []);

  return (
    <nav id="brandnav" className={solid ? "solid" : undefined}>
      <div className="nav-left">
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#faq">FAQ</a>
      </div>
      <a className="brand" href="#top" aria-label="VertexHand home">
        <img src="/assets/vertexhand-dark.png" alt="" width="30" height="30" />
        <span>VertexHand</span>
      </a>
      <div className="nav-right">
        <a className="pill soft hide-sm" href="#process">Our process</a>
        <a className="pill dark" href="#contact">Start a project</a>
      </div>
    </nav>
  );
}
