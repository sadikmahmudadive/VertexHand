/* Full-Color Dual-Row Infinite Client Logo Marquee.
   Borderless colorful SVG brand logos, two counter-scrolling rows (left & right),
   exact seam spacing (padding-right === gap), soft mask-image edge fades,
   pause-on-hover/focus, and reduced-motion support. */

const CLIENT_LOGOS = [
  {
    id: "mustakim-globals-erp",
    name: "Mustakim Globals",
    svg: (
      <svg viewBox="0 0 212 34" height="30" aria-hidden="true">
        <path
          d="M14 5L24 17L14 29L4 17Z"
          fill="none"
          stroke="#1b235e"
          strokeWidth="2.5"
        />
        <rect x="11.2" y="14.2" width="5.6" height="5.6" fill="#ffb300" />
        <text
          x="33"
          y="22.5"
          fill="#1b235e"
          fontSize="16.5"
          fontWeight="700"
          letterSpacing="0.06em"
        >
          MUSTAKIM
        </text>
        <text
          x="130"
          y="22.5"
          fill="#d97706"
          fontSize="15.5"
          fontWeight="600"
          letterSpacing="0.04em"
        >
          GLOBALS
        </text>
      </svg>
    ),
  },
  {
    id: "pet-maya",
    name: "PetMaya",
    svg: (
      <svg viewBox="0 0 144 34" height="30" aria-hidden="true">
        <circle cx="9" cy="12" r="2.7" fill="#f0483e" />
        <circle cx="16.5" cy="9.2" r="2.7" fill="#ffb300" />
        <circle cx="24" cy="12" r="2.7" fill="#f0483e" />
        <path
          d="M16.5 15c-4.2 0-7.5 3-7.5 6.4 0 2.5 2 4.1 4.4 4.1 1.3 0 2.2-.5 3.1-.5s1.8.5 3.1.5c2.4 0 4.4-1.6 4.4-4.1 0-3.4-3.3-6.4-7.5-6.4Z"
          fill="#0d9488"
        />
        <text
          x="33"
          y="23.5"
          fontSize="21"
          fontWeight="700"
          letterSpacing="-0.03em"
        >
          <tspan fill="#0d9488">Pet</tspan>
          <tspan fill="#1b235e">Maya</tspan>
        </text>
      </svg>
    ),
  },
  {
    id: "bismillah-accessories",
    name: "Bismillah Accessories",
    svg: (
      <svg viewBox="0 0 206 34" height="30" aria-hidden="true">
        <rect x="4" y="6" width="9" height="9" rx="1.5" fill="#f0483e" />
        <rect x="15" y="6" width="9" height="9" rx="1.5" fill="#22a06b" />
        <rect x="4" y="17" width="9" height="9" rx="1.5" fill="#0284c7" />
        <rect x="15" y="17" width="9" height="9" rx="1.5" fill="#ffb300" />
        <text
          x="33"
          y="22.5"
          fill="#111827"
          fontSize="18.5"
          fontWeight="700"
          letterSpacing="-0.02em"
        >
          Bismillah
        </text>
        <text
          x="122"
          y="22.5"
          fill="#0284c7"
          fontSize="13"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          ACCESSORIES
        </text>
      </svg>
    ),
  },
  {
    id: "sm-science-group",
    name: "SM Science Group",
    svg: (
      <svg viewBox="0 0 176 34" height="30" aria-hidden="true">
        <rect x="4" y="13" width="2.8" height="8" rx="1.4" fill="#38bdf8" />
        <rect x="9.5" y="8" width="2.8" height="18" rx="1.4" fill="#2563eb" />
        <rect x="15" y="5" width="2.8" height="24" rx="1.4" fill="#4f46e5" />
        <rect x="20.5" y="9" width="2.8" height="16" rx="1.4" fill="#2563eb" />
        <rect x="26" y="13" width="2.8" height="8" rx="1.4" fill="#38bdf8" />
        <text
          x="37"
          y="22.5"
          fontSize="17.5"
          fontWeight="700"
          letterSpacing="0.03em"
        >
          <tspan fill="#1b235e">SM </tspan>
          <tspan fill="#2563eb">SCIENCE</tspan>
        </text>
      </svg>
    ),
  },
  {
    id: "fbecommerce",
    name: "FBecommerce",
    svg: (
      <svg viewBox="0 0 170 34" height="30" aria-hidden="true">
        <text
          x="4"
          y="23.5"
          fontSize="21"
          fontWeight="700"
          letterSpacing="-0.035em"
        >
          <tspan fill="#f0483e">FB</tspan>
          <tspan fill="#1b235e">ecommerce</tspan>
        </text>
        <circle cx="151" cy="21" r="2.8" fill="#ffb300" />
      </svg>
    ),
  },
  {
    id: "vertexhand-hrm",
    name: "VertexHand HRM",
    svg: (
      <svg viewBox="0 0 166 34" height="30" aria-hidden="true">
        <polygon points="4,9 28,4 28,9 4,13" fill="#ffb300" />
        <text
          x="4"
          y="27"
          fontSize="19"
          fontWeight="700"
          letterSpacing="0.01em"
        >
          <tspan fill="#1b235e">Vertex</tspan>
          <tspan fill="#f0483e">HRM</tspan>
        </text>
      </svg>
    ),
  },
];

// Second row starts offset by 3 items so identical logos never stack directly over each other
const ROW_TWO_LOGOS = [...CLIENT_LOGOS.slice(3), ...CLIENT_LOGOS.slice(0, 3)];

function LogoGroup({ items, duplicate = false, onSelectProject }) {
  return (
    <div
      className="z-marquee-group"
      aria-hidden={duplicate ? "true" : undefined}
      role={duplicate ? undefined : "list"}
    >
      {items.map((c) => (
        <button
          key={`${duplicate ? "dup-" : ""}${c.id}`}
          type="button"
          role={duplicate ? undefined : "listitem"}
          tabIndex={duplicate ? -1 : 0}
          className="z-logo-item"
          onClick={() => onSelectProject?.(c.id)}
          aria-label={duplicate ? undefined : `View ${c.name} case study`}
        >
          {c.svg}
        </button>
      ))}
    </div>
  );
}

export default function Customers({ onSelectProject }) {
  return (
    <section
      className="z-customers-band"
      id="customers"
      aria-labelledby="customers-heading"
    >
      <div className="container">
        <div className="z-customers-head" data-sr="up">
          <div className="z-eyebrow">Our Customers</div>
          <h2 className="z-customers-title" id="customers-heading">
            Trusted by ambitious businesses &amp; product teams
          </h2>
        </div>

        <div className="z-marquee-stack" data-sr="up">
          <div className="z-marquee">
            <div className="z-marquee-track">
              <LogoGroup items={CLIENT_LOGOS} onSelectProject={onSelectProject} />
              <LogoGroup items={CLIENT_LOGOS} duplicate onSelectProject={onSelectProject} />
            </div>
          </div>

          <div className="z-marquee" aria-hidden="true">
            <div className="z-marquee-track reverse">
              <LogoGroup items={ROW_TWO_LOGOS} duplicate onSelectProject={onSelectProject} />
              <LogoGroup items={ROW_TWO_LOGOS} duplicate onSelectProject={onSelectProject} />
            </div>
          </div>
        </div>

        <div className="z-customers-foot" data-sr="up">
          <a className="z-link" href="#projects">
            Explore customer stories <span aria-hidden="true">›</span>
          </a>
        </div>
      </div>
    </section>
  );
}
