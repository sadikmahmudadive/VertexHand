"use client";

import { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import DualSpotlight from "@/components/DualSpotlight";
import SuiteBanner from "@/components/SuiteBanner";
import Customers from "@/components/Customers";
import Stack from "@/components/Stack";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Process from "@/components/Process";
import IndustriesLabs from "@/components/IndustriesLabs";
import Faq from "@/components/Faq";
import Finale from "@/components/Finale";
import Footer from "@/components/Footer";
import VertexAiModal from "@/components/VertexAiModal";
import ScrollReveal from "@/components/ScrollReveal";
import { subscribeSiteContent } from "@/lib/contentStore";
import { mergeSiteContent } from "@/lib/defaultContent";

export default function SiteShell({ initialContent }) {
  const [content, setContent] = useState(() => mergeSiteContent(initialContent));
  const [selectedProjectId, setSelectedProjectId] = useState(null);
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
    if (t.blue) {
      root.style.setProperty("--blue", t.blue);
      root.style.setProperty("--blue-band", t.blue);
    }
    if (t.gold) root.style.setProperty("--gold", t.gold);
    if (t.scrollAnimations === false) {
      root.classList.remove("z-sr-ready");
    }
    if (content.meta?.title) {
      document.title = content.meta.title;
    }
  }, [content.theme, content.meta?.title]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Nav
        data={content.nav}
        meta={content.meta}
        content={content}
        onSelectProject={(id) => setSelectedProjectId(id)}
      />

      <main id="main-content">
        {/* 1. Light Hero + Floating Featured Products & Work Directory Card */}
        <Hero
          data={content.hero}
          projects={content.projects}
          onSelectProject={(id) => setSelectedProjectId(id)}
        />

        {/* 2. Dual Tinted Cloud & AI Spotlight Cards */}
        <DualSpotlight data={content.spotlight} />

        {/* 3. Signature Brand Amber-Gold All-in-One Suite Band */}
        <SuiteBanner data={content.suite} />

        {/* 3.5. Our Customers Trust Band */}
        <Customers
          data={content.customers}
          onSelectProject={(id) => setSelectedProjectId(id)}
        />

        {/* 4. White Horizontal Engineering Stack & Trust Strip */}
        <Stack data={content.stack} />

        {/* 5. Soft-Grey 4x3 Capabilities Directory */}
        <Services data={content.services} />

        {/* 6. Pure White Filterable Products & Selected Work Grid */}
        <Projects
          data={content.projects}
          externalOpenId={selectedProjectId}
          onClearExternalOpen={() => setSelectedProjectId(null)}
        />

        {/* 7. Subtle Geometric Backdrop + Overlapping Centered White Core Values Card */}
        <About data={content.about} />

        {/* 8. Authoritative Cobalt-Blue Craft & 5-Step Delivery Process Band */}
        <Process data={content.process} statement={content.statement} />

        {/* 9. Clean White Industries Matrix & Soft-Grey Interactive Labs Tools */}
        <IndustriesLabs
          industriesData={content.industries}
          labsData={content.labs}
        />

        {/* 10. Clean White FAQ Accordion */}
        <Faq data={content.faq} />

        {/* 11. Soft-Grey Centered Closing CTA */}
        <Finale data={content.finale} />
      </main>

      <Footer data={content.footer} meta={content.meta} />
      <VertexAiModal />
      {content.theme?.scrollAnimations !== false && <ScrollReveal version={version} />}
    </>
  );
}
