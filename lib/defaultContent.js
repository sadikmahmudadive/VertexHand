/* Default full-site content schema — VertexHand.
   Adopts the complete VertexHand product-led & service-led software, SaaS,
   AI automation, and business transformation content blueprint while keeping
   every single section live-editable via /admin (Firestore + Cloudinary). */

import { PROJECTS, CATS } from "./projects";

export const DEFAULT_CONTENT = {
  meta: {
    title: "VertexHand — Engineering what's next",
    description:
      "VertexHand designs and builds intelligent software, connected SaaS products (FBecommerce, VertexHand HRM, PetMaya), custom ERP/CRM/POS systems and AI-powered business automation.",
    themeColor: "#ffffff",
    brandName: "VertexHand",
    logoDark: "/assets/vertexhand-dark.png",
    logoLight: "/assets/vertexhand-white.png",
    favicon: "/assets/vertexhand-dark.png",
  },
  theme: {
    bg: "#f8f9fb",
    ink: "#111111",
    muted: "#555555",
    paper: "#ffffff",
    soft: "#f5f7fa",
    accent: "#f0483e",
    blue: "#1b235e",
    gold: "#ffb300",
    scrollAnimations: true,
    sceneEnabled: false,
    vignetteEnabled: false,
    grainOpacity: 0,
  },
  nav: {
    links: [
      { label: "Products", href: "#projects" },
      { label: "Capabilities", href: "#services" },
      { label: "Industries", href: "#industries" },
      { label: "Labs", href: "#labs" },
      { label: "Process", href: "#process" },
      { label: "FAQ", href: "#faq" },
    ],
    secondaryCta: { label: "", href: "" },
    primaryCta: { label: "Start a project", href: "#contact" },
  },
  hero: {
    headingLines: ["Engineering the", "next era of business."],
    subtitle:
      "We design and build intelligent software, connected SaaS products and AI-powered automation for businesses ready to grow.",
    scrollCueText: "Custom ERP, SaaS & Mobile · AI & Workflow Automation · Managed Cloud & Support",
    scrollCueHref: "#projects",
    primaryCtaLabel: "Start a project",
    primaryCtaHref: "#contact",
    secondaryCtaLabel: "Estimate ROI & scope",
    secondaryCtaHref: "#labs",
    featuredHeading: "Featured Products & Work",
    featuredFootLabel: "Explore all products & work",
  },
  spotlight: {
    visible: true,
    cards: [
      {
        tag: "Cloud & SaaS",
        brand: "VertexHand Cloud",
        title: "Build, deploy, and scale connected business software",
        text: "From multi-tenant SaaS products and Flutter mobile apps to tailored ERP, CRM, and POS infrastructure engineered with full data ownership.",
        ctaLabel: "Explore capabilities",
        ctaHref: "#services",
        tone: "blue",
      },
      {
        tag: "AI & Automation",
        brand: "Vertex AI & Labs",
        title: "Turn manual workflows into intelligent, measurable systems",
        text: "Embed grounded RAG assistants, approval agents, and courier/API pipelines — or model your automation ROI and investment scope in minutes.",
        ctaLabel: "Try VertexHand Labs",
        ctaHref: "#labs",
        tone: "lavender",
      },
    ],
  },
  suite: {
    visible: true,
    eyebrow: "Connected Ecosystem",
    title: "VertexHand Suite",
    subtitle: "The operating system for growing businesses",
    description:
      "Unify commerce, workforce, inventory, and custom enterprise workflows under one engineering roof — from FBecommerce, VertexHand HRM, and PetMaya to bespoke ERP platforms built around your exact operations.",
    ctaLabel: "Explore the suite",
    ctaHref: "#projects",
    quote:
      "Software should simplify operations, not add friction. We build fast, connected systems designed to feel effortless on day one and remain easy to extend in year five.",
    authorInitials: "VH",
    authorName: "VertexHand Engineering",
    authorRole: "Software, SaaS, AI & Automation Studio · Dhaka",
  },
  customers: {
    visible: true,
    eyebrow: "Our Customers",
    title: "Trusted by ambitious businesses & product teams",
    ctaLabel: "Explore customer stories",
    ctaHref: "#projects",
    items: [
      { id: "mustakim-globals-erp", name: "Mustakim Globals", logo: "", projectId: "mustakim-globals-erp" },
      { id: "pet-maya", name: "PetMaya", logo: "", projectId: "pet-maya" },
      { id: "bismillah-accessories", name: "Bismillah Accessories", logo: "", projectId: "bismillah-accessories" },
      { id: "sm-science-group", name: "SM Science Group", logo: "", projectId: "sm-science-group" },
      { id: "fbecommerce", name: "FBecommerce", logo: "", projectId: "fbecommerce" },
      { id: "vertexhand-hrm", name: "VertexHand HRM", logo: "", projectId: "vertexhand-hrm" },
    ],
  },
  process: {
    visible: true,
    ariaLabel: "How we deliver",
    steps: [
      {
        title: "Discover",
        text: "Understand business goals, bottlenecks, users and operational constraints. You leave with a practical software roadmap, clear scope and transparent milestones.",
      },
      {
        title: "Design",
        text: "Map user journeys, system architecture and interactive UI/UX prototypes. Every screen and data flow is validated before engineering begins.",
      },
      {
        title: "Build",
        text: "Deliver tested, iterative product increments in short sprints on a modern stack — with clean architecture, security controls and live weekly demos.",
      },
      {
        title: "Launch & Integrate",
        text: "Zero-drama cloud deployment, CI/CD pipelines, payment & courier API integrations, SSL, domains and automated backups all handled by our team.",
      },
      {
        title: "Evolve",
        text: "Monitor system health, ship new capabilities, evaluate AI workflows and scale your digital ecosystem alongside your business long after launch.",
      },
    ],
  },
  about: {
    visible: true,
    headingLines: ["One vision. Connected products,", "and intelligent digital ecosystems."],
    features: [
      {
        title: "Connected SaaS Products",
        text: "Purpose-built ecosystems — FBecommerce, VertexHand HRM and PetMaya — crafted for real operational challenges.",
        icon: "layers",
      },
      {
        title: "Custom Engineering",
        text: "Tailored ERP, CRM, POS, web and mobile applications built for performance, clarity and long-term maintainability.",
        icon: "code",
      },
      {
        title: "AI & Process Automation",
        text: "Knowledge assistants, AI agents, document intelligence and automated workflows with reliable human oversight.",
        icon: "sparkles",
      },
      {
        title: "Long-Term Partnership",
        text: "Security-first architecture, cloud infrastructure, domains and dedicated support from one accountable team.",
        icon: "shield",
      },
    ],
  },
  services: {
    visible: true,
    kicker: "Capabilities",
    headingLines: ["Technology that powers", "your business."],
    items: [
      {
        title: "Custom Software Development",
        text: "ERP, CRM, POS, SCM and tailored operational platforms engineered around your exact workflows.",
        icon: "erp",
      },
      {
        title: "AI & Machine Learning",
        text: "Knowledge assistants, RAG pipelines, AI agents, voice AI and document intelligence with human handover.",
        icon: "ai",
      },
      {
        title: "Business Automation",
        text: "Connect systems and automate repetitive approvals, notifications, reporting and cross-team workflows.",
        icon: "api",
      },
      {
        title: "SaaS Development",
        text: "Scalable multi-tenant software with tenant isolation, subscription billing, onboarding and analytics.",
        icon: "management",
      },
      {
        title: "Web Development",
        text: "Fast, accessible and conversion-focused corporate websites, storefronts, portals and headless CMS.",
        icon: "website",
      },
      {
        title: "Mobile App Development",
        text: "Cross-platform Flutter & native Android/iOS apps designed around real user journeys.",
        icon: "mobile",
      },
      {
        title: "Cloud & DevOps",
        text: "CI/CD pipelines, containers, uptime monitoring, automated backups and resilient managed infrastructure.",
        icon: "cloud",
      },
      {
        title: "Data & Business Intelligence",
        text: "Turn operational data into real-time dashboards, executive KPIs, reports and forecasting.",
        icon: "analytics",
      },
      {
        title: "API & Integrations",
        text: "Connect payment gateways, courier APIs, webhooks, CRM, ERP and IoT hardware seamlessly.",
        icon: "iot",
      },
      {
        title: "UI/UX & Product Design",
        text: "User research, wireframes, clickable prototypes, design systems and intuitive product interfaces.",
        icon: "crm",
      },
      {
        title: "Software Security",
        text: "Threat modeling, role-based access controls, audit trails and security reviews built into every layer.",
        icon: "security",
      },
      {
        title: "Maintenance & Support",
        text: "Post-launch monitoring, dependency upgrades, bug fixes, domains, SSL and responsive support.",
        icon: "hosting",
      },
    ],
  },
  projects: {
    visible: true,
    kicker: "Ecosystem & Selected Work",
    headingLines: ["Connected products &", "shipped systems."],
    lede: "Purpose-built VertexHand SaaS platforms alongside live client websites, storefronts and custom enterprise systems.",
    viewMoreLabel: "Explore details",
    ctaLabel: "Start a similar project",
    liveSiteLabel: "Visit live site ↗",
    categories: CATS.map(([id, label]) => ({ id, label })),
    items: PROJECTS.map((p) => ({
      ...p,
      highlights: [...(p.highlights || [])],
      stack: [...(p.stack || [])],
      sample: Boolean(p.sample),
    })),
  },
  stack: {
    visible: true,
    kicker: "Engineering Foundation",
    headingLines: ["A modern engineering", "foundation."],
    lede: "Modern architecture, modular isolation, automated testing, and cloud-native security principles chosen for the job.",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Flutter",
      "Python",
      "Node.js",
      "REST APIs",
      "Docker",
      "Firebase",
      "Cloudflare",
      "AI / RAG",
    ],
  },
  statement: {
    visible: true,
    headingLines: ["Built to last,", "engineered to evolve."],
    lede: "Software is a long-term operational asset. From discovery to deployment and post-launch evolution, we partner with ambitious teams to turn complex workflows into clean digital ecosystems.",
    ctaLabel: "Explore our products",
    ctaHref: "#projects",
  },
  industries: {
    visible: true,
    eyebrow: "Industries We Serve",
    title: "Built around your industry.",
    lede: "Technology ecosystems tailored to how each sector operates — from high-volume F-commerce and RMG factories to clinics, schools, and pet care.",
    items: [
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
    ],
  },
  labs: {
    visible: true,
    eyebrow: "VertexHand Labs",
    title: "Estimate value & scope your build.",
    lede: "Model automation ROI, estimate software investment, check e-commerce unit economics, or generate a structured project requirement brief instantly.",
    insightsEyebrow: "Engineering Perspectives & Insights",
    insights: [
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
    ],
  },
  faq: {
    visible: true,
    headingLines: ["Questions about our", "products & delivery."],
    items: [
      {
        question: "Can we explore FBecommerce, VertexHand HRM, or PetMaya before committing?",
        answer:
          "Yes. Book a walkthrough or use our Vertex AI discovery assistant and Business Tools above to map your workflow, estimate ROI, and generate a tailored requirement brief.",
      },
      {
        question: "Do you build custom ERP, CRM, POS and AI automation systems?",
        answer:
          "Yes. Alongside our connected SaaS products, we engineer custom operational platforms, multi-tenant SaaS apps, mobile apps, payment/courier integrations and RAG-powered AI assistants.",
      },
      {
        question: "How do we get a formal quotation and timeline?",
        answer:
          "Start with the interactive Investment Estimator or Project Requirement Builder in VertexHand Labs, or schedule a discovery call. You'll receive a written roadmap, milestones and transparent budget.",
      },
      {
        question: "Who owns the source code, data and cloud accounts?",
        answer:
          "You do. For custom software builds, repositories, domains, cloud infrastructure and data belong to your business from day one, protected with role-based access controls and audit trails.",
      },
      {
        question: "How do you approach AI readiness and security?",
        answer:
          "Reliable AI starts with clean data, approved knowledge sources, strict confidentiality boundaries, evaluation benchmarks and human escalation routes — never unchecked automation.",
      },
      {
        question: "What happens after launch?",
        answer:
          "We stay with your product long-term: uptime monitoring, backups, security and dependency updates, feature iterations and infrastructure scaling as your business grows.",
      },
    ],
  },
  finale: {
    visible: true,
    headingLines: ["Let's build", "what's next."],
    lede: "Tell us what you want to achieve. We'll help turn your idea into a practical software roadmap, timeline and honest estimate.",
    primaryCta: {
      label: "Start a project",
      href: "mailto:hello@vertexhand.com?subject=New%20VertexHand%20Project",
    },
    secondaryCta: {
      label: "Open Requirement Builder",
      href: "#labs",
    },
  },
  footer: {
    description:
      "Intelligent software. Connected businesses. Scalable digital ecosystems — built in Bangladesh with a global outlook.",
    columns: [
      {
        heading: "Ecosystem",
        links: [
          { label: "FBecommerce", href: "#projects" },
          { label: "VertexHand HRM", href: "#projects" },
          { label: "PetMaya", href: "#projects" },
          { label: "Capabilities", href: "#services" },
        ],
      },
      {
        heading: "Platform",
        links: [
          { label: "Industries", href: "#industries" },
          { label: "VertexHand Labs", href: "#labs" },
          { label: "Our Process", href: "#process" },
          { label: "Technology", href: "#stack" },
        ],
      },
      {
        heading: "Connect",
        links: [
          { label: "Start a project", href: "#contact" },
          { label: "FAQ", href: "#faq" },
          { label: "hello@vertexhand.com", href: "mailto:hello@vertexhand.com" },
        ],
      },
    ],
    copyrightText: "VertexHand. All rights reserved.",
  },
};

export function cloneDefaultContent() {
  return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
}

function mergeSection(base, incoming) {
  if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) {
    return JSON.parse(JSON.stringify(base));
  }
  const out = { ...base };
  for (const key of Object.keys(base)) {
    if (incoming[key] === undefined || incoming[key] === null) continue;
    if (Array.isArray(base[key])) {
      out[key] = Array.isArray(incoming[key]) ? incoming[key] : base[key];
    } else if (typeof base[key] === "object" && !Array.isArray(base[key])) {
      out[key] = mergeSection(base[key], incoming[key]);
    } else {
      out[key] = incoming[key];
    }
  }
  return out;
}

const LEGACY_THEMES = [
  { bg: "#d8e3ef", accent: "#3b4be0" },
  { bg: "#111419", accent: "#d6492a" },
];

function migrateLegacyDefaults(result) {
  // 1. Upgrade legacy theme tokens to the clean Zoho-inspired enterprise light palette
  const t = result.theme;
  if (t) {
    const norm = (v) => (typeof v === "string" ? v.trim().toLowerCase() : "");
    const matchesLegacy = LEGACY_THEMES.some(
      (lt) => norm(t.bg) === lt.bg || norm(t.accent) === lt.accent,
    );
    if (matchesLegacy) {
      result.theme = { ...DEFAULT_CONTENT.theme };
      result.meta.themeColor = DEFAULT_CONTENT.meta.themeColor;
    } else if (norm(t.gold) === "#fed600") {
      result.theme = { ...t, gold: DEFAULT_CONTENT.theme.gold };
    }
  }

  // 2. If Firestore still holds untouched v1/v2 starter copy, upgrade cleanly to the adopted VertexHand content
  const h0 = (result.hero?.headingLines?.[0] || "").trim().toLowerCase();
  const isStarterCopy =
    h0 === "software," || h0 === "precision in code.";
  if (isStarterCopy && (result.projects?.items?.length || 0) <= 3) {
    const fresh = cloneDefaultContent();
    fresh.theme = result.theme;
    return fresh;
  }

  return result;
}

export function mergeSiteContent(incoming) {
  const base = cloneDefaultContent();
  if (!incoming || typeof incoming !== "object") return base;
  const result = {};
  for (const section of Object.keys(base)) {
    result[section] = mergeSection(base[section], incoming[section]);
  }
  return migrateLegacyDefaults(result);
}
