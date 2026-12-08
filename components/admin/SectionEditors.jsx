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
  dirty,
  cloudinaryStatus,
  mediaCount,
  onNavigate,
  onSaveNow,
  saving,
}) {
  const sections = [
    ["hero", "Hero & Featured Card", "Headline, CTAs & directory", true],
    ["spotlight", "Dual Spotlight", "Cloud & AI tinted cards", content.spotlight?.visible !== false],
    ["suite", "VertexHand Suite", "Brand amber-gold band", content.suite?.visible !== false],
    ["customers", "Our Customers", "Dual-row colorful marquee", content.customers?.visible !== false],
    ["stack", "Engineering Stack", "Technology wordmark strip", content.stack?.visible !== false],
    ["services", "Capabilities", `${content.services?.items?.length || 0} service cards`, content.services?.visible !== false],
    ["projects", "Products & Work", `${content.projects?.items?.length || 0} portfolio items`, content.projects?.visible !== false],
    ["about", "Core Values", "Elevated 2×2 value card", content.about?.visible !== false],
    ["process", "Delivery Process", "Brand navy 5-step band", content.process?.visible !== false],
    ["industries", "Industries", `${content.industries?.items?.length || 0} sector cells`, content.industries?.visible !== false],
    ["labs", "Labs & Insights", `${content.labs?.insights?.length || 0} insight articles`, content.labs?.visible !== false],
    ["faq", "FAQ Accordion", `${content.faq?.items?.length || 0} Q&A items`, content.faq?.visible !== false],
  ];

  const projectsCount = content.projects?.items?.length || 0;
  const clientsCount = content.customers?.items?.length || 0;
  const servicesCount = content.services?.items?.length || 0;
  const industriesCount = content.industries?.items?.length || 0;
  const faqCount = content.faq?.items?.length || 0;
  const visibleSections = sections.filter(([, , , v]) => v).length;
  const hiddenSections = sections.length - visibleSections;
  const totalEntities = projectsCount + clientsCount + servicesCount + industriesCount + faqCount;

  const maxBar = Math.max(projectsCount, clientsCount, servicesCount, industriesCount, 1);
  const barHeight = (val) => `${Math.max(28, Math.round((val / maxBar) * 110))}px`;

  return (
    <div className="adm-stack">
      {/* Top 50/50 Signature Warm Cream & Vivid Orange Bento Cards */}
      <div className="adm-bento-2">
        <div className="adm-hero-cream">
          <div className="adm-hero-card-top">
            <h3>Content inventory</h3>
            <button
              type="button"
              className="adm-hero-icon-btn"
              title="Edit Products & Work"
              onClick={() => onNavigate("projects")}
            >
              ↗
            </button>
          </div>

          <div className="adm-bar-chart">
            <div className="adm-bar-col">
              <span className="adm-bar-num">{projectsCount}</span>
              <span className="adm-bar-lbl">Products</span>
              <div className="adm-bar-fill solid" style={{ height: barHeight(projectsCount) }} />
            </div>
            <div className="adm-bar-col">
              <span className="adm-bar-num">{clientsCount}</span>
              <span className="adm-bar-lbl">Clients</span>
              <div className="adm-bar-fill dots" style={{ height: barHeight(clientsCount) }} />
            </div>
            <div className="adm-bar-col">
              <span className="adm-bar-num">{servicesCount}</span>
              <span className="adm-bar-lbl">Capabilities</span>
              <div className="adm-bar-fill hatch" style={{ height: barHeight(servicesCount) }} />
            </div>
            <div className="adm-bar-col">
              <span className="adm-bar-num">{industriesCount}</span>
              <span className="adm-bar-lbl">Industries</span>
              <div className="adm-bar-fill grad" style={{ height: barHeight(industriesCount) }} />
            </div>
          </div>
        </div>

        <div className="adm-hero-orange">
          <div className="adm-hero-card-top">
            <h3>Website mix</h3>
            <button
              type="button"
              className="adm-hero-icon-btn"
              title="Edit Brand Theme"
              onClick={() => onNavigate("theme")}
            >
              ↗
            </button>
          </div>

          <div className="adm-orange-body">
            <ul className="adm-orange-legend">
              <li>
                <span className="adm-swatch grad" />
                <span>Visible bands</span>
                <strong>{visibleSections}</strong>
              </li>
              <li>
                <span className="adm-swatch dots" />
                <span>FAQ &amp; Insights</span>
                <strong>{faqCount + (content.labs?.insights?.length || 0)}</strong>
              </li>
              <li>
                <span className="adm-swatch hatch" />
                <span>Media assets</span>
                <strong>{mediaCount}</strong>
              </li>
              <li>
                <span className="adm-swatch solid" />
                <span>Hidden bands</span>
                <strong>{hiddenSections}</strong>
              </li>
            </ul>

            <div className="adm-half-pie-wrap" aria-hidden="true">
              <span className="adm-pie-pill">{totalEntities}</span>
              <svg viewBox="0 0 210 112" width="210" height="112">
                <defs>
                  <linearGradient id="admPieGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#161a2d" />
                    <stop offset="100%" stopColor="#e88a14" />
                  </linearGradient>
                  <pattern id="admPieDots" width="6" height="6" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.15" fill="#161a2d" opacity="0.7" />
                  </pattern>
                  <pattern id="admPieHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                    <line x1="0" y1="0" x2="0" y2="7" stroke="#161a2d" strokeWidth="2.1" />
                  </pattern>
                </defs>
                {/* Left gradient slice */}
                <path d="M 105 112 L 15 112 A 90 90 0 0 1 92 23 Z" fill="url(#admPieGrad)" />
                {/* Middle dotted slice */}
                <path d="M 105 112 L 96 23 A 90 90 0 0 1 169 48 Z" fill="url(#admPieDots)" />
                {/* Right hatched slice */}
                <path d="M 105 112 L 171 52 A 90 90 0 0 1 195 112 Z" fill="url(#admPieHatch)" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Full-Width Tactile Sync Pipeline Card */}
      <div className="adm-route-card">
        <div className="adm-route-left">
          <h3>Publishing &amp; Cloud Sync</h3>
          <p className="adm-route-sub">
            {visibleSections} active homepage bands · {dirty ? "Unsaved local draft ready to publish" : "All changes live"}
          </p>
          <p className="adm-route-meta">
            Firebase Firestore real-time document sync paired with Cloudinary CDN asset storage
          </p>

          <div className="adm-route-chips">
            <div className="adm-service-chip">
              <span className="adm-service-icon">FS</span>
              <div>
                <strong>Firestore</strong>
                <span>{isFirebaseConfigured ? `Connected (${source})` : "Local Preview"}</span>
              </div>
            </div>
            <div className="adm-service-chip">
              <span className="adm-service-icon">AU</span>
              <div>
                <strong>Firebase Auth</strong>
                <span>{isFirebaseConfigured ? "Session active" : "Local Preview"}</span>
              </div>
            </div>
            <div className="adm-service-chip">
              <span className="adm-service-icon">CL</span>
              <div>
                <strong>Cloudinary</strong>
                <span>{cloudinaryStatus?.configured ? cloudinaryStatus.mode : "Pending keys"}</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`adm-route-visual${saving ? " is-saving" : dirty ? " is-dirty" : " is-live"}`}>
          <button
            type="button"
            className="adm-route-jump"
            title="Publish current state now"
            disabled={saving}
            onClick={() => onSaveNow(content)}
          >
            ↗
          </button>

          <svg
            className="adm-sync-svg"
            viewBox="0 0 400 156"
            width="100%"
            height="156"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="admArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#15192b" />
                <stop offset="50%" stopColor="#f28c18" />
                <stop offset="100%" stopColor="#16a34a" />
              </linearGradient>
              <radialGradient id="admWarmHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
              <filter id="admNodeShadow" x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#15192b" floodOpacity="0.12" />
              </filter>
              <path id="admPathMain" d="M 74 84 Q 134 32 198 48 T 318 84" />
              <path id="admPathReturn" d="M 318 92 Q 198 134 74 92" />
            </defs>

            {/* Soft breathing warm terrain blobs */}
            <g className="adm-blob-a">
              <ellipse cx="78" cy="86" rx="58" ry="42" fill="#f3efe7" />
              <ellipse cx="78" cy="86" rx="31" ry="24" fill="#f6d5a9" opacity="0.72" />
            </g>
            <g className="adm-blob-b">
              <ellipse cx="316" cy="84" rx="68" ry="48" fill="#f3efe7" />
              <ellipse cx="316" cy="84" rx="34" ry="26" fill="url(#admWarmHalo)" />
            </g>
            <ellipse cx="198" cy="52" rx="46" ry="28" fill="#faf6ee" opacity="0.9" />

            {/* Subtle background grid dots */}
            <g fill="#15192b" opacity="0.08">
              <circle cx="144" cy="96" r="1.4" />
              <circle cx="164" cy="96" r="1.4" />
              <circle cx="184" cy="96" r="1.4" />
              <circle cx="204" cy="96" r="1.4" />
              <circle cx="224" cy="96" r="1.4" />
              <circle cx="244" cy="96" r="1.4" />
            </g>

            {/* Animated flowing dashed pipeline arcs */}
            <path
              d="M 74 84 Q 134 32 198 48 T 318 84"
              fill="none"
              stroke="url(#admArcGrad)"
              strokeWidth="2.1"
              strokeDasharray="5 6"
              strokeLinecap="round"
              className="adm-dash-flow"
            />
            <path
              d="M 318 92 Q 198 134 74 92"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="1.25"
              strokeDasharray="3 6"
              opacity="0.55"
              className="adm-dash-flow reverse"
            />

            {/* Gliding live data packets */}
            <circle r="4.2" fill="#f28c18">
              <animateMotion
                dur={saving ? "1.1s" : dirty ? "2.1s" : "3.1s"}
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href="#admPathMain" />
              </animateMotion>
            </circle>
            <circle r="2.8" fill="#15192b" opacity="0.75">
              <animateMotion
                dur={saving ? "1.1s" : dirty ? "2.1s" : "3.1s"}
                begin="1.05s"
                repeatCount="indefinite"
              >
                <mpath href="#admPathMain" />
              </animateMotion>
            </circle>
            <circle r="2.5" fill="#16a34a" opacity="0.75">
              <animateMotion
                dur={saving ? "1.8s" : "4.4s"}
                repeatCount="indefinite"
              >
                <mpath href="#admPathReturn" />
              </animateMotion>
            </circle>

            {/* Node 1: CMS Studio (Left) */}
            <g transform="translate(74, 84)" filter="url(#admNodeShadow)">
              {(dirty || saving) && (
                <circle r="20" fill="none" stroke="#f28c18" strokeWidth="1.6" className="adm-sonar" />
              )}
              <rect x="-18" y="-18" width="36" height="36" rx="11" fill="#15192b" />
              <rect x="-8" y="-6" width="16" height="2.4" rx="1.2" fill="#ffffff" />
              <rect x="-8" y="-0.8" width="11" height="2.4" rx="1.2" fill="#ffb300" />
              <rect x="-8" y="4.4" width="14" height="2.4" rx="1.2" fill="#ffffff" opacity="0.72" />
              <text
                x="0"
                y="31"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="#6c7284"
              >
                CMS Draft
              </text>
            </g>

            {/* Node 2: Floating Cloud & CDN Hub (Center-Top) */}
            <g className="adm-float-hub">
              <g transform="translate(198, 46)" filter="url(#admNodeShadow)">
                <circle r="19" fill="#ffffff" stroke="rgba(21,25,43,0.1)" strokeWidth="1.2" />
                <path
                  d="M 5.5 3.5 H -5 A 4.2 4.2 0 0 1 -5.6 -4.8 A 5.6 5.6 0 0 1 5.2 -3.2 A 3.4 3.4 0 0 1 5.5 3.5 Z"
                  fill="none"
                  stroke="#15192b"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Live Cloud Status Beacon */}
                <circle
                  cx="13"
                  cy="-12"
                  r="5.5"
                  fill={cloudinaryStatus?.configured && isFirebaseConfigured ? "#dcfce7" : "#fef3c7"}
                />
                <circle
                  cx="13"
                  cy="-12"
                  r="2.8"
                  fill={cloudinaryStatus?.configured && isFirebaseConfigured ? "#16a34a" : "#d97706"}
                  className="adm-beacon"
                />
                <text
                  x="0"
                  y="30"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="600"
                  fill="#6c7284"
                >
                  Cloud Edge
                </text>
              </g>
            </g>

            {/* Node 3: Live Website (Right) */}
            <g transform="translate(318, 84)" filter="url(#admNodeShadow)">
              <circle r="20" fill="none" stroke="#f28c18" strokeWidth="1.6" className="adm-sonar" />
              <circle
                r="20"
                fill="none"
                stroke="#16a34a"
                strokeWidth="1.2"
                className="adm-sonar delay"
              />
              {saving && (
                <circle
                  r="24"
                  fill="none"
                  stroke="#15192b"
                  strokeWidth="1.8"
                  strokeDasharray="10 8"
                  className="adm-spin-ring"
                />
              )}
              <circle r="18" fill="#f28c18" stroke="#15192b" strokeWidth="2" />
              <circle r="7.5" fill="none" stroke="#ffffff" strokeWidth="1.6" />
              <ellipse rx="3.4" ry="7.5" fill="none" stroke="#ffffff" strokeWidth="1.4" />
              <line x1="-7.5" y1="0" x2="7.5" y2="0" stroke="#ffffff" strokeWidth="1.4" />
              <text
                x="0"
                y="31"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="#15192b"
              >
                Live Site
              </text>
            </g>
          </svg>

          <span className="adm-route-pill">
            <i className="adm-pill-pulse" aria-hidden="true" />
            {saving ? "Syncing..." : dirty ? "Draft Ready" : "Live Synced"}
          </span>
          <span className="adm-route-tag">{visibleSections} bands</span>
        </div>
      </div>

      {/* Bottom 4-Column Tactile KPI Cards */}
      <div className="adm-kpi-grid">
        <div className="adm-kpi-card">
          <div className="adm-kpi-top">
            <span>Products &amp; Work</span>
            <span className="adm-kpi-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </span>
          </div>
          <div className="adm-kpi-val">{projectsCount}</div>
          <div className="adm-kpi-trend">
            <span className="adm-kpi-pill">Featured in Hero</span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-top">
            <span>Capabilities</span>
            <span className="adm-kpi-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
              </svg>
            </span>
          </div>
          <div className="adm-kpi-val">{servicesCount}</div>
          <div className="adm-kpi-trend">
            <span className="adm-kpi-pill">4×3 directory</span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-top">
            <span>Client Logos</span>
            <span className="adm-kpi-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
              </svg>
            </span>
          </div>
          <div className="adm-kpi-val">{clientsCount}</div>
          <div className="adm-kpi-trend">
            <span className="adm-kpi-pill warm">Dual marquee</span>
          </div>
        </div>

        <div className="adm-kpi-card">
          <div className="adm-kpi-top">
            <span>Cloudinary Media</span>
            <span className="adm-kpi-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </span>
          </div>
          <div className="adm-kpi-val">{mediaCount}</div>
          <div className="adm-kpi-trend">
            <span className={`adm-kpi-pill${cloudinaryStatus?.configured ? "" : " warm"}`}>
              {cloudinaryStatus?.configured ? "CDN active" : "Setup pending"}
            </span>
          </div>
        </div>
      </div>

      {/* Sub-module Quick-Jump Cards */}
      <div>
        <h3 className="adm-submod-heading">Quick-edit sections</h3>
        <div className="adm-submod-grid">
          {sections.map(([id, label, desc, visible]) => (
            <button
              key={id}
              type="button"
              className="adm-submod-card"
              onClick={() => onNavigate(id)}
            >
              <div className="adm-submod-top">
                <div>
                  <div className="adm-submod-title">{label}</div>
                  <div className="adm-submod-meta">{desc}</div>
                </div>
                <span className="adm-submod-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <div>
                <span className={`adm-badge ${visible ? "ok" : "warn"}`}>
                  {visible ? "Visible" : "Hidden"}
                </span>
              </div>
            </button>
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
    ["blue", "Brand Deep Navy (--blue & Process Band)"],
    ["gold", "Brand Amber Gold (--gold & Suite Band)"],
    ["accent", "Primary Crimson CTA (--accent)"],
    ["bg", "Hero & Soft Canvas (--bg)"],
    ["paper", "Pure White Surface (--paper)"],
    ["soft", "Soft Grey Band Surface (--soft)"],
    ["ink", "Primary Ink (--ink)"],
    ["muted", "Muted Body Copy (--muted)"],
  ];

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Brand Color Identity</h2>
            <p>Updates live CSS design tokens across every band, button, and accent on the public website.</p>
          </div>
          <button
            type="button"
            className="adm-btn sm"
            onClick={() => onChange({ ...DEFAULT_CONTENT.theme })}
          >
            Reset VertexHand brand colors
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
                  value={data[key] || DEFAULT_CONTENT.theme[key] || ""}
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
            <h2>Motion &amp; Scroll Behavior</h2>
            <p>Control repeating scroll entrance animations and the top scroll progress bar (respects user reduced-motion preferences).</p>
          </div>
        </div>
        <div className="adm-stack">
          <label className="adm-toggle">
            <input
              type="checkbox"
              checked={data.scrollAnimations !== false}
              onChange={(e) => set("scrollAnimations", e.target.checked)}
            />
            <span>Enable repeating scroll animations &amp; navbar progress bar</span>
          </label>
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
            <h2>Primary Navbar CTA &amp; Optional Link</h2>
            <p>Right-aligned crimson button (outlined over Hero, solid after scrolling) and optional extra nav link.</p>
          </div>
        </div>
        <div className="adm-grid-2">
          <div className="adm-item-box">
            <strong>Primary CTA Button (Crimson)</strong>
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
          <div className="adm-item-box">
            <strong>Optional Secondary Link (leave blank to hide)</strong>
            <div className="adm-field">
              <label>Label</label>
              <input
                className="adm-input"
                placeholder="Optional extra link..."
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
                placeholder="#stack"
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

export function HeroEditor({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Hero Headline &amp; Value Proposition</h2>
            <p>Instant-rendering, SEO-first hero headline paired with the floating Featured Products &amp; Work directory card.</p>
          </div>
        </div>
        <div className="adm-stack">
          <div className="adm-field">
            <label>
              Headline Lines (&lt;h1&gt;) <span className="adm-help">One line per row</span>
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
          <div className="adm-field">
            <label>
              Highlights Strip <span className="adm-help">Separate items with ·</span>
            </label>
            <input
              className="adm-input"
              value={data.scrollCueText || ""}
              onChange={(e) => set("scrollCueText", e.target.value)}
            />
          </div>
          <div className="adm-grid-2">
            <div className="adm-field">
              <label>Primary CTA Label (Red Button)</label>
              <input
                className="adm-input"
                value={data.primaryCtaLabel || ""}
                onChange={(e) => set("primaryCtaLabel", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Primary CTA Target</label>
              <input
                className="adm-input adm-mono"
                value={data.primaryCtaHref || ""}
                onChange={(e) => set("primaryCtaHref", e.target.value)}
              />
            </div>
          </div>
          <div className="adm-grid-2">
            <div className="adm-field">
              <label>Secondary Link Label</label>
              <input
                className="adm-input"
                value={data.secondaryCtaLabel || ""}
                onChange={(e) => set("secondaryCtaLabel", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Secondary Link Target</label>
              <input
                className="adm-input adm-mono"
                value={data.secondaryCtaHref || ""}
                onChange={(e) => set("secondaryCtaHref", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Right Floating Directory Card</h2>
            <p>Automatically showcases your first 6 items from Products &amp; Work. Customize the card header and footer link below.</p>
          </div>
        </div>
        <div className="adm-grid-3">
          <div className="adm-field">
            <label>Card Eyebrow Heading</label>
            <input
              className="adm-input"
              value={data.featuredHeading || ""}
              onChange={(e) => set("featuredHeading", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Bottom Link Label</label>
            <input
              className="adm-input"
              value={data.featuredFootLabel || ""}
              onChange={(e) => set("featuredFootLabel", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Bottom Link Target</label>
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

export function ProcessEditor({ data, statement, onChange, onStatementChange }) {
  const steps = data.steps || [];
  const set = (key, val) => onChange({ ...data, [key]: val });
  const setStmt = (key, val) => onStatementChange?.({ ...statement, [key]: val });

  const updateStep = (idx, patch) =>
    set(
      "steps",
      steps.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    );

  return (
    <div className="adm-stack">
      {statement && onStatementChange && (
        <div className="adm-card">
          <div className="adm-card-head">
            <div>
              <h2>Delivery Process Band Header (Brand Navy)</h2>
              <p>Heading, intro paragraph, and bottom white-outline CTA inside the #1b235e process band.</p>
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
                style={{ minHeight: 56 }}
                value={(statement.headingLines || []).join("\n")}
                onChange={(e) => setStmt("headingLines", e.target.value.split("\n"))}
              />
            </div>
            <div className="adm-field">
              <label>Intro Statement</label>
              <textarea
                className="adm-textarea"
                value={statement.lede || ""}
                onChange={(e) => setStmt("lede", e.target.value)}
              />
            </div>
            <div className="adm-grid-2">
              <div className="adm-field">
                <label>Bottom CTA Button Label</label>
                <input
                  className="adm-input"
                  value={statement.ctaLabel || ""}
                  onChange={(e) => setStmt("ctaLabel", e.target.value)}
                />
              </div>
              <div className="adm-field">
                <label>Bottom CTA Target</label>
                <input
                  className="adm-input adm-mono"
                  value={statement.ctaHref || ""}
                  onChange={(e) => setStmt("ctaHref", e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Sequential Delivery Steps ({steps.length})</h2>
            <p>
              Reveals one by one on scroll with brand amber-gold numerals (01 → 05).
            </p>
          </div>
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
            <h2>Core Values Card Header</h2>
            <p>Elevated centered white card overlapping the subtle geometric backdrop.</p>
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
