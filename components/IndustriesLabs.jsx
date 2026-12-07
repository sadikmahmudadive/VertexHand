"use client";

import { useMemo, useState } from "react";

/* Industries Matrix (#FFFFFF) + VertexHand Labs Interactive Tools & Insights (#F5F7FA)
   Clean, high-contrast Zoho-inspired enterprise styling. */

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

  const [roi, setRoi] = useState({
    employees: 10,
    salary: 20000,
    hours: 2,
    rate: 60,
    initial: 100000,
    fee: 3000,
  });

  const [cost, setCost] = useState({
    base: "E-commerce platform",
    complexity: "Standard",
    extras: ["Admin panel", "Payment integration"],
  });

  const [profit, setProfit] = useState({
    price: 1500,
    cost: 700,
    delivery: 120,
    ads: 200,
    other: 50,
    orders: 100,
  });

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
    const est =
      (baseMap[cost.base] || 120000) * (compMap[cost.complexity] || 1.5) +
      cost.extras.length * 25000;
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
      {/* ── Industries Matrix (#FFFFFF) ── */}
      <section className="z-ind-band" id="industries" aria-labelledby="industries-heading">
        <div className="container">
          <div className="z-sec-head" data-sr="up">
            <div>
              <div className="z-eyebrow">Industries We Serve</div>
              <h2 className="z-h2" id="industries-heading">
                Built around your industry.
              </h2>
              <p className="z-sub">
                Technology ecosystems tailored to how each sector operates — from
                high-volume F-commerce and RMG factories to clinics, schools, and pet care.
              </p>
            </div>
            <a className="z-link" href="#labs">
              Scope your solution <span aria-hidden="true">›</span>
            </a>
          </div>

          <div className="z-ind-grid" role="list">
            {INDUSTRIES.map((ind, idx) => (
              <article className="z-ind-cell" role="listitem" data-sr="up" key={ind.name}>
                <div className="z-ind-top">
                  <span className="z-ind-num">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="z-ind-tag">{ind.solution}</span>
                </div>
                <h3>{ind.name}</h3>
                <p>{ind.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── VertexHand Labs: Interactive Calculators & Insights (#F5F7FA) ── */}
      <section className="z-labs-band" id="labs" aria-labelledby="labs-heading">
        <div className="container">
          <div className="z-sec-head" data-sr="up">
            <div>
              <div className="z-eyebrow">VertexHand Labs</div>
              <h2 className="z-h2" id="labs-heading">
                Estimate value &amp; scope your build.
              </h2>
              <p className="z-sub">
                Model automation ROI, estimate software investment, check e-commerce unit
                economics, or generate a structured project requirement brief instantly.
              </p>
            </div>
          </div>

          <div className="z-labs-tabs" role="tablist" aria-label="Business planning tools">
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
                className={`z-labs-tab${tab === id ? " on" : ""}`}
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="z-labs-panel" data-sr="scale">
            {tab === "roi" && (
              <div className="z-labs-grid">
                <div className="z-labs-form">
                  {[
                    ["Employees", "employees", 1, 500],
                    ["Avg. Salary (BDT/mo)", "salary", 0, 1000000],
                    ["Manual Hours / Day", "hours", 0, 8],
                    ["Automation Rate (%)", "rate", 0, 100],
                    ["Initial Investment (BDT)", "initial", 0, 50000000],
                    ["Monthly Running Cost (BDT)", "fee", 0, 500000],
                  ].map(([lbl, key, min, max]) => (
                    <label className="z-labs-field" key={key}>
                      <span>{lbl}</span>
                      <input
                        type="number"
                        min={min}
                        max={max}
                        value={roi[key]}
                        onChange={(e) =>
                          setRoi((p) => ({
                            ...p,
                            [key]: Math.max(min, Math.min(max, Number(e.target.value) || 0)),
                          }))
                        }
                      />
                    </label>
                  ))}
                </div>
                <div className="z-labs-output">
                  <div className="z-kpi-grid">
                    <div className="z-kpi">
                      <span>Hours saved / month</span>
                      <strong>{fmt(roiStats.hours)} h</strong>
                    </div>
                    <div className="z-kpi">
                      <span>Net capacity value / mo</span>
                      <strong>৳{fmt(roiStats.net)}</strong>
                    </div>
                    <div className="z-kpi">
                      <span>Year-1 net impact</span>
                      <strong>৳{fmt(roiStats.annual)}</strong>
                    </div>
                    <div className="z-kpi">
                      <span>Indicative payback</span>
                      <strong className="red-txt">{roiStats.payback}</strong>
                    </div>
                  </div>
                  <p className="z-labs-note">
                    Calculated on 22 working days/month (8 hrs/day). Indicative operational
                    capacity value — schedule a discovery call for a verified workflow audit.
                  </p>
                  <div>
                    <a className="z-btn red" href="#contact">
                      Discuss automation roadmap <span aria-hidden="true">›</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {tab === "cost" && (
              <div className="z-labs-grid">
                <div className="z-labs-stack">
                  <div className="z-labs-form">
                    <label className="z-labs-field">
                      <span>Project Type</span>
                      <select
                        value={cost.base}
                        onChange={(e) => setCost((p) => ({ ...p, base: e.target.value }))}
                      >
                        {[
                          "Corporate website",
                          "E-commerce platform",
                          "ERP / HRM",
                          "Mobile application",
                          "AI automation",
                        ].map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </label>
                    <label className="z-labs-field">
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
                  <div className="z-labs-field">
                    <span>Optional Capabilities</span>
                    <div className="z-labs-checks">
                      {[
                        "Admin panel",
                        "Payment integration",
                        "AI assistant",
                        "Mobile app",
                        "API integrations",
                        "Multi-language",
                      ].map((item) => (
                        <button
                          key={item}
                          type="button"
                          className={`z-check-chip${cost.extras.includes(item) ? " on" : ""}`}
                          onClick={() => toggleExtra(item)}
                        >
                          {cost.extras.includes(item) ? "✓ " : "+ "}
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="z-labs-output">
                  <div className="z-kpi">
                    <span>Indicative investment range (BDT)</span>
                    <strong className="red-txt">
                      ৳{fmt(costStats.low)} – ৳{fmt(costStats.high)}
                    </strong>
                  </div>
                  <p className="z-labs-note">
                    Illustrative planning range based on {cost.base} ({cost.complexity}) with{" "}
                    {cost.extras.length} selected capability module(s). Final quotation follows
                    discovery.
                  </p>
                  <div>
                    <button
                      type="button"
                      className="z-btn red"
                      onClick={() => setTab("brief")}
                    >
                      Build formal requirement brief <span aria-hidden="true">›</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {tab === "profit" && (
              <div className="z-labs-grid">
                <div className="z-labs-form">
                  {[
                    ["Selling Price (BDT)", "price"],
                    ["Product Cost (BDT)", "cost"],
                    ["Courier & Packaging", "delivery"],
                    ["Ad Cost / Order", "ads"],
                    ["Other Cost / Order", "other"],
                    ["Monthly Orders", "orders"],
                  ].map(([lbl, key]) => (
                    <label className="z-labs-field" key={key}>
                      <span>{lbl}</span>
                      <input
                        type="number"
                        min={0}
                        value={profit[key]}
                        onChange={(e) =>
                          setProfit((p) => ({
                            ...p,
                            [key]: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                      />
                    </label>
                  ))}
                </div>
                <div className="z-labs-output">
                  <div className="z-kpi-grid">
                    <div className="z-kpi">
                      <span>Profit / Order</span>
                      <strong>৳{fmt(profitStats.perOrder)}</strong>
                    </div>
                    <div className="z-kpi">
                      <span>Contribution Margin</span>
                      <strong className="red-txt">{profitStats.margin}%</strong>
                    </div>
                    <div className="z-kpi" style={{ gridColumn: "1 / -1" }}>
                      <span>Monthly Contribution</span>
                      <strong>৳{fmt(profitStats.monthly)}</strong>
                    </div>
                  </div>
                  <p className="z-labs-note">
                    Before fixed overhead, tax, and return rates. Track real per-order profit
                    and courier COD automatically with FBecommerce.
                  </p>
                  <div>
                    <a className="z-btn red" href="#projects">
                      Explore FBecommerce <span aria-hidden="true">›</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {tab === "brief" && (
              <form className="z-labs-grid" onSubmit={generateBrief}>
                <div className="z-labs-stack">
                  <div className="z-labs-form">
                    <label className="z-labs-field">
                      <span>Your Name</span>
                      <input
                        required
                        placeholder="Full name"
                        value={req.name}
                        onChange={(e) => setReq((p) => ({ ...p, name: e.target.value }))}
                      />
                    </label>
                    <label className="z-labs-field">
                      <span>Email</span>
                      <input
                        required
                        type="email"
                        placeholder="you@company.com"
                        value={req.email}
                        onChange={(e) => setReq((p) => ({ ...p, email: e.target.value }))}
                      />
                    </label>
                    <label className="z-labs-field">
                      <span>Company</span>
                      <input
                        placeholder="Company name"
                        value={req.company}
                        onChange={(e) => setReq((p) => ({ ...p, company: e.target.value }))}
                      />
                    </label>
                    <label className="z-labs-field">
                      <span>Project Type</span>
                      <select
                        value={req.type}
                        onChange={(e) => setReq((p) => ({ ...p, type: e.target.value }))}
                      >
                        {[
                          "Custom ERP",
                          "E-commerce platform",
                          "HRM software",
                          "Mobile application",
                          "AI automation",
                          "Corporate website",
                        ].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="z-labs-field">
                      <span>Budget (BDT)</span>
                      <select
                        value={req.budget}
                        onChange={(e) => setReq((p) => ({ ...p, budget: e.target.value }))}
                      >
                        {[
                          "To be discussed",
                          "50,000–100,000",
                          "100,000–300,000",
                          "300,000–1,000,000",
                          "1,000,000+",
                        ].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                    <label className="z-labs-field">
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

                  <div className="z-labs-field">
                    <span>Core Modules</span>
                    <div className="z-labs-checks">
                      {[
                        "Accounts",
                        "Inventory",
                        "CRM",
                        "HRM",
                        "Sales",
                        "AI automation",
                        "Analytics",
                        "Mobile app",
                        "API integration",
                      ].map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`z-check-chip${req.modules.includes(m) ? " on" : ""}`}
                          onClick={() => toggleModule(m)}
                        >
                          {req.modules.includes(m) ? "✓ " : "+ "}
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="z-labs-field">
                    <span>Business Problem &amp; Goals</span>
                    <textarea
                      required
                      rows={3}
                      placeholder="Describe the workflow or product you want to build..."
                      value={req.desc}
                      onChange={(e) => setReq((p) => ({ ...p, desc: e.target.value }))}
                    />
                  </label>

                  <div>
                    <button type="submit" className="z-btn red">
                      Generate requirement brief <span aria-hidden="true">›</span>
                    </button>
                  </div>
                </div>

                <div className="z-labs-output">
                  <div className="z-eyebrow" style={{ marginBottom: 0 }}>
                    Brief Preview
                  </div>
                  <pre className="z-brief-pre">
                    {briefText ||
                      "Complete the fields on the left and click Generate requirement brief to preview your structured project roadmap."}
                  </pre>
                  {briefText && (
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="z-btn blue-outline sm"
                        onClick={downloadBrief}
                      >
                        Download .txt
                      </button>
                      <a
                        className="z-btn red sm"
                        href={`mailto:hello@vertexhand.com?subject=${encodeURIComponent(
                          `Project Brief: ${req.type}`,
                        )}&body=${encodeURIComponent(briefText)}`}
                      >
                        Email brief to VertexHand ↗
                      </a>
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>

          <div style={{ marginTop: 48 }}>
            <div className="z-eyebrow">Engineering Perspectives &amp; Insights</div>
            <div className="z-insights-grid">
              {INSIGHTS.map((art, i) => (
                <article
                  key={art.id}
                  className="z-insight-card"
                  data-sr="up"
                  onClick={() => setActiveInsight(activeInsight === art.id ? null : art.id)}
                >
                  <div className="z-insight-top">
                    <span>
                      0{i + 1} · {art.category}
                    </span>
                    <span>{activeInsight === art.id ? "Close −" : "Read +"}</span>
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
