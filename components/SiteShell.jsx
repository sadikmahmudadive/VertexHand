"use client";

import { useEffect, useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Scene from "@/components/Scene";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Statement from "@/components/Statement";
import Faq from "@/components/Faq";
import Finale from "@/components/Finale";
import Footer from "@/components/Footer";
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

  const stepCount = content.process?.visible === false
    ? 0
    : content.process?.steps?.length || 0;

  return (
    <>
      <SmoothScroll />
      <Loader logo={content.meta?.logoDark} />
      <Nav data={content.nav} meta={content.meta} />
      {/* the 3D diorama: one fixed layer behind the hero and the pinned process */}
      <Scene theme={content.theme} stepCount={stepCount} />
      <Hero data={content.hero} />
      <Process data={content.process} />
      <main>
        <About data={content.about} />
        <Services data={content.services} />
        <Projects data={content.projects} />
        <Stack data={content.stack} />
        <Statement data={content.statement} />
        <Faq data={content.faq} />
        <Finale data={content.finale} />
      </main>
      <Footer data={content.footer} meta={content.meta} />
      <Reveal version={version} />
    </>
  );
}
