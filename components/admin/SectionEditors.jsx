"use client";

import { useState } from "react";
import MediaUploader from "./MediaUploader";
import IconPicker from "./IconPicker";
import { FEATURE_ICONS, SERVICE_ICONS } from "@/lib/icons";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { isFirebaseConfigured } from "@/lib/firebase";

function moveItem(list, index, dir) {
  const next = [...list];
  const target = index + dir;
  if (target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export function OverviewEditor({
  content,
  source,
  cloudinaryStatus,
  mediaCount,
  onNavigate,
  onSaveNow,
  saving,
}) {
  const sections = [
    ["process", "Process (3D)", content.process?.visible !== false],
    ["about", "About", content.about?.visible !== false],
    ["services", "Services", content.services?.visible !== false],
    ["projects", "Projects", content.projects?.visible !== false],
    ["stack", "Technology Stack", content.stack?.visible !== false],
    ["statement", "Statement", content.statement?.visible !== false],
    ["faq", "FAQ", content.faq?.visible !== false],
    ["finale", "Contact / Finale", content.finale?.visible !== false],
  ];

  return (
    <div className="adm-stack">
      <div className="adm-stats">
        <div className="adm-stat">
          <span>Projects</span>
          <strong>{content.projects?.items?.length || 0}</strong>
        </div>
        <div className="adm-stat">
          <span>Services</span>
          <strong>{content.services?.items?.length || 0}</strong>
        </div>
        <div className="adm-stat">
          <span>FAQ Items</span>
          <strong>{content.faq?.items?.length || 0}</strong>
        </div>
        <div className="adm-stat">
          <span>Cloudinary Media</span>
          <strong>{mediaCount}</strong>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Backend &amp; Storage Status</h2>
            <p>Live integration health for Firebase Auth, Firestore, and Cloudinary.</p>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            disabled={saving}
            onClick={() => onSaveNow(content)}
          >
            {saving ? "Publishing..." : "Publish current state"}
          </button>
        </div>

        <div className="adm-grid-3">
          <div className="adm-item-box">
            <span className="adm-nav-label" style={{ padding: 0 }}>Database</span>
            <strong style={{ fontSize: 15 }}>Firebase Firestore</strong>
            <span className={`adm-badge ${isFirebaseConfigured ? "ok" : "warn"}`} style={{ alignSelf: "flex-start" }}>
              {isFirebaseConfigured ? `Connected (${source})` : "Local Preview Fallback"}
            </span>
          </div>
          <div className="adm-item-box">
            <span className="adm-nav-label" style={{ padding: 0 }}>Authentication</span>
            <strong style={{ fontSize: 15 }}>Firebase Auth</strong>
            <span className={`adm-badge ${isFirebaseConfigured ? "ok" : "warn"}`} style={{ alignSelf: "flex-start" }}>
              {isFirebaseConfigured ? "Active" : "Local Preview Fallback"}
            </span>
          </div>
          <div className="adm-item-box">
            <span className="adm-nav-label" style={{ padding: 0 }}>Media Storage</span>
            <strong style={{ fontSize: 15 }}>Cloudinary</strong>
            <span className={`adm-badge ${cloudinaryStatus?.configured ? "ok" : "warn"}`} style={{ alignSelf: "flex-start" }}>
              {cloudinaryStatus?.configured ? `Connected (${cloudinaryStatus.mode})` : "Not configured"}
            </span>
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Page Sections Map</h2>
            <p>Jump straight into any section to edit copy, media, order, or visibility.</p>
          </div>
        </div>
        <div className="adm-grid-2">
          {sections.map(([id, label, visible]) => (
            <div
              key={id}
              className="adm-item-box"
              style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
                <span className={`adm-badge ${visible ? "ok" : "warn"}`} style={{ marginTop: 6 }}>
                  {visible ? "Visible" : "Hidden"}
                </span>
              </div>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() => onNavigate(id)}
              >
                Edit section →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MetaEditor({ data, onChange, onUploadFile, mediaAssets }) {
  const set = (key, val) => onChange({ ...data, [key]: val });

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>SEO &amp; Page Metadata</h2>
            <p>Controls the browser tab title, search description, and brand name across navigation &amp; footer.</p>
          </div>
        </div>
        <div className="adm-stack">
          <div className="adm-grid-2">
            <div className="adm-field">
              <label>Brand Name</label>
              <input
                className="adm-input"
                value={data.brandName || ""}
                onChange={(e) => set("brandName", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Browser Theme Color</label>
              <div className="adm-color-row">
                <input
                  type="color"
                  className="adm-color-swatch"
                  value={data.themeColor || "#d8e3ef"}
                  onChange={(e) => set("themeColor", e.target.value)}
                />
                <input
                  className="adm-input adm-mono"
                  value={data.themeColor || ""}
                  onChange={(e) => set("themeColor", e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="adm-field">
            <label>Page Title (&lt;title&gt;)</label>
            <input
              className="adm-input"
              value={data.title || ""}
              onChange={(e) => set("title", e.target.value)}
            />
          </div>

          <div className="adm-field">
            <label>Meta Description</label>
            <textarea
              className="adm-textarea"
              value={data.description || ""}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Brand Logos &amp; Favicon</h2>
            <p>Upload brand assets via Cloudinary or enter an image path.</p>
          </div>
        </div>
        <div className="adm-stack">
          <MediaUploader
            label="Primary Dark Logo (Navbar, Loader, Footer)"
            value={data.logoDark || ""}
            onChange={(url) => set("logoDark", url)}
            onUploadFile={onUploadFile}
            mediaAssets={mediaAssets}
            contain
          />
          <MediaUploader
            label="Light Logo (alternate / dark backgrounds)"
            value={data.logoLight || ""}
            onChange={(url) => set("logoLight", url)}
            onUploadFile={onUploadFile}
            mediaAssets={mediaAssets}
            contain
          />
          <MediaUploader
            label="Favicon / Apple Touch Icon"
            value={data.favicon || ""}
            onChange={(url) => set("favicon", url)}
            onUploadFile={onUploadFile}
            mediaAssets={mediaAssets}
            contain
          />
        </div>
      </div>
    </div>
  );
}

export function ThemeEditor({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });
  const palette = [
    ["bg", "Dark Obsidian Canvas (--bg)"],
    ["paper", "Warm Alabaster Light Canvas (--paper)"],
    ["accent", "Aerospace Terracotta Accent (--accent)"],
    ["soft", "Elevated Dark Surface / Dock (--soft)"],
    ["ink", "Primary Text on Light (--ink)"],
    ["muted", "Muted Copy on Light (--muted)"],
    ["gold", "Atmospheric Slate Accent (--gold)"],
  ];

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Color Palette</h2>
            <p>Updates CSS custom properties across the entire page and syncs the 3D WebGL scene background &amp; accent.</p>
          </div>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() => onChange({ ...DEFAULT_CONTENT.theme })}
          >
            Reset theme colors
          </button>
        </div>

        <div className="adm-grid-2">
          {palette.map(([key, label]) => (
            <div className="adm-field" key={key}>
              <label>{label}</label>
              <div className="adm-color-row">
                <input
                  type="color"
                  className="adm-color-swatch"
                  value={data[key] || DEFAULT_CONTENT.theme[key]}
                  onChange={(e) => set(key, e.target.value)}
                />
                <input
                  className="adm-input adm-mono"
                  value={data[key] || ""}
                  onChange={(e) => set(key, e.target.value)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>3D Scene &amp; Atmosphere</h2>
            <p>Toggle the interactive Three.js diorama, vignette, and subtle film grain overlay.</p>
          </div>
        </div>
        <div className="adm-stack">
          <label className="adm-toggle">
            <input
              type="checkbox"
              checked={data.sceneEnabled !== false}
              onChange={(e) => set("sceneEnabled", e.target.checked)}
            />
            <span>Enable 3D WebGL clay diorama behind Hero &amp; Process</span>
          </label>
          <label className="adm-toggle">
            <input
              type="checkbox"
              checked={data.vignetteEnabled !== false}
              onChange={(e) => set("vignetteEnabled", e.target.checked)}
            />
            <span>Enable soft radial vignette over 3D scene</span>
          </label>
          <div className="adm-field" style={{ maxWidth: 360 }}>
            <label>Film Grain Opacity ({Math.round((data.grainOpacity ?? 0.07) * 100)}%)</label>
            <input
              type="range"
              min="0"
              max="0.2"
              step="0.01"
              value={data.grainOpacity ?? 0.07}
              onChange={(e) => set("grainOpacity", Number(e.target.value))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavEditor({ data, onChange }) {
  const links = data.links || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const updateLink = (idx, patch) =>
    set(
      "links",
      links.map((l, i) => (i === idx ? { ...l, ...patch } : l)),
    );

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Left Navigation Links</h2>
            <p>Links displayed on the left side of the fixed top navigation bar.</p>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() => set("links", [...links, { label: "New Link", href: "#about" }])}
          >
            + Add link
          </button>
        </div>

        <div className="adm-item-list">
          {links.map((link, idx) => (
            <div className="adm-item-box" key={idx}>
              <div className="adm-item-bar">
                <span className="adm-item-title">
                  <span className="adm-item-idx">#{idx + 1}</span>
                  {link.label || "Untitled"}
                </span>
                <div className="adm-item-actions">
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === 0}
                    onClick={() => set("links", moveItem(links, idx, -1))}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === links.length - 1}
                    onClick={() => set("links", moveItem(links, idx, 1))}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    onClick={() => set("links", links.filter((_, i) => i !== idx))}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>Label</label>
                  <input
                    className="adm-input"
                    value={link.label || ""}
                    onChange={(e) => updateLink(idx, { label: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Target URL / Anchor</label>
                  <input
                    className="adm-input adm-mono"
                    value={link.href || ""}
                    onChange={(e) => updateLink(idx, { href: e.target.value })}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Right Action Buttons</h2>
            <p>Secondary soft pill and primary dark pill in the navbar.</p>
          </div>
        </div>
        <div className="adm-grid-2">
          <div className="adm-item-box">
            <strong>Secondary Pill (soft)</strong>
            <div className="adm-field">
              <label>Label</label>
              <input
                className="adm-input"
                value={data.secondaryCta?.label || ""}
                onChange={(e) =>
                  set("secondaryCta", { ...data.secondaryCta, label: e.target.value })
                }
              />
            </div>
            <div className="adm-field">
              <label>Href</label>
              <input
                className="adm-input adm-mono"
                value={data.secondaryCta?.href || ""}
                onChange={(e) =>
                  set("secondaryCta", { ...data.secondaryCta, href: e.target.value })
                }
              />
            </div>
          </div>
          <div className="adm-item-box">
            <strong>Primary Pill (dark)</strong>
            <div className="adm-field">
              <label>Label</label>
              <input
                className="adm-input"
                value={data.primaryCta?.label || ""}
                onChange={(e) =>
                  set("primaryCta", { ...data.primaryCta, label: e.target.value })
                }
              />
            </div>
            <div className="adm-field">
              <label>Href</label>
              <input
                className="adm-input adm-mono"
                value={data.primaryCta?.href || ""}
                onChange={(e) =>
                  set("primaryCta", { ...data.primaryCta, href: e.target.value })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroEditor({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2>Hero Section</h2>
          <p>Opening headline over the 3D city diorama, subheadline, and bottom scroll cue.</p>
        </div>
      </div>
      <div className="adm-stack">
        <div className="adm-field">
          <label>
            Headline Lines <span className="adm-help">Each line animates in sequentially</span>
          </label>
          <textarea
            className="adm-textarea"
            value={(data.headingLines || []).join("\n")}
            onChange={(e) => set("headingLines", e.target.value.split("\n"))}
          />
        </div>
        <div className="adm-field">
          <label>Subtitle Paragraph</label>
          <textarea
            className="adm-textarea"
            value={data.subtitle || ""}
            onChange={(e) => set("subtitle", e.target.value)}
          />
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Scroll Cue Label</label>
            <input
              className="adm-input"
              value={data.scrollCueText || ""}
              onChange={(e) => set("scrollCueText", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Scroll Cue Target</label>
            <input
              className="adm-input adm-mono"
              value={data.scrollCueHref || ""}
              onChange={(e) => set("scrollCueHref", e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProcessEditor({ data, onChange }) {
  const steps = data.steps || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const updateStep = (idx, patch) =>
    set(
      "steps",
      steps.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    );

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2>Pinned 3D Process Steps</h2>
          <p>
            Each step corresponds to a 3D camera station (Discover → Design → Build → Launch → Support). 5 steps align best with the 3D diorama choreography.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <label className="adm-toggle">
            <input
              type="checkbox"
              checked={data.visible !== false}
              onChange={(e) => set("visible", e.target.checked)}
            />
            <span>Visible</span>
          </label>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() =>
              set("steps", [
                ...steps,
                { title: "New step", text: "Describe this stage of your workflow." },
              ])
            }
          >
            + Add step
          </button>
        </div>
      </div>

      <div className="adm-item-list">
        {steps.map((step, idx) => (
          <div className="adm-item-box" key={idx}>
            <div className="adm-item-bar">
              <span className="adm-item-title">
                <span className="adm-item-idx">{String(idx + 1).padStart(2, "0")}</span>
                {step.title || "Untitled step"}
              </span>
              <div className="adm-item-actions">
                <button
                  type="button"
                  className="adm-btn icon-only"
                  disabled={idx === 0}
                  onClick={() => set("steps", moveItem(steps, idx, -1))}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="adm-btn icon-only"
                  disabled={idx === steps.length - 1}
                  onClick={() => set("steps", moveItem(steps, idx, 1))}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="adm-btn sm danger"
                  disabled={steps.length <= 1}
                  onClick={() => set("steps", steps.filter((_, i) => i !== idx))}
                >
                  Remove
                </button>
              </div>
            </div>
            <div className="adm-field">
              <label>Step Title</label>
              <input
                className="adm-input"
                value={step.title || ""}
                onChange={(e) => updateStep(idx, { title: e.target.value })}
              />
            </div>
            <div className="adm-field">
              <label>Step Description</label>
              <textarea
                className="adm-textarea"
                value={step.text || ""}
                onChange={(e) => updateStep(idx, { text: e.target.value })}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutEditor({ data, onChange }) {
  const features = data.features || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const updateFeat = (idx, patch) =>
    set(
      "features",
      features.map((f, i) => (i === idx ? { ...f, ...patch } : f)),
    );

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>About Section Header</h2>
            <p>The first white sheet section that rises over the 3D scene.</p>
          </div>
          <label className="adm-toggle">
            <input
              type="checkbox"
              checked={data.visible !== false}
              onChange={(e) => set("visible", e.target.checked)}
            />
            <span>Section visible</span>
          </label>
        </div>
        <div className="adm-field">
          <label>
            Split Heading Lines <span className="adm-help">One line per row</span>
          </label>
          <textarea
            className="adm-textarea"
            value={(data.headingLines || []).join("\n")}
            onChange={(e) => set("headingLines", e.target.value.split("\n"))}
          />
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Value Proposition Cards ({features.length})</h2>
            <p>Displayed in a 2×2 architectural grid with custom SVG line icons.</p>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() =>
              set("features", [
                ...features,
                { title: "New capability", text: "Describe this strength.", icon: "sparkles" },
              ])
            }
          >
            + Add card
          </button>
        </div>

        <div className="adm-item-list">
          {features.map((f, idx) => (
            <div className="adm-item-box" key={idx}>
              <div className="adm-item-bar">
                <span className="adm-item-title">
                  <span className="adm-item-idx">#{idx + 1}</span>
                  {f.title || "Untitled"}
                </span>
                <div className="adm-item-actions">
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === 0}
                    onClick={() => set("features", moveItem(features, idx, -1))}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === features.length - 1}
                    onClick={() => set("features", moveItem(features, idx, 1))}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    onClick={() => set("features", features.filter((_, i) => i !== idx))}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="adm-field">
                <label>Title</label>
                <input
                  className="adm-input"
                  value={f.title || ""}
                  onChange={(e) => updateFeat(idx, { title: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label>Description</label>
                <textarea
                  className="adm-textarea"
                  value={f.text || ""}
                  onChange={(e) => updateFeat(idx, { text: e.target.value })}
                />
              </div>
              <IconPicker
                label="Icon (64×64 stroke)"
                value={f.icon}
                presets={FEATURE_ICONS}
                viewBox="0 0 64 64"
                onChange={(icon) => updateFeat(idx, { icon })}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ServicesEditor({ data, onChange }) {
  const items = data.items || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const updateItem = (idx, patch) =>
    set(
      "items",
      items.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    );

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Services Header</h2>
            <p>Kicker label and section headline.</p>
          </div>
          <label className="adm-toggle">
            <input
              type="checkbox"
              checked={data.visible !== false}
              onChange={(e) => set("visible", e.target.checked)}
            />
            <span>Section visible</span>
          </label>
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Kicker</label>
            <input
              className="adm-input"
              value={data.kicker || ""}
              onChange={(e) => set("kicker", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Heading Lines</label>
            <textarea
              className="adm-textarea"
              style={{ minHeight: 56 }}
              value={(data.headingLines || []).join("\n")}
              onChange={(e) => set("headingLines", e.target.value.split("\n"))}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Services Grid ({items.length})</h2>
            <p>Add, edit, reorder, or remove any service offering.</p>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() =>
              set("items", [
                ...items,
                { title: "New Service", text: "What you build and deliver.", icon: "api" },
              ])
            }
          >
            + Add service
          </button>
        </div>

        <div className="adm-item-list">
          {items.map((item, idx) => (
            <div className="adm-item-box" key={idx}>
              <div className="adm-item-bar">
                <span className="adm-item-title">
                  <span className="adm-item-idx">#{idx + 1}</span>
                  {item.title || "Untitled"}
                </span>
                <div className="adm-item-actions">
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === 0}
                    onClick={() => set("items", moveItem(items, idx, -1))}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === items.length - 1}
                    onClick={() => set("items", moveItem(items, idx, 1))}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    onClick={() => set("items", items.filter((_, i) => i !== idx))}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>Service Title</label>
                  <input
                    className="adm-input"
                    value={item.title || ""}
                    onChange={(e) => updateItem(idx, { title: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Description</label>
                  <input
                    className="adm-input"
                    value={item.text || ""}
                    onChange={(e) => updateItem(idx, { text: e.target.value })}
                  />
                </div>
              </div>
              <IconPicker
                label="Service Icon (24×24)"
                value={item.icon}
                presets={SERVICE_ICONS}
                viewBox="0 0 24 24"
                onChange={(icon) => updateItem(idx, { icon })}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function StackEditor({ data, onChange }) {
  const [newTool, setNewTool] = useState("");
  const tools = data.tools || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const addTool = (e) => {
    e.preventDefault();
    const trimmed = newTool.trim();
    if (!trimmed) return;
    set("tools", [...tools, trimmed]);
    setNewTool("");
  };

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2>Technology Stack</h2>
          <p>Manage the centered technology chips section.</p>
        </div>
        <label className="adm-toggle">
          <input
            type="checkbox"
            checked={data.visible !== false}
            onChange={(e) => set("visible", e.target.checked)}
          />
          <span>Section visible</span>
        </label>
      </div>

      <div className="adm-stack">
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>Kicker</label>
            <input
              className="adm-input"
              value={data.kicker || ""}
              onChange={(e) => set("kicker", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Heading Lines</label>
            <textarea
              className="adm-textarea"
              style={{ minHeight: 56 }}
              value={(data.headingLines || []).join("\n")}
              onChange={(e) => set("headingLines", e.target.value.split("\n"))}
            />
          </div>
        </div>
        <div className="adm-field">
          <label>Lede</label>
          <input
            className="adm-input"
            value={data.lede || ""}
            onChange={(e) => set("lede", e.target.value)}
          />
        </div>

        <div className="adm-field">
          <label>Tools &amp; Technologies ({tools.length})</label>
          <div className="adm-chip-list">
            {tools.map((t, idx) => (
              <span className="adm-chip-tag" key={`${t}-${idx}`}>
                <span>{t}</span>
                <button
                  type="button"
                  title="Remove"
                  onClick={() => set("tools", tools.filter((_, i) => i !== idx))}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <form onSubmit={addTool} style={{ display: "flex", gap: 8, marginTop: 10, maxWidth: 420 }}>
            <input
              className="adm-input"
              placeholder="Add technology (e.g. TypeScript, PostgreSQL)..."
              value={newTool}
              onChange={(e) => setNewTool(e.target.value)}
            />
            <button type="submit" className="adm-btn primary">
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export function StatementEditor({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2>Statement Banner</h2>
          <p>Editorial brand statement and call-to-action pill.</p>
        </div>
        <label className="adm-toggle">
          <input
            type="checkbox"
            checked={data.visible !== false}
            onChange={(e) => set("visible", e.target.checked)}
          />
          <span>Section visible</span>
        </label>
      </div>
      <div className="adm-stack">
        <div className="adm-field">
          <label>Heading Lines</label>
          <textarea
            className="adm-textarea"
            value={(data.headingLines || []).join("\n")}
            onChange={(e) => set("headingLines", e.target.value.split("\n"))}
          />
        </div>
        <div className="adm-field">
          <label>Statement Paragraph</label>
          <textarea
            className="adm-textarea"
            value={data.lede || ""}
            onChange={(e) => set("lede", e.target.value)}
          />
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label>CTA Button Label</label>
            <input
              className="adm-input"
              value={data.ctaLabel || ""}
              onChange={(e) => set("ctaLabel", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>CTA Button Target</label>
            <input
              className="adm-input adm-mono"
              value={data.ctaHref || ""}
              onChange={(e) => set("ctaHref", e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqEditor({ data, onChange }) {
  const items = data.items || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const updateQa = (idx, patch) =>
    set(
      "items",
      items.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    );

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>FAQ Section</h2>
            <p>Sticky heading + expandable accordion questions.</p>
          </div>
          <label className="adm-toggle">
            <input
              type="checkbox"
              checked={data.visible !== false}
              onChange={(e) => set("visible", e.target.checked)}
            />
            <span>Section visible</span>
          </label>
        </div>
        <div className="adm-field">
          <label>Heading Lines</label>
          <textarea
            className="adm-textarea"
            style={{ minHeight: 56 }}
            value={(data.headingLines || []).join("\n")}
            onChange={(e) => set("headingLines", e.target.value.split("\n"))}
          />
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Questions &amp; Answers ({items.length})</h2>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() =>
              set("items", [
                ...items,
                { question: "New question?", answer: "Clear and helpful answer." },
              ])
            }
          >
            + Add question
          </button>
        </div>

        <div className="adm-item-list">
          {items.map((qa, idx) => (
            <div className="adm-item-box" key={idx}>
              <div className="adm-item-bar">
                <span className="adm-item-title">
                  <span className="adm-item-idx">Q{idx + 1}</span>
                  {qa.question || "Untitled question"}
                </span>
                <div className="adm-item-actions">
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === 0}
                    onClick={() => set("items", moveItem(items, idx, -1))}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === items.length - 1}
                    onClick={() => set("items", moveItem(items, idx, 1))}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    onClick={() => set("items", items.filter((_, i) => i !== idx))}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="adm-field">
                <label>Question</label>
                <input
                  className="adm-input"
                  value={qa.question || ""}
                  onChange={(e) => updateQa(idx, { question: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label>Answer</label>
                <textarea
                  className="adm-textarea"
                  value={qa.answer || ""}
                  onChange={(e) => updateQa(idx, { answer: e.target.value })}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FinaleEditor({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2>Closing CTA / Contact Section</h2>
          <p>Final centered call-to-action block above the footer.</p>
        </div>
        <label className="adm-toggle">
          <input
            type="checkbox"
            checked={data.visible !== false}
            onChange={(e) => set("visible", e.target.checked)}
          />
          <span>Section visible</span>
        </label>
      </div>
      <div className="adm-stack">
        <div className="adm-field">
          <label>Heading Lines</label>
          <textarea
            className="adm-textarea"
            value={(data.headingLines || []).join("\n")}
            onChange={(e) => set("headingLines", e.target.value.split("\n"))}
          />
        </div>
        <div className="adm-field">
          <label>Lede Paragraph</label>
          <textarea
            className="adm-textarea"
            value={data.lede || ""}
            onChange={(e) => set("lede", e.target.value)}
          />
        </div>
        <div className="adm-grid-2">
          <div className="adm-item-box">
            <strong>Primary CTA Button</strong>
            <div className="adm-field">
              <label>Label</label>
              <input
                className="adm-input"
                value={data.primaryCta?.label || ""}
                onChange={(e) =>
                  set("primaryCta", { ...data.primaryCta, label: e.target.value })
                }
              />
            </div>
            <div className="adm-field">
              <label>Href (mailto: / URL / #anchor)</label>
              <input
                className="adm-input adm-mono"
                value={data.primaryCta?.href || ""}
                onChange={(e) =>
                  set("primaryCta", { ...data.primaryCta, href: e.target.value })
                }
              />
            </div>
          </div>
          <div className="adm-item-box">
            <strong>Secondary CTA Button</strong>
            <div className="adm-field">
              <label>Label</label>
              <input
                className="adm-input"
                value={data.secondaryCta?.label || ""}
                onChange={(e) =>
                  set("secondaryCta", { ...data.secondaryCta, label: e.target.value })
                }
              />
            </div>
            <div className="adm-field">
              <label>Href</label>
              <input
                className="adm-input adm-mono"
                value={data.secondaryCta?.href || ""}
                onChange={(e) =>
                  set("secondaryCta", { ...data.secondaryCta, href: e.target.value })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FooterEditor({ data, onChange }) {
  const columns = data.columns || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const updateCol = (ci, patch) =>
    set(
      "columns",
      columns.map((c, i) => (i === ci ? { ...c, ...patch } : c)),
    );

  const updateColLink = (ci, li, patch) => {
    const col = columns[ci];
    const nextLinks = (col.links || []).map((l, i) => (i === li ? { ...l, ...patch } : l));
    updateCol(ci, { links: nextLinks });
  };

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Footer Brand &amp; Copyright</h2>
            <p>Short company summary and bottom legal line (year is added automatically).</p>
          </div>
        </div>
        <div className="adm-stack">
          <div className="adm-field">
            <label>Footer Tagline / Description</label>
            <textarea
              className="adm-textarea"
              value={data.description || ""}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Copyright Suffix (appears after © {new Date().getFullYear()})</label>
            <input
              className="adm-input"
              value={data.copyrightText || ""}
              onChange={(e) => set("copyrightText", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Footer Link Columns ({columns.length})</h2>
            <p>Manage columns and links displayed in the footer grid.</p>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() =>
              set("columns", [
                ...columns,
                { heading: "New Column", links: [{ label: "Link", href: "#top" }] },
              ])
            }
          >
            + Add column
          </button>
        </div>

        <div className="adm-item-list">
          {columns.map((col, ci) => (
            <div className="adm-item-box" key={ci}>
              <div className="adm-item-bar">
                <div className="adm-field" style={{ flex: 1, maxWidth: 320 }}>
                  <input
                    className="adm-input"
                    value={col.heading || ""}
                    placeholder="Column heading"
                    onChange={(e) => updateCol(ci, { heading: e.target.value })}
                  />
                </div>
                <div className="adm-item-actions">
                  <button
                    type="button"
                    className="adm-btn sm"
                    onClick={() =>
                      updateCol(ci, {
                        links: [...(col.links || []), { label: "New link", href: "#" }],
                      })
                    }
                  >
                    + Link
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    onClick={() => set("columns", columns.filter((_, i) => i !== ci))}
                  >
                    Remove column
                  </button>
                </div>
              </div>

              {(col.links || []).map((link, li) => (
                <div className="adm-grid-2" key={li}>
                  <input
                    className="adm-input"
                    placeholder="Link label"
                    value={link.label || ""}
                    onChange={(e) => updateColLink(ci, li, { label: e.target.value })}
                  />
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      className="adm-input adm-mono"
                      placeholder="Href"
                      value={link.href || ""}
                      onChange={(e) => updateColLink(ci, li, { href: e.target.value })}
                    />
                    <button
                      type="button"
                      className="adm-btn sm danger"
                      onClick={() =>
                        updateCol(ci, {
                          links: (col.links || []).filter((_, i) => i !== li),
                        })
                      }
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
