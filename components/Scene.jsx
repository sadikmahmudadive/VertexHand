"use client";

import { useEffect } from "react";
import { initScene } from "@/lib/scene";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* The fixed 3D layer. lib/scene.js reads the hero, the process steps and the
   loader from the DOM, so it starts after the whole page has mounted. */
export default function Scene({ theme = DEFAULT_CONTENT.theme, stepCount = 5 }) {
  const enabled = theme?.sceneEnabled !== false;
  const vignette = theme?.vignetteEnabled !== false;
  const bg = theme?.bg || "#d8e3ef";
  const accent = theme?.accent || "#3b4be0";

  useEffect(() => {
    return initScene({ enabled, bg, accent });
  }, [enabled, bg, accent, stepCount]);

  return (
    <>
      {enabled && <canvas id="scene" aria-hidden="true" />}
      {vignette && <div id="vig" aria-hidden="true" />}
    </>
  );
}
