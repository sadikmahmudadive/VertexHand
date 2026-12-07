"use client";

import MediaUploader from "./MediaUploader";

function moveItem(list, index, dir) {
  const next = [...list];
  const target = index + dir;
  if (target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export function SpotlightEditor({ data, onChange }) {
  const cards = data.cards || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const updateCard = (idx, patch) =>
    set(
      "cards",
      cards.map((c, i) => (i === idx ? { ...c, ...patch } : c)),
    );

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Dual Spotlight Cards</h2>
            <p>The 50/50 tinted Cloud &amp; AI spotlight cards directly below the Hero.</p>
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
                set("cards", [
                  ...cards,
                  {
                    tag: "Platform",
                    brand: "VertexHand Studio",
                    title: "New spotlight headline",
                    text: "Describe this featured capability.",
                    ctaLabel: "Learn more",
                    ctaHref: "#contact",
                    tone: cards.length % 2 === 0 ? "blue" : "lavender",
                  },
                ])
              }
            >
              + Add card
            </button>
          </div>
        </div>

        <div className="adm-item-list">
          {cards.map((card, idx) => (
            <div className="adm-item-box" key={idx}>
              <div className="adm-item-bar">
                <span className="adm-item-title">
                  <span className="adm-item-idx">#{idx + 1}</span>
                  {card.brand || "Untitled card"}
                </span>
                <div className="adm-item-actions">
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === 0}
                    onClick={() => set("cards", moveItem(cards, idx, -1))}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === cards.length - 1}
                    onClick={() => set("cards", moveItem(cards, idx, 1))}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    disabled={cards.length <= 1}
                    onClick={() => set("cards", cards.filter((_, i) => i !== idx))}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="adm-grid-3">
                <div className="adm-field">
                  <label>Corner Tag</label>
                  <input
                    className="adm-input"
                    value={card.tag || ""}
                    onChange={(e) => updateCard(idx, { tag: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Brand / Product Name</label>
                  <input
                    className="adm-input"
                    value={card.brand || ""}
                    onChange={(e) => updateCard(idx, { brand: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Card Tint</label>
                  <select
                    className="adm-select"
                    value={card.tone || "blue"}
                    onChange={(e) => updateCard(idx, { tone: e.target.value })}
                  >
                    <option value="blue">Soft Navy Tint</option>
                    <option value="lavender">Soft Lavender Tint</option>
                  </select>
                </div>
              </div>

              <div className="adm-field">
                <label>Headline</label>
                <input
                  className="adm-input"
                  value={card.title || ""}
                  onChange={(e) => updateCard(idx, { title: e.target.value })}
                />
              </div>

              <div className="adm-field">
                <label>Description</label>
                <textarea
                  className="adm-textarea"
                  value={card.text || ""}
                  onChange={(e) => updateCard(idx, { text: e.target.value })}
                />
              </div>

              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>Action Link Label</label>
                  <input
                    className="adm-input"
                    value={card.ctaLabel || ""}
                    onChange={(e) => updateCard(idx, { ctaLabel: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Action Link Href</label>
                  <input
                    className="adm-input adm-mono"
                    value={card.ctaHref || ""}
                    onChange={(e) => updateCard(idx, { ctaHref: e.target.value })}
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

export function SuiteEditor({ data, onChange }) {
  const set = (key, val) => onChange({ ...data, [key]: val });

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>VertexHand Suite Band (Brand Gold)</h2>
            <p>Full-bleed amber-gold (#ffb300) ecosystem showcase with left positioning and right editorial quote.</p>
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
              <label>Eyebrow Label</label>
              <input
                className="adm-input"
                value={data.eyebrow || ""}
                onChange={(e) => set("eyebrow", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Suite Title</label>
              <input
                className="adm-input"
                value={data.title || ""}
                onChange={(e) => set("title", e.target.value)}
              />
            </div>
          </div>

          <div className="adm-field">
            <label>Subtitle</label>
            <input
              className="adm-input"
              value={data.subtitle || ""}
              onChange={(e) => set("subtitle", e.target.value)}
            />
          </div>

          <div className="adm-field">
            <label>Description</label>
            <textarea
              className="adm-textarea"
              value={data.description || ""}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>

          <div className="adm-grid-2">
            <div className="adm-field">
              <label>Primary Red CTA Label</label>
              <input
                className="adm-input"
                value={data.ctaLabel || ""}
                onChange={(e) => set("ctaLabel", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Primary Red CTA Target</label>
              <input
                className="adm-input adm-mono"
                value={data.ctaHref || ""}
                onChange={(e) => set("ctaHref", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Right Column Editorial Quote</h2>
            <p>Displayed beside the dashed center divider with the dark quote badge.</p>
          </div>
        </div>
        <div className="adm-stack">
          <div className="adm-field">
            <label>Quote Text</label>
            <textarea
              className="adm-textarea"
              value={data.quote || ""}
              onChange={(e) => set("quote", e.target.value)}
            />
          </div>
          <div className="adm-grid-3">
            <div className="adm-field">
              <label>Avatar Initials (2 chars)</label>
              <input
                className="adm-input adm-mono"
                maxLength={4}
                value={data.authorInitials || ""}
                onChange={(e) => set("authorInitials", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Author / Team Name</label>
              <input
                className="adm-input"
                value={data.authorName || ""}
                onChange={(e) => set("authorName", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Role / Location</label>
              <input
                className="adm-input"
                value={data.authorRole || ""}
                onChange={(e) => set("authorRole", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CustomersEditor({
  data,
  onChange,
  projects = [],
  onUploadFile,
  mediaAssets,
}) {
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
            <h2>Our Customers — Dual-Row Colorful Marquee</h2>
            <p>Displayed directly between VertexHand Suite and Engineering Foundation with counter-scrolling rows.</p>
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
              <label>Eyebrow</label>
              <input
                className="adm-input"
                value={data.eyebrow || ""}
                onChange={(e) => set("eyebrow", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Section Title</label>
              <input
                className="adm-input"
                value={data.title || ""}
                onChange={(e) => set("title", e.target.value)}
              />
            </div>
          </div>
          <div className="adm-grid-2">
            <div className="adm-field">
              <label>Bottom Action Link Label</label>
              <input
                className="adm-input"
                value={data.ctaLabel || ""}
                onChange={(e) => set("ctaLabel", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Bottom Action Link Target</label>
              <input
                className="adm-input adm-mono"
                value={data.ctaHref || ""}
                onChange={(e) => set("ctaHref", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Client Logos ({items.length})</h2>
            <p>
              Upload colorful PNG/SVG/WebP client logos via Cloudinary, or leave blank to use built-in colorful wordmarks. Link a project to open its modal on click.
            </p>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() =>
              set("items", [
                ...items,
                {
                  id: `client-${Date.now().toString(36)}`,
                  name: "New Client",
                  logo: "",
                  projectId: "",
                },
              ])
            }
          >
            + Add client logo
          </button>
        </div>

        <div className="adm-item-list">
          {items.map((item, idx) => (
            <div className="adm-item-box" key={item.id || idx}>
              <div className="adm-item-bar">
                <span className="adm-item-title">
                  <span className="adm-item-idx">#{idx + 1}</span>
                  {item.name || "Untitled client"}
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
                  <label>Client Name</label>
                  <input
                    className="adm-input"
                    value={item.name || ""}
                    onChange={(e) => updateItem(idx, { name: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Linked Case Study Modal (Optional)</label>
                  <select
                    className="adm-select"
                    value={item.projectId || ""}
                    onChange={(e) => updateItem(idx, { projectId: e.target.value })}
                  >
                    <option value="">None (display logo only)</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <MediaUploader
                label="Custom Logo Image (optional — transparent PNG/SVG/WebP recommended)"
                value={item.logo || ""}
                onChange={(url) => updateItem(idx, { logo: url })}
                onUploadFile={onUploadFile}
                mediaAssets={mediaAssets}
                contain
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function IndustriesEditor({ data, onChange }) {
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
            <h2>Industries Section Header</h2>
            <p>Clean 4-column industry coverage grid with recommended solution tags.</p>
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
              <label>Eyebrow</label>
              <input
                className="adm-input"
                value={data.eyebrow || ""}
                onChange={(e) => set("eyebrow", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Title</label>
              <input
                className="adm-input"
                value={data.title || ""}
                onChange={(e) => set("title", e.target.value)}
              />
            </div>
          </div>
          <div className="adm-field">
            <label>Subtitle / Lede</label>
            <textarea
              className="adm-textarea"
              value={data.lede || ""}
              onChange={(e) => set("lede", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Industries ({items.length})</h2>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() =>
              set("items", [
                ...items,
                {
                  name: "New Industry",
                  desc: "Tailored workflows and automation for this sector.",
                  solution: "Custom Software",
                },
              ])
            }
          >
            + Add industry
          </button>
        </div>

        <div className="adm-item-list">
          {items.map((ind, idx) => (
            <div className="adm-item-box" key={idx}>
              <div className="adm-item-bar">
                <span className="adm-item-title">
                  <span className="adm-item-idx">{String(idx + 1).padStart(2, "0")}</span>
                  {ind.name || "Untitled industry"}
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
                  <label>Industry Name</label>
                  <input
                    className="adm-input"
                    value={ind.name || ""}
                    onChange={(e) => updateItem(idx, { name: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Solution Tag</label>
                  <input
                    className="adm-input"
                    value={ind.solution || ""}
                    onChange={(e) => updateItem(idx, { solution: e.target.value })}
                  />
                </div>
              </div>
              <div className="adm-field">
                <label>Description</label>
                <input
                  className="adm-input"
                  value={ind.desc || ""}
                  onChange={(e) => updateItem(idx, { desc: e.target.value })}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LabsEditor({ data, onChange }) {
  const insights = data.insights || [];
  const set = (key, val) => onChange({ ...data, [key]: val });

  const updateInsight = (idx, patch) =>
    set(
      "insights",
      insights.map((art, i) => (i === idx ? { ...art, ...patch } : art)),
    );

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>VertexHand Labs &amp; Interactive Calculators</h2>
            <p>Controls section visibility, heading copy for the ROI/Cost/Profit/Brief tools, and Insights articles below.</p>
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
              <label>Eyebrow</label>
              <input
                className="adm-input"
                value={data.eyebrow || ""}
                onChange={(e) => set("eyebrow", e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label>Title</label>
              <input
                className="adm-input"
                value={data.title || ""}
                onChange={(e) => set("title", e.target.value)}
              />
            </div>
          </div>
          <div className="adm-field">
            <label>Lede Paragraph</label>
            <textarea
              className="adm-textarea"
              value={data.lede || ""}
              onChange={(e) => set("lede", e.target.value)}
            />
          </div>
          <div className="adm-field">
            <label>Insights Strip Heading</label>
            <input
              className="adm-input"
              value={data.insightsEyebrow || ""}
              onChange={(e) => set("insightsEyebrow", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Engineering Perspectives &amp; Insights ({insights.length})</h2>
            <p>Expandable insight cards shown directly beneath the Labs calculators.</p>
          </div>
          <button
            type="button"
            className="adm-btn sm primary"
            onClick={() =>
              set("insights", [
                ...insights,
                {
                  id: `insight-${Date.now().toString(36)}`,
                  category: "Engineering",
                  title: "New engineering perspective",
                  summary: "Short preview summary.",
                  body: "Full article body shown when the card is clicked.",
                },
              ])
            }
          >
            + Add article
          </button>
        </div>

        <div className="adm-item-list">
          {insights.map((art, idx) => (
            <div className="adm-item-box" key={art.id || idx}>
              <div className="adm-item-bar">
                <span className="adm-item-title">
                  <span className="adm-item-idx">0{idx + 1}</span>
                  {art.title || "Untitled insight"}
                </span>
                <div className="adm-item-actions">
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === 0}
                    onClick={() => set("insights", moveItem(insights, idx, -1))}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn icon-only"
                    disabled={idx === insights.length - 1}
                    onClick={() => set("insights", moveItem(insights, idx, 1))}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    onClick={() => set("insights", insights.filter((_, i) => i !== idx))}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label>Category</label>
                  <input
                    className="adm-input"
                    value={art.category || ""}
                    onChange={(e) => updateInsight(idx, { category: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label>Title</label>
                  <input
                    className="adm-input"
                    value={art.title || ""}
                    onChange={(e) => updateInsight(idx, { title: e.target.value })}
                  />
                </div>
              </div>
              <div className="adm-field">
                <label>Card Summary (collapsed)</label>
                <input
                  className="adm-input"
                  value={art.summary || ""}
                  onChange={(e) => updateInsight(idx, { summary: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label>Full Body (expanded on click)</label>
                <textarea
                  className="adm-textarea"
                  value={art.body || ""}
                  onChange={(e) => updateInsight(idx, { body: e.target.value })}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
