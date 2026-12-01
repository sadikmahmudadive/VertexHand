"use client";

import MediaUploader from "./MediaUploader";

const ART_KINDS = [
  ["web", "Website / Browser"],
  ["app", "Mobile App"],
  ["dash", "Dashboard / Portal"],
  ["pos", "POS Terminal"],
  ["crm", "CRM Board"],
  ["iot", "IoT / Embedded"],
];

function moveItem(list, index, dir) {
  const next = [...list];
  const target = index + dir;
  if (target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export default function ProjectsEditor({
  data,
  onChange,
  onUploadFile,
  mediaAssets,
}) {
  const categories = data.categories || [];
  const items = data.items || [];

  const updateField = (key, val) => onChange({ ...data, [key]: val });

  const updateCategory = (idx, patch) => {
    const next = categories.map((c, i) => (i === idx ? { ...c, ...patch } : c));
    updateField("categories", next);
  };

  const addCategory = () => {
    const id = `cat-${categories.length + 1}`;
    updateField("categories", [...categories, { id, label: "New Category" }]);
  };

  const removeCategory = (idx) => {
    updateField(
      "categories",
      categories.filter((_, i) => i !== idx),
    );
  };

  const updateProject = (idx, patch) => {
    const next = items.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    updateField("items", next);
  };

  const addProject = () => {
    const id = `project-${Date.now().toString(36)}`;
    const firstNonAll = categories.find((c) => c.id !== "all")?.id || "web";
    updateField("items", [
      ...items,
      {
        id,
        title: "New Project",
        cat: firstNonAll,
        catLabel: "Web application",
        kind: "web",
        hue: 220,
        image: "",
        url: "",
        tagline: "Short one-line summary of the product.",
        desc: "Detailed description shown inside the project modal.",
        highlights: ["Key feature one", "Key feature two"],
        stack: ["Next.js", "React"],
        sample: false,
      },
    ]);
  };

  const removeProject = (idx) => {
    updateField(
      "items",
      items.filter((_, i) => i !== idx),
    );
  };

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Projects Section Header</h2>
            <p>Control visibility, headings, and modal action button labels.</p>
          </div>
          <label className="adm-toggle">
            <input
              type="checkbox"
              checked={data.visible !== false}
              onChange={(e) => updateField("visible", e.target.checked)}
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
                onChange={(e) => updateField("kicker", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>
                Heading lines <span className="adm-help">One line per row</span>
              </label>
              <textarea
                className="adm-textarea"
                style={{ minHeight: 56 }}
                value={(data.headingLines || []).join("\n")}
                onChange={(e) =>
                  updateField(
                    "headingLines",
                    e.target.value.split("\n"),
                  )
                }
              />
            </div>
          </div>

          <div className="adm-field">
            <label>Lede / Intro paragraph</label>
            <textarea
              className="adm-textarea"
              style={{ minHeight: 64 }}
              value={data.lede || ""}
              onChange={(e) => updateField("lede", e.target.value)}
            />
          </div>

          <div className="adm-grid-3">
            <div className="adm-field">
              <label>Card link label</label>
              <input
                className="adm-input"
                value={data.viewMoreLabel || ""}
                onChange={(e) => updateField("viewMoreLabel", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Modal primary CTA</label>
              <input
                className="adm-input"
                value={data.ctaLabel || ""}
                onChange={(e) => updateField("ctaLabel", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Modal live site button</label>
              <input
                className="adm-input"
                value={data.liveSiteLabel || ""}
                onChange={(e) => updateField("liveSiteLabel", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Filter Categories</h2>
            <p>Categories automatically show as filter chips when at least one project matches.</p>
          </div>
          <button type="button" className="adm-btn sm primary" onClick={addCategory}>
            + Add category
          </button>
        </div>

        <div className="adm-item-list">
          {categories.map((c, idx) => (
            <div className="adm-item-box" key={idx}>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>Category ID (slug)</label>
                  <input
                    className="adm-input adm-mono"
                    value={c.id}
                    disabled={c.id === "all"}
                    onChange={(e) => updateCategory(idx, { id: e.target.value.trim() })}
                  />
                </div>
                <div className="adm-field">
                  <label>Display Label</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      className="adm-input"
                      value={c.label}
                      onChange={(e) => updateCategory(idx, { label: e.target.value })}
                    />
                    {c.id !== "all" && (
                      <button
                        type="button"
                        className="adm-btn sm danger"
                        onClick={() => removeCategory(idx)}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Projects ({items.length})</h2>
            <p>Manage portfolio items, Cloudinary screenshots, highlights, tech tags, and live links.</p>
          </div>
          <button type="button" className="adm-btn sm primary" onClick={addProject}>
            + Add project
          </button>
        </div>

        <div className="adm-item-list">
          {items.map((p, idx) => (
            <div className="adm-item-box" key={p.id || idx}>
              <div className="adm-item-bar">
                <div className="adm-item-title">
                  <span className="adm-item-idx">#{idx + 1}</span>
                  <span>{p.title || "Untitled Project"}</span>
                </div>
                <div className="adm-item-actions">
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === 0}
                    title="Move up"
                    onClick={() => updateField("items", moveItem(items, idx, -1))}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === items.length - 1}
                    title="Move down"
                    onClick={() => updateField("items", moveItem(items, idx, 1))}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    onClick={() => removeProject(idx)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="adm-grid-3">
                <div className="adm-field">
                  <label>Project Title</label>
                  <input
                    className="adm-input"
                    value={p.title || ""}
                    onChange={(e) => updateProject(idx, { title: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Slug / ID</label>
                  <input
                    className="adm-input adm-mono"
                    value={p.id || ""}
                    onChange={(e) => updateProject(idx, { id: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Filter Category</label>
                  <select
                    className="adm-select"
                    value={p.cat || "web"}
                    onChange={(e) => updateProject(idx, { cat: e.target.value })}
                  >
                    {categories
                      .filter((c) => c.id !== "all")
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label} ({c.id})
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>Category Badge Label</label>
                  <input
                    className="adm-input"
                    value={p.catLabel || ""}
                    onChange={(e) => updateProject(idx, { catLabel: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Live Website URL</label>
                  <input
                    className="adm-input adm-mono"
                    placeholder="https://..."
                    value={p.url || ""}
                    onChange={(e) => updateProject(idx, { url: e.target.value })}
                  />
                </div>
              </div>

              <MediaUploader
                label="Project Screenshot (Cloudinary or static path)"
                value={p.image || ""}
                onChange={(url) => updateProject(idx, { image: url })}
                onUploadFile={onUploadFile}
                mediaAssets={mediaAssets}
              />

              <div className="adm-grid-3">
                <div className="adm-field">
                  <label>Fallback SVG Art (when no image)</label>
                  <select
                    className="adm-select"
                    value={p.kind || "web"}
                    onChange={(e) => updateProject(idx, { kind: e.target.value })}
                  >
                    {ART_KINDS.map(([k, lbl]) => (
                      <option key={k} value={k}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="adm-field">
                  <label>Fallback Art Hue ({p.hue ?? 200}°)</label>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={p.hue ?? 200}
                    onChange={(e) => updateProject(idx, { hue: Number(e.target.value) })}
                  />
                </div>
                <div className="adm-field" style={{ justifyContent: "flex-end" }}>
                  <label className="adm-toggle">
                    <input
                      type="checkbox"
                      checked={Boolean(p.sample)}
                      onChange={(e) => updateProject(idx, { sample: e.target.checked })}
                    />
                    <span>Show &quot;Sample&quot; badge</span>
                  </label>
                </div>
              </div>

              <div className="adm-field">
                <label>Card Tagline</label>
                <input
                  className="adm-input"
                  value={p.tagline || ""}
                  onChange={(e) => updateProject(idx, { tagline: e.target.value })}
                />
              </div>

              <div className="adm-field">
                <label>Full Description (shown in popup modal)</label>
                <textarea
                  className="adm-textarea"
                  value={p.desc || ""}
                  onChange={(e) => updateProject(idx, { desc: e.target.value })}
                />
              </div>

              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>
                    Highlights <span className="adm-help">One bullet point per line</span>
                  </label>
                  <textarea
                    className="adm-textarea"
                    value={(p.highlights || []).join("\n")}
                    onChange={(e) =>
                      updateProject(idx, {
                        highlights: e.target.value.split("\n").filter((s) => s.trim() !== ""),
                      })
                    }
                  />
                </div>
                <div className="adm-field">
                  <label>
                    Tech Stack Tags <span className="adm-help">Comma separated</span>
                  </label>
                  <textarea
                    className="adm-textarea"
                    value={(p.stack || []).join(", ")}
                    onChange={(e) =>
                      updateProject(idx, {
                        stack: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
