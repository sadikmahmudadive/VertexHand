"use client";

import { useMemo, useState } from "react";
import SplitHeading from "./SplitHeading";

/* Industries Matrix + VertexHand Labs Interactive Tools & Insights
   Adopted from the VertexHand product-led & service-led blueprint and styled
   in the Swiss architectural obsidian / alabaster / terracotta design system. */

const INDUSTRIES = [
  { name: "E-commerce & F-commerce", desc: "Order, inventory, courier and sales automation.", solution: "FBecommerce" },
  { name: "Textile & RMG", desc: "Production, costing, merchandising and inventory control.", solution: "Custom ERP" },
  { name: "Manufacturing", desc: "BOM, procurement, production lines and QA tracking.", solution: "Custom ERP" },
  { name: "Retail & Wholesale", desc: "Multi-branch stock, POS, dealer ledgers and accounts.", solution: "FBecommerce / ERP" },
  { name: "Healthcare", desc: "Appointments, operational records and clinic billing.", solution: "Custom Software" },
  { name: "Education", desc: "Admissions, attendance, grading and parent portals.", solution: "SM-Annex / Portal" },
  { name: "Logistics", desc: "Shipment tracking, warehouse ops and fleet workflows.", solution: "Custom Software" },
  { name: "Real Estate", desc: "Property inventory, installment schedules and lead CRM.", solution: "Custom CRM" },
  { name: "Travel & Consultancy", desc: "Client pipelines, application tracking and documents.", solution: "Custom CRM" },
  { name: "Restaurants", desc: "Quick POS checkout, kitchen routing and live stock.", solution: "POS Suite" },
  { name: "Professional Services", desc: "Projects, milestones, invoicing and client workspaces.", solution: "Client Workspace" },
  { name: "Pet Care", desc: "Vet booking, medical profiles, dispensary and delivery.", solution: "PetMaya" },
];

const INSIGHTS = [
  {
    id: "automation",
    category: "Automation",
    title: "A practical roadmap to business automation",
    summary: "Start with repeatable, measurable workflows before adding AI.",
    body: "Map your current operational workflow first. Identify bottlenecks and manual handoffs, then pick a single process with clear inputs and measurable outputs. Pilot it with real operational data, verify accuracy and turnaround time, and expand with proper human approvals and monitoring.",
  },
  {
    id: "saas",
    category: "Engineering",
    title: "What makes a SaaS platform scalable?",
    summary: "A guide to modular architecture, tenant isolation and reliable releases.",
    body: "Begin with clean modular boundaries. Enforce strict tenant isolation and role-based permissions, automate end-to-end testing, monitor real system health, and maintain automated backups and recovery drills so you can scale the exact bottlenecks that need capacity.",
  },
  {
    id: "ai-ready",
    category: "AI",
    title: "Is your business ready for AI?",
    summary: "Data quality, human oversight and measurable goals matter most.",
    body: "Reliable AI starts with clean, structured information. Ground assistants strictly in approved knowledge sources, define clear action boundaries, evaluate outputs continuously, protect confidential records, and always provide a seamless human escalation path.",
  },
];

const fmt = (n) => Math.round(n).toLocaleString("en-US");

export default function IndustriesLabs() {
  const [tab, setTab] = useState("roi");
  const [activeInsight, setActiveInsight] = useState(null);

  // 1. ROI Calculator state
  const [roi, setRoi] = useState({
    employees: 10,
    salary: 20000,
    hours: 2,
    rate: 60,
    initial: 100000,
    fee: 3000,
  });

  // 2. Cost Estimator state
  const [cost, setCost] = useState({
    base: "E-commerce platform",
    complexity: "Standard",
    extras: ["Admin panel", "Payment integration"],
  });

  // 3. E-commerce Profit state
  const [profit, setProfit] = useState({
    price: 1500,
    cost: 700,
    delivery: 120,
    ads: 200,
    other: 50,
    orders: 100,
  });

  // 4. Requirement Builder state
  const [req, setReq] = useState({
    name: "",
    email: "",
    company: "",
    type: "Custom ERP",
    industry: "E-commerce & F-commerce",
    users: "11–50",
    budget: "100,000–300,000",
    timeline: "1–3 months",
    modules: ["Accounts", "Inventory", "Analytics"],
    desc: "",
  });
  const [briefText, setBriefText] = useState("");

  const roiStats = useMemo(() => {
    const hours = (roi.employees * roi.hours * 22 * roi.rate) / 100;
    const net = (hours * roi.salary) / 176 - roi.fee;
    const annual = net * 12 - roi.initial;
    const payback = net > 0 ? `${(roi.initial / net).toFixed(1)} mo` : "N/A";
    return { hours, net, annual, payback };
  }, [roi]);

  const costStats = useMemo(() => {
    const baseMap = {
      "Corporate website": 60000,
      "E-commerce platform": 120000,
      "ERP / HRM": 180000,
      "Mobile application": 150000,
      "AI automation": 90000,
    };
    const compMap = { Basic: 1, Standard: 1.5, Advanced: 2.4 };
    const est = (baseMap[cost.base] || 120000) * (compMap[cost.complexity] || 1.5) + cost.extras.length * 25000;
    return { low: est * 0.8, high: est * 1.2 };
  }, [cost]);

  const profitStats = useMemo(() => {
    const perOrder = profit.price - (profit.cost + profit.delivery + profit.ads + profit.other);
    const monthly = perOrder * profit.orders;
    const margin = profit.price > 0 ? ((perOrder / profit.price) * 100).toFixed(1) : "0.0";
    return { perOrder, monthly, margin };
  }, [profit]);

  const toggleExtra = (item) => {
    setCost((prev) => ({
      ...prev,
      extras: prev.extras.includes(item)
        ? prev.extras.filter((x) => x !== item)
        : [...prev.extras, item],
    }));
  };

  const toggleModule = (mod) => {
    setReq((prev) => ({
      ...prev,
      modules: prev.modules.includes(mod)
        ? prev.modules.filter((x) => x !== mod)
        : [...prev.modules, mod],
    }));
  };

  const generateBrief = (e) => {
    e.preventDefault();
    const today = new Date().toLocaleDateString("en-GB");
    const text = `VERTEXHAND / PROJECT REQUIREMENT BRIEF
Date: ${today}

Contact: ${req.name || "Not provided"} (${req.email || "Not provided"})
Company: ${req.company || "Not provided"}
Project Type: ${req.type}
Industry: ${req.industry}
Expected Users: ${req.users}
Indicative Budget (BDT): ${req.budget}
Target Timeline: ${req.timeline}

Required Modules:
${req.modules.length ? req.modules.join(", ") : "To be defined in discovery"}

Business Problem & Goals:
${req.desc || "To be discussed during discovery."}

Suggested Delivery Approach:
01. Discovery & scope validation
02. UX prototyping & system architecture
03. Iterative sprint engineering & QA
04. Deployment, integrations & ongoing evolution`;
    setBriefText(text);
  };

  const downloadBrief = () => {
    if (!briefText) return;
    const blob = new Blob([briefText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vertexhand-requirement-brief.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* ── Industries Matrix (Warm Alabaster) ── */}
      <section className="ind-light band-light" id="industries" data-nav-theme="light">
        <div className="container">
          <div className="sec-intro-split">
            <div>
              <div className="kicker">
                <span className="br">[</span> 4.5 <span className="br">]</span> INDUSTRIES
              </div>
              <SplitHeading lines={["Built around", "your industry."]} className="h2-editorial split" />
            </div>
            <p data-reveal="">
              Technology ecosystems tailored to how each sector operates — from high-volume
              F-commerce and RMG factories to clinics, schools and pet care.
            </p>
          </div>

          <div className="ind-matrix" role="list">
            {INDUSTRIES.map((ind, idx) => (
              <article className="ind-cell" role="listitem" data-reveal="" key={ind.name}>
                <div className="ind-cell-top">
                  <span className="ind-idx">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="ind-sol">{ind.solution}</span>
                </div>
                <h3>{ind.name}</h3>
                <p>{ind.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── VertexHand Labs: Interactive Calculators & Requirement Builder (Deep Obsidian) ── */}
      <section className="labs-dark band-dark" id="labs" data-nav-theme="dark">
        <div className="container">
          <div className="sec-intro-split">
            <div>
              <div className="kicker">
                <span className="br">[</span> 4.8 <span className="br">]</span> VERTEXHAND LABS
              </div>
              <SplitHeading lines={["Estimate value &", "scope your build."]} className="h2-editorial split" />
            </div>
            <p data-reveal="">
              Model automation ROI, estimate software investment, check e-commerce unit
              economics, or generate a structured project requirement brief instantly.
            </p>
          </div>

          <div className="labs-tabs" role="tablist" aria-label="Business planning tools">
            {[
              ["roi", "01 · Automation ROI"],
              ["cost", "02 · Investment Estimator"],
              ["profit", "03 · E-Commerce Profit"],
              ["brief", "04 · Requirement Builder"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={`labs-tab${tab === id ? " on" : ""}`}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="labs-panel">
            {tab === "roi" && (
              <div className="labs-grid">
                <div className="labs-form-grid">
                  {[
                    ["Employees", "employees", 1, 500],
                    ["Avg. Salary (BDT/mo)", "salary", 0, 1000000],
                    ["Manual Hours / Day", "hours", 0, 8],
                    ["Automation Rate (%)", "rate", 0, 100],
                    ["Initial Investment (BDT)", "initial", 0, 50000000],
                    ["Monthly Running Cost (BDT)", "fee", 0, 500000],
                  ].map(([lbl, key, min, max]) => (
                    <label className="labs-field" key={key}>
                      <span>{lbl}</span>
                      <input
                        type="number"
                        min={min}
                        max={max}
                        value={roi[key]}
                        onChange={(e) =>
                          setRoi((p) => ({ ...p, [key]: Math.max(min, Math.min(max, Number(e.target.value) || 0)) }))
                        }
                      />
                    </label>
                  ))}
                </div>
                <div className="labs-output">
                  <div className="labs-kpi-grid">
                    <div className="labs-kpi">
                      <span>HOURS SAVED / MONTH</span>
                      <strong>{fmt(roiStats.hours)} h</strong>
                    </div>
                    <div className="labs-kpi">
                      <span>NET CAPACITY VALUE / MO</span>
                      <strong>৳{fmt(roiStats.net)}</strong>
                    </div>
                    <div className="labs-kpi">
                      <span>YEAR-1 NET IMPACT</span>
                      <strong>৳{fmt(roiStats.annual)}</strong>
                    </div>
                    <div className="labs-kpi">
                      <span>INDICATIVE PAYBACK</span>
                      <strong className="accent-txt">{roiStats.payback}</strong>
                    </div>
                  </div>
                  <p className="labs-note">
                    Calculated on 22 working days/month (8 hrs/day). Indicative operational capacity value — schedule a discovery call for a verified workflow audit.
                  </p>
                  <a className="btn-sharp accent" href="#contact">
                    Discuss automation roadmap
                  </a>
                </div>
              </div>
            )}

            {tab === "cost" && (
              <div className="labs-grid">
                <div className="labs-stack">
                  <div className="labs-form-grid">
                    <label className="labs-field">
                      <span>Project Type</span>
                      <select
                        value={cost.base}
                        onChange={(e) => setCost((p) => ({ ...p, base: e.target.value }))}
                      >
                        {["Corporate website", "E-commerce platform", "ERP / HRM", "Mobile application", "AI automation"].map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </label>
                    <label className="labs-field">
                      <span>Complexity Tier</span>
                      <select
                        value={cost.complexity}
                        onChange={(e) => setCost((p) => ({ ...p, complexity: e.target.value }))}
                      >
                        {["Basic", "Standard", "Advanced"].map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="labs-field">
                    <span>Optional Capabilities</span>
                    <div className="labs-checks">
                      {["Admin panel", "Payment integration", "AI assistant", "Mobile app", "API integrations", "Multi-language"].map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`labs-check-btn${cost.extras.includes(item) ? " on" : ""}`}
                          onClick={() => toggleExtra(item)}
                        >
                          {cost.extras.includes(item) ? "■ " : "□ "}
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="labs-output">
                  <div className="labs-kpi">
                    <span>INDICATIVE INVESTMENT RANGE (BDT)</span>
                    <strong className="accent-txt">
                      ৳{fmt(costStats.low)} – ৳{fmt(costStats.high)}
                    </strong>
                  </div>
                  <p className="labs-note">
                    Illustrative planning range based on {cost.base} ({cost.complexity}) with {cost.extras.length} selected capability module(s). Final quotation follows discovery.
                  </p>
                  <button
                    type="button"
                    className="btn-sharp accent"
                    onClick={() => setTab("brief")}
                  >
                    Build formal requirement brief →
                  </button>
                </div>
              </div>
            )}

            {tab === "profit" && (
              <div className="labs-grid">
                <div className="labs-form-grid">
                  {[
                    ["Selling Price (BDT)", "price"],
                    ["Product Cost (BDT)", "cost"],
                    ["Courier & Packaging", "delivery"],
                    ["Ad Cost / Order", "ads"],
                    ["Other Cost / Order", "other"],
                    ["Monthly Orders", "orders"],
                  ].map(([lbl, key]) => (
                    <label className="labs-field" key={key}>
                      <span>{lbl}</span>
                      <input
                        type="number"
                        min={0}
                        value={profit[key]}
                        onChange={(e) =>
                          setProfit((p) => ({ ...p, [key]: Math.max(0, Number(e.target.value) || 0) }))
                        }
                      />
                    </label>
                  ))}
                </div>
                <div className="labs-output">
                  <div className="labs-kpi-grid">
                    <div className="labs-kpi">
                      <span>PROFIT / ORDER</span>
                      <strong>৳{fmt(profitStats.perOrder)}</strong>
                    </div>
                    <div className="labs-kpi">
                      <span>CONTRIBUTION MARGIN</span>
                      <strong className="accent-txt">{profitStats.margin}%</strong>
                    </div>
                    <div className="labs-kpi" style={{ gridColumn: "1 / -1" }}>
                      <span>MONTHLY CONTRIBUTION</span>
                      <strong>৳{fmt(profitStats.monthly)}</strong>
                    </div>
                  </div>
                  <p className="labs-note">
                    Before fixed overhead, tax and return rates. Track real per-order profit and courier COD automatically with FBecommerce.
                  </p>
                  <a className="btn-sharp accent" href="#projects">
                    Explore FBecommerce
                  </a>
                </div>
              </div>
            )}

            {tab === "brief" && (
              <form className="labs-grid" onSubmit={generateBrief}>
                <div className="labs-stack">
                  <div className="labs-form-grid">
                    <label className="labs-field">
                      <span>Your Name</span>
                      <input
                        required
                        placeholder="Full name"
                        value={req.name}
                        onChange={(e) => setReq((p) => ({ ...p, name: e.target.value }))}
                      />
                    </label>
                    <label className="labs-field">
                      <span>Email</span>
                      <input
                        required
                        type="email"
                        placeholder="you@company.com"
                        value={req.email}
                        onChange={(e) => setReq((p) => ({ ...p, email: e.target.value }))}
                      />
                    </label>
                    <label className="labs-field">
                      <span>Company</span>
                      <input
                        placeholder="Company name"
                        value={req.company}
                        onChange={(e) => setReq((p) => ({ ...p, company: e.target.value }))}
                      />
                    </label>
                    <label className="labs-field">
                      <span>Project Type</span>
                      <select
                        value={req.type}
                        onChange={(e) => setReq((p) => ({ ...p, type: e.target.value }))}
                      >
                        {["Custom ERP", "E-commerce platform", "HRM software", "Mobile application", "AI automation", "Corporate website"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="labs-field">
                      <span>Budget (BDT)</span>
                      <select
                        value={req.budget}
                        onChange={(e) => setReq((p) => ({ ...p, budget: e.target.value }))}
                      >
                        {["To be discussed", "50,000–100,000", "100,000–300,000", "300,000–1,000,000", "1,000,000+"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="labs-field">
                      <span>Target Timeline</span>
                      <select
                        value={req.timeline}
                        onChange={(e) => setReq((p) => ({ ...p, timeline: e.target.value }))}
                      >
                        {["Flexible", "Within 1 month", "1–3 months", "3–6 months"].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="labs-field">
                    <span>Core Modules</span>
                    <div className="labs-checks">
                      {["Accounts", "Inventory", "CRM", "HRM", "Sales", "AI automation", "Analytics", "Mobile app", "API integration"].map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`labs-check-btn${req.modules.includes(m) ? " on" : ""}`}
                          onClick={() => toggleModule(m)}
                        >
                          {req.modules.includes(m) ? "■ " : "□ "}
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="labs-field">
                    <span>Business Problem &amp; Goals</span>
                    <textarea
                      required
                      rows={3}
                      placeholder="Describe the workflow or product you want to build..."
                      value={req.desc}
                      onChange={(e) => setReq((p) => ({ ...p, desc: e.target.value }))}
                    />
                  </label>

                  <button type="submit" className="btn-sharp accent">
                    Generate requirement brief ✦
                  </button>
                </div>

                <div className="labs-output">
                  <div className="kicker" style={{ marginBottom: 10 }}>
                    <span className="br">[</span> BRIEF PREVIEW <span className="br">]</span>
                  </div>
                  <pre className="labs-brief-code">
                    {briefText || "Complete the fields on the left and click Generate requirement brief to preview your structured project roadmap."}
                  </pre>
                  {briefText && (
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
                      <button type="button" className="btn-sharp outline-dark" onClick={downloadBrief}>
                        Download .txt
                      </button>
                      <a
                        className="btn-sharp accent"
                        href={`mailto:hello@vertexhand.com?subject=${encodeURIComponent(`Project Brief: ${req.type}`)}&body=${encodeURIComponent(briefText)}`}
                      >
                        Email brief to VertexHand ↗
                      </a>
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Insights Strip */}
          <div className="insights-block">
            <div className="kicker" style={{ marginBottom: 20 }}>
              <span className="br">[</span> INSIGHTS <span className="br">]</span> ENGINEERING PERSPECTIVES
            </div>
            <div className="insights-grid">
              {INSIGHTS.map((art, i) => (
                <article
                  key={art.id}
                  className={`insight-card${activeInsight === art.id ? " open" : ""}`}
                  onClick={() => setActiveInsight(activeInsight === art.id ? null : art.id)}
                >
                  <div className="insight-meta">
                    <span>0{i + 1} · {art.category}</span>
                    <span>{activeInsight === art.id ? "CLOSE −" : "READ +"}</span>
                  </div>
                  <h3>{art.title}</h3>
                  <p>{activeInsight === art.id ? art.body : art.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
