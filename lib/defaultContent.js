/* Default full-site content schema.
   Every editable element across the VertexHand site lives here and can be
   overridden live from Firestore via the /admin panel. */

import { PROJECTS, CATS } from "./projects";

export const DEFAULT_CONTENT = {
  meta: {
    title: "VertexHand — Custom Software, Shaped by Hand",
    description:
      "VertexHand builds custom Android & iOS apps, websites, e-commerce, ERP, CRM, POS, HRM and management systems, IoT & embedded solutions — plus hosting and domains.",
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
      { label: "Services", href: "#services" },
      { label: "Process", href: "#process" },
      { label: "Projects", href: "#projects" },
      { label: "FAQ", href: "#faq" },
    ],
    secondaryCta: { label: "Technology", href: "#stack" },
    primaryCta: { label: "Get in contact", href: "#contact" },
  },
  hero: {
    headingLines: ["Precision in code.", "Systems built by hand."],
    subtitle:
      "Custom Android & iOS apps, websites, e-commerce, ERP/CRM/POS systems and IoT — engineered, deployed and operated by one dedicated team.",
    scrollCueText: "Beyond [ Templates ]",
    scrollCueHref: "#about",
  },
  process: {
    visible: true,
    ariaLabel: "How we work",
    steps: [
      {
        title: "Discovery, simplified",
        text: "One conversation maps your workflow, users and goals. You leave with a clear scope, a timeline and an honest estimate. No jargon and no obligation.",
      },
      {
        title: "Designed before it is built",
        text: "Flows and interfaces you can click through and approve. Every screen is agreed first, so nothing surprising reaches the build.",
      },
      {
        title: "Built in the open",
        text: "Short sprints with working demos along the way. You see real progress every week on a modern stack, and the code is documented and tested.",
      },
      {
        title: "Launched without drama",
        text: "Store releases, domains, SSL and hosting, all handled by us. We take it from a finished build to live, fast and secure.",
      },
      {
        title: "Supported for the long run",
        text: "Monitoring, updates and new features as you grow. The team that built it stays with it long after launch day.",
      },
    ],
  },
  about: {
    visible: true,
    headingLines: ["One team for every screen,", "system and server."],
    features: [
      {
        title: "Rapid delivery",
        text: "Short sprints and a working demo every week mean you are using real software in weeks, not quarters.",
        icon: "bolt",
      },
      {
        title: "Honest engineering",
        text: "Clean, documented code on a modern stack: Flutter, React, Next.js, Node.js, Python and Java.",
        icon: "code",
      },
      {
        title: "Verified before release",
        text: "Every build is tested on real devices and reviewed before it ships, so launch day is uneventful.",
        icon: "shield",
      },
      {
        title: "Hosted and looked after",
        text: "Domains, SSL, Cloudflare and managed hosting stay with the team that built it. One number to call.",
        icon: "cloud",
      },
    ],
  },
  services: {
    visible: true,
    kicker: "Services",
    headingLines: ["What we build."],
    items: [
      {
        title: "Android & iOS apps",
        text: "Native-feel apps from one Flutter codebase, or native Java where it counts.",
        icon: "mobile",
      },
      {
        title: "Websites",
        text: "Fast, search-friendly brand and company sites on React, Next.js and Vite.",
        icon: "website",
      },
      {
        title: "E-commerce",
        text: "Storefronts with catalogue, cart, checkout and inventory that stays in sync.",
        icon: "ecommerce",
      },
      {
        title: "ERP systems",
        text: "Finance, inventory, purchasing and production, finally talking to each other.",
        icon: "erp",
      },
      {
        title: "CRM systems",
        text: "Every lead, deal and customer conversation in one place your team will actually use.",
        icon: "crm",
      },
      {
        title: "POS systems",
        text: "Quick, reliable checkout for shops and restaurants, with stock and sales live.",
        icon: "pos",
      },
      {
        title: "Management systems",
        text: "School, clinic, property, fleet: custom systems for the way your operation runs.",
        icon: "management",
      },
      {
        title: "HRM systems",
        text: "Attendance, payroll, leave and performance, handled without the spreadsheets.",
        icon: "hrm",
      },
      {
        title: "IoT & embedded",
        text: "Firmware, sensors and gateways connected to clean, real-time dashboards.",
        icon: "iot",
      },
      {
        title: "Hosting & domains",
        text: "Domain registration, SSL, DNS and managed hosting: one bill, one team.",
        icon: "hosting",
      },
    ],
  },
  projects: {
    visible: true,
    kicker: "Projects",
    headingLines: ["Built, shipped, running."],
    lede: "Live products we've designed, built and shipped. Pick one for the details.",
    viewMoreLabel: "View project",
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
    kicker: "Technology",
    headingLines: ["Tools we trust."],
    lede: "Chosen for the job, not inherited from habit.",
    tools: [
      "Python",
      "Java",
      "Flutter",
      "Firebase",
      "Cloudflare",
      "Node.js",
      "React",
      "Next.js",
      "Vite",
    ],
  },
  statement: {
    visible: true,
    headingLines: ["Built to last,", "on every screen."],
    lede: "Software is a long-term asset. We design it to be fast on day one and easy to extend in year five, then host and support it for as long as you need.",
    ctaLabel: "Explore our projects",
    ctaHref: "#projects",
  },
  faq: {
    visible: true,
    headingLines: ["How we work and how we deliver."],
    items: [
      {
        question: "How long does a project take?",
        answer:
          "It depends on scope. Most websites go live in a few weeks, while apps and business systems take a few months. After the discovery call you get a written plan with milestones, so you always know what ships when.",
      },
      {
        question: "What do you need from us to get started?",
        answer:
          "A short conversation about your goals, the people who will use the product, and any systems it needs to connect to. Rough notes or sketches are plenty; we'll turn them into a clear scope.",
      },
      {
        question: "Who owns the code and the accounts?",
        answer:
          "You do. We build the product for your business and set up the repositories, domains and hosting accounts so they belong to you from the start.",
      },
      {
        question: "Can you handle hosting and our domain?",
        answer:
          "Yes. We register and renew domains, manage SSL and DNS through Cloudflare, and host on infrastructure we monitor, so there is one team to call when something needs attention.",
      },
      {
        question: "Which technologies do you use?",
        answer:
          "Python, Java, Flutter, Firebase, Cloudflare, Node.js, React, Next.js and Vite. We pick the smallest stack that does the job well and that your team can maintain.",
      },
      {
        question: "What happens after launch?",
        answer:
          "We keep going. That means monitoring, security and dependency updates, bug fixes and new features as your needs change, on a support plan that fits your size.",
      },
    ],
  },
  finale: {
    visible: true,
    headingLines: ["Have an idea?", "Let's give it shape."],
    lede: "Tell us about your app, website or system. We'll reply with a plan, a timeline and an honest price.",
    primaryCta: {
      label: "Start a project",
      href: "mailto:hello@vertexhand.com?subject=New%20project",
    },
    secondaryCta: {
      label: "See our work",
      href: "#projects",
    },
  },
  footer: {
    description:
      "Custom apps, websites, business systems and IoT, with hosting and domains handled.",
    columns: [
      {
        heading: "Services",
        links: [
          { label: "Mobile apps", href: "#services" },
          { label: "Websites & e-commerce", href: "#services" },
          { label: "ERP · CRM · POS · HRM", href: "#services" },
          { label: "IoT & embedded", href: "#services" },
        ],
      },
      {
        heading: "Company",
        links: [
          { label: "About", href: "#about" },
          { label: "Projects", href: "#projects" },
          { label: "Process", href: "#process" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      {
        heading: "Contact",
        links: [
          { label: "Start a project", href: "#contact" },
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

function migrateLegacyTheme(result) {
  const t = result.theme;
  if (!t) return result;
  const norm = (v) => (typeof v === "string" ? v.trim().toLowerCase() : "");
  const isLegacyBg = norm(t.bg) === LEGACY_CLAY_THEME.bg;
  const isLegacyAccent = norm(t.accent) === LEGACY_CLAY_THEME.accent;

  if (isLegacyBg || isLegacyAccent) {
    for (const [key, legacyVal] of Object.entries(LEGACY_CLAY_THEME)) {
      if (norm(t[key]) === legacyVal) {
        t[key] = DEFAULT_CONTENT.theme[key];
      }
    }
    if (norm(result.meta?.themeColor) === LEGACY_CLAY_THEME.bg) {
      result.meta.themeColor = DEFAULT_CONTENT.meta.themeColor;
    }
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
  return migrateLegacyTheme(result);
}
