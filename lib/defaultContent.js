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
    themeColor: "#111419",
    brandName: "VertexHand",
    logoDark: "/assets/vertexhand-dark.png",
    logoLight: "/assets/vertexhand-white.png",
    favicon: "/assets/vertexhand-dark.png",
  },
  theme: {
    bg: "#111419",
    ink: "#15181e",
    muted: "#5a5f68",
    paper: "#eceae4",
    soft: "#191d25",
    accent: "#d6492a",
    gold: "#7b8e9d",
    sceneEnabled: true,
    vignetteEnabled: true,
    grainOpacity: 0.04,
  },
  nav: {
    links: [
      { label: "Vision", href: "#about" },
      { label: "Capabilities", href: "#services" },
      { label: "Products", href: "#projects" },
      { label: "Labs", href: "#labs" },
      { label: "Process", href: "#process" },
    ],
    secondaryCta: { label: "Technology", href: "#stack" },
    primaryCta: { label: "Start a project", href: "#contact" },
  },
  hero: {
    headingLines: ["Engineering the", "next era of business."],
    subtitle:
      "We design and build intelligent software, connected SaaS products and AI-powered automation for businesses ready to grow.",
    scrollCueText: "Intelligent Technology · Real Impact",
    scrollCueHref: "#about",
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

const LEGACY_CLAY_THEME = {
  bg: "#d8e3ef",
  ink: "#0a0c15",
  muted: "#566073",
  paper: "#ffffff",
  soft: "#f3f6fa",
  accent: "#3b4be0",
  gold: "#e9af39",
};

function migrateLegacyDefaults(result) {
  // 1. Upgrade legacy light-clay palette tokens to deep obsidian + warm alabaster + terracotta
  const t = result.theme;
  if (t) {
    const norm = (v) => (typeof v === "string" ? v.trim().toLowerCase() : "");
    if (norm(t.bg) === LEGACY_CLAY_THEME.bg || norm(t.accent) === LEGACY_CLAY_THEME.accent) {
      for (const [key, legacyVal] of Object.entries(LEGACY_CLAY_THEME)) {
        if (norm(t[key]) === legacyVal) {
          t[key] = DEFAULT_CONTENT.theme[key];
        }
      }
      if (norm(result.meta?.themeColor) === LEGACY_CLAY_THEME.bg) {
        result.meta.themeColor = DEFAULT_CONTENT.meta.themeColor;
      }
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
