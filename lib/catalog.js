/* Unified catalog resolver & rich detail page builder for VertexHand.
   Merges live CMS content (Firestore / DEFAULT_CONTENT) with deep structured
   specifications so every Mega-Menu option opens its own SEO-friendly detail page. */

export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const LABS_TOOLS_CATALOG = [
  {
    slug: "automation-roi-calculator",
    tabId: "roi",
    overline: "VertexHand Labs · Interactive Tool",
    badge: "TOOL",
    title: "Automation ROI Calculator",
    summary:
      "Model monthly hours saved, operational capacity value, Year-1 net impact, and payback period before investing in workflow automation.",
    description:
      "Built for founders, COOs, and operations leads evaluating software or AI automation. Adjust team headcount, daily manual task hours, expected automation coverage, and budget to see realistic operational payback based on a 22-working-day month.",
    highlights: [
      "Calculates reclaimed monthly team hours across departments",
      "Estimates net monthly capacity value after running software fees",
      "Projects Year-1 net financial impact and indicative payback window",
      "Ideal baseline for prioritizing ERP, CRM, or AI agent workflows",
    ],
    outcomes: [
      { metric: "22 days/mo", label: "Standardized operational baseline" },
      { metric: "Instant", label: "Real-time sensitivity modeling" },
      { metric: "Zero lock-in", label: "Use numbers directly in your scope brief" },
    ],
    rollout: [
      { title: "Benchmark manual effort", text: "Measure daily repetitive tasks across order entry, reconciliation, reporting, or HR approvals." },
      { title: "Target high-ROI bottlenecks", text: "Focus first on repeatable workflows with clear inputs and measurable turnaround times." },
      { title: "Pilot & validate savings", text: "Deploy a scoped milestone in 2–4 weeks and compare real hours saved against your forecast." },
    ],
    stack: ["Workflow Automation", "REST APIs", "Webhooks", "AI Agents", "Analytics"],
    color: "#f0483e",
    svg: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  },
  {
    slug: "investment-estimator",
    tabId: "cost",
    overline: "VertexHand Labs · Planning Tool",
    badge: "TOOL",
    title: "Investment Estimator",
    summary:
      "Get a transparent indicative BDT budget range tailored to your software category, complexity tier, and required integration modules.",
    description:
      "Planning custom software shouldn't feel opaque. Select your platform type (Corporate Website, E-Commerce, ERP/HRM, Mobile App, or AI Automation), pick a complexity tier, and toggle optional modules like admin panels, payment gateways, or AI assistants.",
    highlights: [
      "Transparent low-to-high BDT indicative investment bands",
      "Covers web platforms, e-commerce, ERP/HRM, Flutter mobile, and AI",
      "Accounts for integrations, multi-language, and custom admin panels",
      "Transitions seamlessly into our formal Project Requirement Brief Builder",
    ],
    outcomes: [
      { metric: "5 tracks", label: "Core software delivery categories" },
      { metric: "3 tiers", label: "Basic, Standard & Advanced scope" },
      { metric: "Fixed milestones", label: "Followed by written discovery quote" },
    ],
    rollout: [
      { title: "Select core platform", text: "Choose the primary system architecture closest to your business goal." },
      { title: "Toggle capability modules", text: "Add admin portals, payment gateways, courier APIs, mobile apps, or AI assistants." },
      { title: "Convert to formal brief", text: "Send your structured estimate directly to VertexHand for a fixed-scope roadmap." },
    ],
    stack: ["Next.js", "Flutter", "PostgreSQL", "Cloudflare", "Firebase"],
    color: "#1b235e",
    svg: '<rect x="2" y="4" width="20" height="16" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
  },
  {
    slug: "ecommerce-profit-model",
    tabId: "profit",
    overline: "VertexHand Labs · Commerce Tool",
    badge: "TOOL",
    title: "E-Commerce Profit Model",
    summary:
      "Calculate real per-order profit, contribution margin percentage, and monthly net contribution after COGS, courier fees, and ad spend.",
    description:
      "High-volume F-commerce and online retail brands often scale revenue while losing margin to ad costs, COD fees, and packaging. Model your true unit economics per order before scaling ad budgets — and see how FBecommerce automates live margin tracking.",
    highlights: [
      "Breaks down selling price against COGS, courier, packaging, and ads",
      "Instant per-order profit and contribution margin percentage",
      "Projects monthly contribution across order volumes",
      "Connects directly with FBecommerce COD & courier reconciliation",
    ],
    outcomes: [
      { metric: "Per-order", label: "True unit-economics visibility" },
      { metric: "COD ready", label: "Built for Bangladesh courier & ad costs" },
      { metric: "Actionable", label: "Spot margin leaks before scaling ads" },
    ],
    rollout: [
      { title: "Enter real unit costs", text: "Include product cost, packaging, inside/outside Dhaka courier fees, and ad CPA." },
      { title: "Stress-test volume & ads", text: "Adjust monthly order volume and ad cost to verify safe scaling thresholds." },
      { title: "Automate live tracking", text: "Deploy FBecommerce to reconcile Steadfast/Pathao COD and real profit automatically." },
    ],
    stack: ["FBecommerce", "Courier APIs", "COD Ledger", "Sales Analytics"],
    color: "#0d9488",
    svg: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  },
  {
    slug: "requirement-brief-builder",
    tabId: "brief",
    overline: "VertexHand Labs · Scoping Tool",
    badge: "TOOL",
    title: "Requirement Brief Builder",
    summary:
      "Generate a clean, structured project requirement document with your industry, target timeline, modules, and goals — downloadable as .txt or ready to email.",
    description:
      "Skip back-and-forth emails and start discovery with clarity. Fill in your project type, expected user count, target modules (Accounts, Inventory, CRM, HRM, AI, Mobile, APIs), and business problem to generate a structured engineering brief in seconds.",
    highlights: [
      "Produces a formatted VertexHand engineering requirement document",
      "Captures industry, team scale, indicative budget, and core modules",
      "One-click .txt export or pre-filled email directly to our team",
      "Includes recommended 4-phase delivery roadmap",
    ],
    outcomes: [
      { metric: "2 minutes", label: "To produce a complete scoping brief" },
      { metric: ".TXT export", label: "Share internally with stakeholders" },
      { metric: "Direct handoff", label: "Accelerates discovery & quotation" },
    ],
    rollout: [
      { title: "Define goals & modules", text: "Select your project category, budget range, timeline, and required operational modules." },
      { title: "Generate & review brief", text: "Preview your formatted engineering brief instantly and download a local copy." },
      { title: "Book discovery walkthrough", text: "Email the brief to VertexHand to receive milestones, architecture, and fixed pricing." },
    ],
    stack: ["Discovery", "Architecture", "UI/UX Prototyping", "Sprint Delivery"],
    color: "#7c3aed",
    svg: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  },
  {
    slug: "rag-workflow-agents",
    tabId: "roi",
    overline: "Vertex AI · Applied Intelligence",
    badge: "AI",
    title: "RAG & Workflow Agents",
    summary:
      "Grounded enterprise knowledge assistants, document intelligence, and human-in-the-loop AI workflow agents integrated directly into your business data.",
    description:
      "We engineer practical AI systems that solve real operational bottlenecks rather than novelty demos. Our RAG assistants answer strictly from your approved SOPs, catalogs, and ledgers — with permission scoping, audit logs, and seamless human escalation.",
    highlights: [
      "Retrieval-Augmented Generation (RAG) grounded in your approved documents",
      "Order triage, invoice extraction, and support routing agents",
      "Strict role-based access control, PII redaction, and approval guardrails",
      "Continuous evaluation metrics and instant human-in-the-loop escalation",
    ],
    outcomes: [
      { metric: "Grounded", label: "Zero hallucination outside approved sources" },
      { metric: "Auditable", label: "Full action logs and human approvals" },
      { metric: "API-native", label: "Connects to ERP, CRM, WhatsApp & web" },
    ],
    rollout: [
      { title: "Data readiness & knowledge audit", text: "Clean, structure, and permission-tag the exact sources your assistant should read." },
      { title: "Guardrailed prototype", text: "Build a grounded RAG or workflow agent with deterministic tool boundaries." },
      { title: "Evaluate, deploy & monitor", text: "Measure accuracy on real operational queries and monitor latency and cost continuously." },
    ],
    stack: ["Python", "AI / RAG", "PostgreSQL pgvector", "Next.js", "REST APIs"],
    color: "#9333ea",
    svg: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  },
];

export function getProductDetail(content, slug) {
  const items = content?.projects?.items || [];
  const p = items.find((item) => item.id === slug || slugify(item.title) === slug);
  if (!p) return null;

  const related = items
    .filter((item) => item.id !== p.id)
    .slice(0, 3)
    .map((item) => ({
      title: item.title,
      subtitle: item.catLabel,
      desc: item.tagline,
      href: `/products/${item.id}`,
      badge: item.cat === "products" ? "SAAS" : item.sample ? "SUITE" : "LIVE",
    }));

  return {
    section: "products",
    sectionLabel: "Products & Work",
    sectionHref: "/#projects",
    badge: p.catLabel || (p.cat === "products" ? "SaaS Product" : "Client System"),
    title: p.title,
    tagline: p.tagline,
    description: p.desc || p.tagline,
    image: p.image || "",
    kind: p.kind || "web",
    hue: p.hue ?? 220,
    liveUrl: p.url || "",
    highlights: Array.isArray(p.highlights) && p.highlights.length
      ? p.highlights
      : [
          "Modular, scalable production architecture",
          "Role-based access controls and audit trails",
          "Fast, responsive web & mobile-ready interface",
          "Managed cloud deployment and long-term support",
        ],
    outcomes: [
      { metric: p.sample ? "Ready to deploy" : "Live in production", label: "Deployment status" },
      { metric: `${(p.stack || []).length || 4}+ core`, label: "Modern production technologies" },
      { metric: "100% owned", label: "Full data & codebase control" },
    ],
    rollout: [
      {
        title: "Workflow alignment & configuration",
        text: `Map your existing operations, roles, and reporting needs directly onto ${p.title}'s modular architecture.`,
      },
      {
        title: "Customization & API integrations",
        text: "Connect payment gateways, courier APIs, accounting ledgers, SMS/WhatsApp alerts, or existing databases.",
      },
      {
        title: "Migration, training & live launch",
        text: "Zero-drama cloud deployment with SSL, automated backups, team onboarding, and ongoing engineering evolution.",
      },
    ],
    stack: Array.isArray(p.stack) && p.stack.length ? p.stack : ["Next.js", "PostgreSQL", "Cloud"],
    related,
  };
}

export function getCapabilityDetail(content, slug) {
  const items = content?.services?.items || [];
  const s = items.find((item) => slugify(item.title) === slug);
  if (!s) return null;

  const related = items
    .filter((item) => slugify(item.title) !== slug)
    .slice(0, 3)
    .map((item) => ({
      title: item.title,
      subtitle: "Engineering Capability",
      desc: item.text,
      href: `/capabilities/${slugify(item.title)}`,
      badge: "CAPABILITY",
    }));

  const titleLower = s.title.toLowerCase();
  let deliverables = [
    "Technical architecture blueprint & milestone roadmap",
    "Interactive UI/UX prototypes approved before engineering",
    "Clean, tested production codebase with CI/CD pipelines",
    "Post-launch monitoring, security updates & long-term support",
  ];
  let stack = ["Next.js", "React", "TypeScript", "PostgreSQL", "Node.js", "Docker"];

  if (/ai|automation|intelligence/.test(titleLower)) {
    deliverables = [
      "Workflow bottleneck audit & automation ROI modeling",
      "Grounded RAG knowledge assistants over approved business data",
      "Human-in-the-loop approval agents & API orchestration",
      "Accuracy evaluation dashboards, guardrails & ongoing tuning",
    ];
    stack = ["Python", "AI / RAG", "Node.js", "PostgreSQL", "REST APIs", "Webhooks"];
  } else if (/mobile/.test(titleLower)) {
    deliverables = [
      "Single-codebase Android & iOS apps built in Flutter",
      "Offline-first sync, push notifications & biometric auth",
      "Real-time backend APIs, payment gateways & analytics",
      "Play Store & App Store submission, signing & release ops",
    ];
    stack = ["Flutter", "Dart", "Firebase", "REST APIs", "PostgreSQL"];
  } else if (/saas/.test(titleLower)) {
    deliverables = [
      "Multi-tenant isolation, RBAC & workspace permissions",
      "Subscription billing, usage metering & onboarding flows",
      "High-speed dashboards, audit logs & automated backups",
      "Horizontal cloud scaling & zero-downtime release pipelines",
    ];
    stack = ["Next.js", "TypeScript", "PostgreSQL", "Docker", "Cloudflare"];
  } else if (/cloud|security|maintenance/.test(titleLower)) {
    deliverables = [
      "Automated CI/CD, staging environments & rollback safety",
      "Role-based access controls, encryption & security audits",
      "SSL, custom domains, Cloudflare edge caching & uptime alerts",
      "Scheduled backups, dependency upgrades & SLA support",
    ];
    stack = ["Docker", "Cloudflare", "Firebase", "PostgreSQL", "CI/CD"];
  }

  return {
    section: "capabilities",
    sectionLabel: "Capabilities",
    sectionHref: "/#services",
    badge: "Engineering Capability",
    title: s.title,
    tagline: s.text,
    description: `${s.text} Our dedicated engineering team handles discovery, UI/UX architecture, iterative sprint builds, QA, cloud deployment, and post-launch evolution under one roof.`,
    iconKey: s.icon,
    highlights: deliverables,
    outcomes: [
      { metric: "Weekly demos", label: "Transparent sprint delivery" },
      { metric: "1 team", label: "Design, code, cloud & support" },
      { metric: "Built to last", label: "Clean, documented architecture" },
    ],
    rollout: [
      { title: "Discovery & technical scope", text: "Align on operational goals, users, integrations, timeline, and a transparent fixed-milestone estimate." },
      { title: "Interactive prototype & architecture", text: "Validate every user flow, data model, and API contract before full sprint engineering begins." },
      { title: "Iterative build, QA & live launch", text: "Ship working builds weekly with automated testing, security hardening, and managed cloud operations." },
    ],
    stack,
    related,
  };
}

export function getIndustryDetail(content, slug) {
  const items = content?.industries?.items || [];
  const ind = items.find((item) => slugify(item.name) === slug);
  if (!ind) return null;

  const related = items
    .filter((item) => slugify(item.name) !== slug)
    .slice(0, 3)
    .map((item) => ({
      title: item.name,
      subtitle: item.solution,
      desc: item.desc,
      href: `/industries/${slugify(item.name)}`,
      badge: item.solution,
    }));

  const matchingProject = (content?.projects?.items || []).find((p) => {
    const sol = (ind.solution || "").toLowerCase();
    return p.title.toLowerCase().includes(sol) || sol.includes(p.title.toLowerCase().split(" ")[0]);
  });

  return {
    section: "industries",
    sectionLabel: "Industries",
    sectionHref: "/#industries",
    badge: `Recommended: ${ind.solution}`,
    title: ind.name,
    tagline: ind.desc,
    description: `VertexHand engineers domain-specific software ecosystems for ${ind.name} teams — replacing fragmented spreadsheets and manual bottlenecks with unified operations, real-time visibility, and dependable automation powered by ${ind.solution}.`,
    recommendedProject: matchingProject
      ? { title: matchingProject.title, href: `/products/${matchingProject.id}`, tagline: matchingProject.tagline }
      : null,
    highlights: [
      `Tailored operational workflows built specifically for ${ind.name}`,
      `Unified platform powered by ${ind.solution} architecture`,
      "Real-time executive KPIs, audit logs & role-based staff permissions",
      "Seamless payment, courier, SMS/WhatsApp & accounting integrations",
    ],
    outcomes: [
      { metric: ind.solution, label: "Recommended platform track" },
      { metric: "Real-time", label: "Live operational visibility" },
      { metric: "Scalable", label: "Grows from single branch to enterprise" },
    ],
    rollout: [
      { title: "Sector workflow mapping", text: `Audit your day-to-day ${ind.name} processes, bottlenecks, and approval handoffs.` },
      { title: "Modular system configuration", text: `Configure or custom-engineer ${ind.solution} modules around your exact data and reporting needs.` },
      { title: "Team onboarding & live operations", text: "Migrate historical records cleanly, train staff, and support continuous feature growth." },
    ],
    stack: ["Next.js", "PostgreSQL", "Flutter", "REST APIs", "AI Automation"],
    related,
  };
}

export function getLabsDetail(content, slug) {
  // 1. Check interactive tools catalog
  const tool = LABS_TOOLS_CATALOG.find((t) => t.slug === slug);
  if (tool) {
    const related = LABS_TOOLS_CATALOG.filter((t) => t.slug !== slug)
      .slice(0, 3)
      .map((t) => ({
        title: t.title,
        subtitle: t.overline,
        desc: t.summary,
        href: `/labs/${t.slug}`,
        badge: t.badge,
      }));

    return {
      section: "labs",
      sectionLabel: "AI & Labs",
      sectionHref: "/#labs",
      badge: tool.overline,
      title: tool.title,
      tagline: tool.summary,
      description: tool.description,
      interactiveTabId: tool.tabId,
      highlights: tool.highlights,
      outcomes: tool.outcomes,
      rollout: tool.rollout,
      stack: tool.stack,
      related,
    };
  }

  // 2. Check CMS insights articles
  const insights = content?.labs?.insights || [];
  const art = insights.find((a) => a.id === slug || slugify(a.title) === slug);
  if (art) {
    const related = insights
      .filter((a) => a !== art)
      .map((a) => ({
        title: a.title,
        subtitle: a.category,
        desc: a.summary,
        href: `/labs/${a.id || slugify(a.title)}`,
        badge: "GUIDE",
      }));

    return {
      section: "labs",
      sectionLabel: "Engineering Insights",
      sectionHref: "/#labs",
      badge: `${art.category} Guide`,
      title: art.title,
      tagline: art.summary,
      description: art.body,
      isArticle: true,
      highlights: [
        "Start with repeatable, measurable operational workflows",
        "Design clean modular boundaries and role-based permissions from day one",
        "Keep human oversight, evaluation, and clear audit trails in the loop",
        "Iterate in short sprints grounded in real production data",
      ],
      outcomes: [
        { metric: art.category, label: "Focus area" },
        { metric: "Practical", label: "Field-tested engineering guide" },
        { metric: "VertexHand", label: "Studio playbook" },
      ],
      rollout: [
        { title: "Assess current readiness", text: "Benchmark data quality, workflow handoffs, and team goals before writing code." },
        { title: "Pilot with measurable KPIs", text: "Deploy a focused first milestone on real data and validate turnaround time and accuracy." },
        { title: "Scale with governance", text: "Expand across teams with automated monitoring, permissions, and reliable backups." },
      ],
      stack: ["Architecture", "Automation", "Security", "AI / RAG"],
      related,
    };
  }

  return null;
}

export function getSuiteDetail(content) {
  const suite = content?.suite || {};
  const projects = content?.projects?.items || [];

  return {
    section: "suite",
    sectionLabel: "VertexHand Suite",
    sectionHref: "/#suite",
    badge: suite.eyebrow || "Connected Ecosystem",
    title: suite.title || "VertexHand Suite",
    tagline: suite.subtitle || "The operating system for growing businesses",
    description:
      suite.description ||
      "Unify commerce, workforce, inventory, and custom enterprise workflows under one engineering roof — from FBecommerce, VertexHand HRM, and PetMaya to bespoke ERP platforms built around your exact operations.",
    quote: suite.quote,
    authorName: suite.authorName,
    authorRole: suite.authorRole,
    highlights: [
      "Unified data layer across commerce, HR, inventory, and customer operations",
      "Modular adoption — start with one product and activate more as you scale",
      "Custom ERP, API, courier, and payment gateway extensions built by the same team",
      "Dedicated cloud infrastructure, role-based security, and long-term engineering support",
    ],
    outcomes: [
      { metric: `${projects.length} platforms`, label: "Connected SaaS & client ecosystems" },
      { metric: "1 partner", label: "Unified engineering & cloud support" },
      { metric: "Zero silos", label: "Clean APIs across every workflow" },
    ],
    rollout: (content?.process?.steps || []).slice(0, 3).map((s) => ({
      title: s.title,
      text: s.text,
    })),
    stack: content?.stack?.tools || ["Next.js", "PostgreSQL", "Flutter", "Python", "AI / RAG"],
    related: projects.map((p) => ({
      title: p.title,
      subtitle: p.catLabel,
      desc: p.tagline,
      href: `/products/${p.id}`,
      badge: p.cat === "products" ? "SAAS" : "SYSTEM",
    })),
  };
}
