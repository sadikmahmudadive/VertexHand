/* Icon presets for About (64x64) and Services (24x24).
   Components accept either a preset key or a custom SVG inner markup string. */

export const FEATURE_ICONS = {
  bolt: {
    label: "Lightning / Speed",
    svg: '<path d="M36 6 14 36h16l-4 22 24-32H34Z" />',
  },
  code: {
    label: "Code / Engineering",
    svg: '<path d="m22 16-14 16 14 16M42 16l14 16-14 16M37 10 27 54" />',
  },
  shield: {
    label: "Shield / Verified",
    svg: '<path d="M32 6 10 14v16c0 14 9 23 22 28 13-5 22-14 22-28V14Z" /><path d="m22 32 7 7 14-15" />',
  },
  cloud: {
    label: "Cloud / Hosting",
    svg: '<path d="M18 46a12 12 0 0 1-1-24 16 16 0 0 1 31 4 10 10 0 0 1-2 20Z" /><path d="M32 30v18m-7-7 7 7 7-7" />',
  },
  layers: {
    label: "Layers / Architecture",
    svg: '<path d="M32 10 8 22l24 12 24-12-24-12Z" /><path d="m8 34 24 12 24-12M8 46l24 12 24-12" />',
  },
  globe: {
    label: "Globe / Scale",
    svg: '<circle cx="32" cy="32" r="22" /><path d="M10 32h44M32 10c6 6 9 14 9 22s-3 16-9 22c-6-6-9-14-9-22s3-16 9-22Z" />',
  },
  cpu: {
    label: "Chip / Systems",
    svg: '<rect x="18" y="18" width="28" height="28" rx="4" /><path d="M24 8v10M40 8v10M24 46v10M40 46v10M8 24h10M8 40h10M46 24h10M46 40h10" />',
  },
  sparkles: {
    label: "Craft / Design",
    svg: '<path d="M32 8 37 25 54 30 37 35 32 52 27 35 10 30 27 25Z" />',
  },
};

export const SERVICE_ICONS = {
  mobile: {
    label: "Mobile Apps",
    svg: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 5h3M11 18.5h2" />',
  },
  website: {
    label: "Website / Browser",
    svg: '<rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M2.5 8.5h19M5.5 6.25h.01M7.5 6.25h.01M6 12h7M6 15h4" />',
  },
  ecommerce: {
    label: "E-commerce / Cart",
    svg: '<path d="M3 4h2.5l2.2 11h10.6L20.5 7.5H7" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" />',
  },
  erp: {
    label: "ERP / Stack",
    svg: '<path d="m12 3 9 4.5-9 4.5-9-4.5Z" /><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />',
  },
  crm: {
    label: "CRM / Users",
    svg: '<circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.6.8 2.6 2.5 3 5.2" />',
  },
  pos: {
    label: "POS / Terminal",
    svg: '<rect x="3" y="3" width="18" height="12" rx="2" /><path d="M7 19h10M12 15v4M7 7.5h4M7 10.5h7" />',
  },
  management: {
    label: "Management / Grid",
    svg: '<rect x="3" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />',
  },
  hrm: {
    label: "HRM / Badge",
    svg: '<rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="10" r="2.75" /><path d="M7.5 17.5c.8-2 2.4-3 4.5-3s3.7 1 4.5 3" />',
  },
  iot: {
    label: "IoT / Chip",
    svg: '<rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" />',
  },
  hosting: {
    label: "Hosting / Globe",
    svg: '<circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" />',
  },
  ai: {
    label: "AI / Spark",
    svg: '<path d="M12 3 14.5 9.5 21 12 14.5 14.5 12 21 9.5 14.5 3 12 9.5 9.5Z" />',
  },
  security: {
    label: "Security / Shield",
    svg: '<path d="M12 3 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6Z" /><path d="m9 12 2 2 4-4" />',
  },
  analytics: {
    label: "Analytics / Chart",
    svg: '<path d="M4 19h16M7 15v-4M12 15V7M17 15v-6" />',
  },
  cloud: {
    label: "Cloud / Infra",
    svg: '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 10.5 3.5 3.5 0 0 1 17.5 18Z" />',
  },
  api: {
    label: "API / Code",
    svg: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />',
  },
};

export function resolveFeatureIcon(icon) {
  if (!icon) return FEATURE_ICONS.bolt.svg;
  if (FEATURE_ICONS[icon]) return FEATURE_ICONS[icon].svg;
  return icon;
}

export function resolveServiceIcon(icon) {
  if (!icon) return SERVICE_ICONS.website.svg;
  if (SERVICE_ICONS[icon]) return SERVICE_ICONS[icon].svg;
  return icon;
}
