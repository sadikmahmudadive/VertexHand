"use client";

import { useEffect, useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import SectionDock from "@/components/SectionDock";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ResolutionReveal from "@/components/ResolutionReveal";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import IndustriesLabs from "@/components/IndustriesLabs";
import Statement from "@/components/Statement";
import Stack from "@/components/Stack";
import Faq from "@/components/Faq";
import Finale from "@/components/Finale";
import Footer from "@/components/Footer";
import VertexAiModal from "@/components/VertexAiModal";
import Reveal from "@/components/Reveal";
import { subscribeSiteContent } from "@/lib/contentStore";
import { mergeSiteContent } from "@/lib/defaultContent";

export default function SiteShell({ initialContent }) {
  const [content, setContent] = useState(() => mergeSiteContent(initialContent));
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const unsub = subscribeSiteContent((next) => {
      setContent(mergeSiteContent(next));
      setVersion((v) => v + 1);
    });
    return () => unsub?.();
  }, []);

  useEffect(() => {
    const t = content.theme || {};
    const root = document.documentElement;
    if (t.bg) root.style.setProperty("--bg", t.bg);
    if (t.ink) root.style.setProperty("--ink", t.ink);
    if (t.muted) root.style.setProperty("--muted", t.muted);
    if (t.paper) root.style.setProperty("--paper", t.paper);
    if (t.soft) root.style.setProperty("--soft", t.soft);
    if (t.accent) root.style.setProperty("--accent", t.accent);
    if (t.gold) root.style.setProperty("--gold", t.gold);
    if (typeof t.grainOpacity === "number") {
      root.style.setProperty("--grain-opacity", String(t.grainOpacity));
    }
    if (content.meta?.title) {
      document.title = content.meta.title;
    }
  }, [content.theme, content.meta?.title]);

  return (
    <>
      <SmoothScroll />
      <Loader logo={content.meta?.logoLight || content.meta?.logoDark} />
      <Nav data={content.nav} meta={content.meta} />
      <SectionDock content={content} />

      <Hero data={content.hero} theme={content.theme} />

      <main>
        {/* 01 — Warm Alabaster Vision */}
        <About data={content.about} />

        {/* 01b — Dark Sticky Precision Resolution Reveal */}
        <ResolutionReveal theme={content.theme} />

        {/* 02 — Warm Alabaster Capabilities + PBR Hardware Models */}
        <Services data={content.services} theme={content.theme} />

        {/* 03 — Dark Full-Bleed Process Accordion */}
        <Process data={content.process} />

        {/* 04 — Dark Asymmetric Product Ecosystem & Projects Feed */}
        <Projects data={content.projects} />

        {/* 04.5 Industries Matrix (Light) & 04.8 VertexHand Labs Tools + Insights (Dark) */}
        <IndustriesLabs />

        {/* 05 — Spectral Mosaic Band + Warm Alabaster Scroll-Driven Approach & Milestones */}
        <Statement data={content.statement} steps={content.process?.steps} />

        {/* 06 — Dark 4×N Hairline Engineering Foundation Matrix */}
        <Stack data={content.stack} />

        {/* 06b — Warm Alabaster Sticky FAQ */}
        <Faq data={content.faq} />

        {/* 07 — Moody Orbital Pre-Footer Contact CTA */}
        <Finale data={content.finale} />
      </main>

      <Footer data={content.footer} meta={content.meta} />
      <VertexAiModal />
      <Reveal version={version} />
    </>
  );
}
