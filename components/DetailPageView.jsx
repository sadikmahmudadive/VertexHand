"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VertexAiModal from "@/components/VertexAiModal";
import ScrollReveal from "@/components/ScrollReveal";
import IndustriesLabs from "@/components/IndustriesLabs";
import { ART } from "@/lib/projects";
import { resolveServiceIcon } from "@/lib/icons";
import { subscribeSiteContent } from "@/lib/contentStore";
import { mergeSiteContent } from "@/lib/defaultContent";

export default function DetailPageView({ initialContent, detail }) {
  const [content, setContent] = useState(() => mergeSiteContent(initialContent));

  useEffect(() => {
    const unsub = subscribeSiteContent((next) => {
      setContent(mergeSiteContent(next));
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
  }, [content.theme]);

  const isVisualProduct = detail.section === "products";

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Nav data={content.nav} meta={content.meta} content={content} />

      <main id="main-content">
        {/* 1. Breadcrumb & Hero Overview (#F8F9FB) */}
        <section className="z-detail-hero">
          <div className="container">
            <nav className="z-detail-crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">›</span>
              <Link href={detail.sectionHref || "/"}>{detail.sectionLabel}</Link>
              <span aria-hidden="true">›</span>
              <strong>{detail.title}</strong>
            </nav>

            <div className="z-detail-hero-grid">
              <div className="z-detail-copy">
                {detail.badge && <span className="z-detail-pill">{detail.badge}</span>}
                <h1>{detail.title}</h1>
                {detail.tagline && <p className="z-detail-tagline">{detail.tagline}</p>}
                {detail.description && detail.description !== detail.tagline && (
                  <p className="z-detail-desc">{detail.description}</p>
                )}

                <div className="z-detail-actions">
                  <a className="z-btn red" href="#contact">
                    Start a project <span aria-hidden="true">›</span>
                  </a>
                  {detail.liveUrl && (
                    <a
                      className="z-btn blue-outline"
                      href={detail.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit live platform ↗
                    </a>
                  )}
                  {!detail.liveUrl && detail.recommendedProject && (
                    <Link className="z-btn blue-outline" href={detail.recommendedProject.href}>
                      Explore {detail.recommendedProject.title} ›
                    </Link>
                  )}
                  <Link className="z-link" href="/labs/requirement-brief-builder">
                    Build scoping brief ›
                  </Link>
                </div>
              </div>

              {/* Right Visual / Spec Card */}
              <aside className="z-detail-card">
                {isVisualProduct ? (
                  <div className="z-detail-media">
                    <div
                      className="pv"
                      style={{ "--h": detail.hue ?? 220, width: "100%", height: "100%" }}
                    >
                      {detail.image ? (
                        <img src={detail.image} alt={detail.title} />
                      ) : (
                        <svg
                          viewBox="0 0 320 200"
                          aria-hidden="true"
                          dangerouslySetInnerHTML={{ __html: ART[detail.kind] || ART.web }}
                        />
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="z-detail-spec-head">
                    {detail.iconKey && (
                      <span className="z-svc-icon" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          dangerouslySetInnerHTML={{ __html: resolveServiceIcon(detail.iconKey) }}
                        />
                      </span>
                    )}
                    <div>
                      <div className="z-eyebrow" style={{ marginBottom: 4 }}>
                        At a Glance
                      </div>
                      <strong>{detail.title}</strong>
                    </div>
                  </div>
                )}

                <div className="z-detail-outcomes">
                  {(detail.outcomes || []).map((o, idx) => (
                    <div className="z-detail-outcome" key={idx}>
                      <strong>{o.metric}</strong>
                      <span>{o.label}</span>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 2. Interactive Labs Tool Embed (only on Labs tool pages) */}
        {detail.interactiveTabId && (
          <IndustriesLabs
            industriesData={{ visible: false }}
            labsData={content.labs}
            initialTab={detail.interactiveTabId}
            hideInsights
          />
        )}

        {/* 3. Core Capabilities / Key Highlights (#FFFFFF) */}
        <section className="z-detail-sec" aria-labelledby="highlights-heading">
          <div className="container">
            <div className="z-sec-head" data-sr="up">
              <div>
                <div className="z-eyebrow">What&apos;s Included</div>
                <h2 className="z-h2" id="highlights-heading">
                  Key features &amp; deliverables
                </h2>
              </div>
            </div>

            <div className="z-detail-highlights">
              {(detail.highlights || []).map((item, idx) => (
                <article className="z-detail-hl-card" data-sr="up" key={idx}>
                  <span className="z-detail-hl-num">{String(idx + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>

            {detail.quote && (
              <div className="z-detail-quote" data-sr="up">
                <blockquote>&ldquo;{detail.quote}&rdquo;</blockquote>
                <cite>
                  — {detail.authorName || "VertexHand Engineering"}
                  {detail.authorRole ? ` · ${detail.authorRole}` : ""}
                </cite>
              </div>
            )}
          </div>
        </section>

        {/* 4. Brand Deep-Navy Delivery & Rollout Blueprint (#1B235E) */}
        <section className="z-blue-band" aria-labelledby="rollout-heading">
          <div className="container">
            <div className="z-blue-head" data-sr="up">
              <div className="z-eyebrow">Implementation Blueprint</div>
              <h2 id="rollout-heading">How we engineer &amp; roll this out</h2>
              <p>
                Structured milestones, weekly working demos, and full post-launch support
                from one accountable engineering team.
              </p>
            </div>

            <ol
              className="z-blue-steps z-detail-steps-3"
              style={{ listStyle: "none" }}
            >
              {(detail.rollout || []).map((step, i) => (
                <li className="z-blue-step" data-sr="step" key={i}>
                  <span className="z-blue-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>

            {Array.isArray(detail.stack) && detail.stack.length > 0 && (
              <div className="z-detail-stack-row" data-sr="up">
                <span className="z-detail-stack-lbl">Technologies:</span>
                {detail.stack.map((tech, i) => (
                  <span className="z-detail-stack-pill" key={`${tech}-${i}`}>
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 5. Related Pages Explorer (#F5F7FA) */}
        {Array.isArray(detail.related) && detail.related.length > 0 && (
          <section className="z-detail-related">
            <div className="container">
              <div className="z-sec-head" data-sr="up">
                <div>
                  <div className="z-eyebrow">Keep Exploring</div>
                  <h2 className="z-h2">Related {detail.sectionLabel}</h2>
                </div>
                <Link className="z-link" href="/">
                  Back to homepage <span aria-hidden="true">›</span>
                </Link>
              </div>

              <div className="z-detail-rel-grid">
                {detail.related.map((rel, idx) => (
                  <Link
                    key={`${rel.href}-${idx}`}
                    href={rel.href}
                    className="z-detail-rel-card"
                    data-sr="up"
                  >
                    {rel.badge && <span className="z-mega-badge">{rel.badge}</span>}
                    <span className="z-proj-cat">{rel.subtitle}</span>
                    <h3>{rel.title}</h3>
                    <p>{rel.desc}</p>
                    <span className="z-link" style={{ marginTop: "auto", paddingTop: 12 }}>
                      View full details <span aria-hidden="true">›</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 6. Brand Amber-Gold Conversion Band (#FFB300) */}
        <section className="z-suite-band" id="contact">
          <div className="container z-detail-cta-bar" data-sr="scale">
            <div>
              <div className="z-eyebrow" style={{ color: "#222" }}>
                Ready to build?
              </div>
              <h2>Let&apos;s tailor {detail.title} for your team.</h2>
              <p>
                Schedule a discovery walkthrough or send your goals directly to our engineering studio.
              </p>
            </div>
            <div className="z-detail-cta-btns">
              <a
                className="z-btn red"
                href={`mailto:hello@vertexhand.com?subject=${encodeURIComponent(
                  `Inquiry: ${detail.title}`,
                )}`}
              >
                Email hello@vertexhand.com <span aria-hidden="true">›</span>
              </a>
              <Link className="z-btn blue-outline" href="/labs/requirement-brief-builder">
                Build project brief
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer data={content.footer} meta={content.meta} />
      <VertexAiModal />
      {content.theme?.scrollAnimations !== false && <ScrollReveal />}
    </>
  );
}
