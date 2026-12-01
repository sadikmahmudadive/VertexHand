/* Projects & Product Ecosystem showcase — edit PROJECTS below or manage live in /admin.

   Fields
     cat        products | web | systems | mobile | iot  (filter group)
     kind       app | web | dash | pos | crm | iot       (fallback SVG when no image)
     hue        0-360, tints the fallback illustration
     image      optional: path to a screenshot, e.g. "/assets/projects/pet-maya.webp"
     highlights 2-4 short bullet points shown in the detail popup
     url        optional live link, shown as a "Visit live site" button          */

export const PROJECTS = [
  {
    id: "fbecommerce",
    title: "FBecommerce",
    cat: "products",
    catLabel: "Commerce OS · SaaS Product",
    kind: "pos",
    hue: 16,
    image: "",
    url: "",
    tagline: "Unify orders, stock, courier operations and customer relationships in one commerce workspace.",
    desc: "A purpose-built commerce operating system for online shops, F-commerce brands, retailers and wholesalers. Brings order management, live inventory, courier automation, customer CRM, accounts and sales analytics into a single workspace.",
    highlights: [
      "Order management, live inventory & product catalog",
      "Automated courier workflows, tracking & COD reconciliation",
      "Built-in customer CRM, accounts & payment tracking",
      "Real-time sales analytics & conversion reporting",
    ],
    stack: ["Next.js", "React", "PostgreSQL", "REST APIs"],
    sample: true,
  },
  {
    id: "vertexhand-hrm",
    title: "VertexHand HRM",
    cat: "products",
    catLabel: "People OS · SaaS Product",
    kind: "crm",
    hue: 205,
    image: "",
    url: "",
    tagline: "Simplify workforce operations, attendance, payroll and employee workflows.",
    desc: "An end-to-end human resource management platform built for SMEs, factories and enterprise teams — replacing disconnected spreadsheets with automated attendance, leave approvals, payroll generation and HR analytics.",
    highlights: [
      "Centralized employee records & multi-branch directories",
      "Attendance, shift scheduling & leave approval workflows",
      "Automated payroll calculation, payslips & recruitment",
      "Performance reviews & real-time workforce analytics",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Cloud"],
    sample: true,
  },
  {
    id: "pet-maya",
    title: "PetMaya",
    cat: "products",
    catLabel: "Pet Care Ecosystem · Live Platform",
    kind: "web",
    hue: 190,
    image: "/assets/projects/pet-maya.webp",
    url: "https://www.petmaya.app/",
    tagline: "Connect pet owners, care providers, vets and merchants in one digital pet-care ecosystem.",
    desc: "An online pet pharmacy and care ecosystem for Dhaka. Pet parents shop genuine medicine, food and gear with cold-chain delivery, manage pet profiles, book licensed vets, run photo-based symptom checks and track pets on live GPS.",
    highlights: [
      "Dispensary & merchant marketplace with cold-chain delivery",
      "Vet appointment booking & AI photo symptom triage",
      "Pet profiles, care reminders & live GPS safe zones",
      "Subscribe-and-save refills with bKash, Nagad, card & COD",
    ],
    stack: ["React", "Vite", "Firebase", "Cloudinary"],
    sample: false,
  },
  {
    id: "mustakim-globals-erp",
    title: "Mustakim Globals ERP",
    cat: "systems",
    catLabel: "Apparel & Retail · Custom ERP",
    kind: "dash",
    hue: 28,
    image: "",
    url: "",
    tagline: "Centralized accounts, inventory, sales, returns and full audit history for apparel retail.",
    desc: "A centralized enterprise accounts and inventory management platform engineered for apparel and retail operations — connecting sales, stock movement, returns, party ledgers and immutable audit trails in one workspace.",
    highlights: [
      "Centralized accounts, party ledgers & financial reporting",
      "Real-time inventory tracking across stock locations",
      "Sales invoicing, returns handling & reconciliation",
      "Role-based access controls & complete audit history",
    ],
    stack: ["Next.js", "PostgreSQL", "Docker", "REST APIs"],
    sample: true,
  },
  {
    id: "bismillah-accessories",
    title: "Bismillah Accessories",
    cat: "web",
    catLabel: "E-Commerce Storefront · Live",
    kind: "web",
    hue: 160,
    image: "/assets/projects/bismillah-accessories.webp",
    url: "https://bismillah-accessories.vercel.app/",
    tagline: "A fast, conversion-focused mobile-accessories storefront for Bangladesh.",
    desc: "A clean online store for phone cases, charging gear and audio. Shoppers browse curated collections, save favourites, and check out seamlessly with cash on delivery or bKash and nationwide delivery.",
    highlights: [
      "Curated collections: phone cases, charging & audio",
      "Cart, wishlist & streamlined checkout flow",
      "Cash on delivery and bKash payment integration",
      "Promotional banners, reviews & authenticity badges",
    ],
    stack: ["Next.js", "React", "Vercel"],
    sample: false,
  },
  {
    id: "sm-science-group",
    title: "SM Science Group",
    cat: "systems",
    catLabel: "Education Website & Student Portal · Live",
    kind: "dash",
    hue: 235,
    image: "/assets/projects/sm-science-group.webp",
    url: "https://sm-science-group.vercel.app/",
    tagline: "One digital home for a school, a coaching academy and their families.",
    desc: "The digital platform for an education group covering a KG–Class 8 school and science coaching academy, pairing an interactive landing experience with the SM-Annex portal connecting teachers, students and parents.",
    highlights: [
      "Public site for the school, academy & faculty",
      "SM-Annex portal with live attendance tracking",
      "Automated grade calculation & study materials",
      "Direct teacher–parent communication workflows",
    ],
    stack: ["Next.js", "React", "Firebase", "Vercel"],
    sample: false,
  },
];

export const CATS = [
  ["all", "All"],
  ["products", "SaaS Products"],
  ["systems", "ERP & Systems"],
  ["web", "Web & E-commerce"],
  ["mobile", "Mobile"],
  ["iot", "IoT & Embedded"],
];

/* ── illustrations (pure SVG, tinted per project) ──────── */

export const ART = {
  app: `<rect class="o" x="118" y="12" width="84" height="176" rx="15"/><rect class="f" x="128" y="32" width="64" height="30" rx="7"/>
    <rect class="g" x="128" y="70" width="30" height="30" rx="7"/><rect class="g" x="162" y="70" width="30" height="30" rx="7"/>
    <rect class="g" x="128" y="108" width="64" height="8" rx="4"/><rect class="g" x="128" y="122" width="44" height="8" rx="4"/>
    <circle class="f" cx="160" cy="162" r="7"/><path class="l" d="M30 150c30-48 62-52 86-24"/><path class="l" d="M204 56c40-26 70-18 90 18"/>
    <circle class="f" cx="30" cy="150" r="4"/><circle class="f" cx="294" cy="74" r="4"/>`,
  web: `<rect class="o" x="34" y="22" width="252" height="156" rx="9"/><path class="o" d="M34 44h252"/>
    <circle class="f" cx="46" cy="33" r="2.5"/><circle class="g" cx="55" cy="33" r="2.5"/><circle class="g" cx="64" cy="33" r="2.5"/>
    <rect class="g" x="46" y="54" width="130" height="52" rx="5"/><rect class="f" x="186" y="54" width="88" height="52" rx="5"/>
    <rect class="g" x="46" y="116" width="76" height="52" rx="5"/><rect class="g" x="130" y="116" width="76" height="52" rx="5"/><rect class="g" x="214" y="116" width="60" height="52" rx="5"/>
    <rect class="f" x="54" y="64" width="64" height="8" rx="4"/>`,
  dash: `<rect class="o" x="30" y="20" width="260" height="160" rx="9"/><path class="o" d="M72 20v160"/>
    <rect class="f" x="44" y="34" width="14" height="14" rx="4"/><rect class="g" x="44" y="62" width="14" height="14" rx="4"/><rect class="g" x="44" y="86" width="14" height="14" rx="4"/><rect class="g" x="44" y="110" width="14" height="14" rx="4"/>
    <rect class="g" x="84" y="34" width="62" height="30" rx="6"/><rect class="g" x="154" y="34" width="62" height="30" rx="6"/><rect class="f" x="224" y="34" width="54" height="30" rx="6"/>
    <path class="l" d="M86 150l26-22 24 12 30-36 28 18 30-30 24 14 28-24"/><rect class="g" x="84" y="76" width="194" height="2" rx="1"/>`,
  pos: `<rect class="o" x="26" y="22" width="268" height="156" rx="9"/>
    ${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect class="${r === 0 && c === 1 ? "f" : "g"}" x="${38 + c * 52}" y="${34 + r * 44}" width="44" height="36" rx="6"/>`).join("")).join("")}
    <path class="o" d="M206 22v156"/><rect class="g" x="218" y="36" width="64" height="7" rx="3.5"/><rect class="g" x="218" y="52" width="48" height="7" rx="3.5"/><rect class="g" x="218" y="68" width="58" height="7" rx="3.5"/>
    <rect class="f" x="218" y="136" width="64" height="28" rx="7"/>`,
  crm: `<rect class="o" x="26" y="22" width="268" height="156" rx="9"/>
    <rect class="g" x="38" y="34" width="74" height="132" rx="6"/><rect class="g" x="123" y="34" width="74" height="132" rx="6"/><rect class="g" x="208" y="34" width="74" height="132" rx="6"/>
    <rect class="f" x="45" y="44" width="60" height="26" rx="5"/><rect class="o" x="45" y="78" width="60" height="26" rx="5"/><rect class="o" x="45" y="112" width="60" height="26" rx="5"/>
    <rect class="o" x="130" y="44" width="60" height="26" rx="5"/><rect class="f" x="130" y="78" width="60" height="26" rx="5"/>
    <rect class="f" x="215" y="44" width="60" height="26" rx="5"/>`,
  iot: `<rect class="f" x="138" y="68" width="44" height="44" rx="7"/><rect class="o" x="128" y="58" width="64" height="64" rx="10"/>
    <path class="l" d="M128 80H70M128 100H50M192 80h58M192 100h74M150 58V28M170 122v38"/>
    <circle class="f" cx="70" cy="80" r="5"/><circle class="f" cx="50" cy="100" r="5"/><circle class="f" cx="250" cy="80" r="5"/><circle class="f" cx="266" cy="100" r="5"/><circle class="f" cx="150" cy="28" r="5"/><circle class="f" cx="170" cy="160" r="5"/>
    <path class="o" d="M30 176q22-20 44 0t44 0 44 0 44 0 44 0 44 0"/>`,
};
