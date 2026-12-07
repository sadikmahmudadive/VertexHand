import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Zoho-style Dual Tinted Spotlight Cards (50/50 split directly below the Hero),
   fully CMS-editable via /admin. */

export default function DualSpotlight({ data = DEFAULT_CONTENT.spotlight }) {
  if (data?.visible === false) return null;

  const cards =
    Array.isArray(data?.cards) && data.cards.length
      ? data.cards
      : DEFAULT_CONTENT.spotlight.cards;

  return (
    <section className="z-dual-wrap" id="spotlight" aria-label="Core engineering platforms">
      <div className="container z-dual-grid">
        {cards.map((card, i) => {
          const isLavender = card.tone === "lavender" || i % 2 === 1;
          return (
            <article
              key={`${card.brand}-${i}`}
              className={`z-spot-card ${isLavender ? "lavender" : "blue"}`}
              data-sr={i % 2 === 0 ? "left" : "right"}
            >
              {card.tag && <span className="z-spot-tag">{card.tag}</span>}
              <div className="z-spot-brand">
                {isLavender ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ stroke: "#9b3fb5" }}>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ stroke: "var(--blue)" }}>
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                )}
                <span>{card.brand}</span>
              </div>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
              {card.ctaLabel && (
                <a className="z-link" href={card.ctaHref || "#services"}>
                  {card.ctaLabel} <span aria-hidden="true">›</span>
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
