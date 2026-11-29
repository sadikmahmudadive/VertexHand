"use client";

import { useEffect } from "react";
import { initScene } from "@/lib/scene";

/* The fixed 3D layer. lib/scene.js reads the hero, the process steps and the
   loader from the DOM, so it starts after the whole page has mounted. */
export default function Scene() {
  useEffect(() => initScene(), []);
  return (
    <>
      <canvas id="scene" aria-hidden="true" />
      <div id="vig" aria-hidden="true" />
    </>
  );
}
