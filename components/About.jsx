import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { resolveFeatureIcon } from "@/lib/icons";

/* Zoho-style Overlapping White Core Values Card:
   Subtle geometric tinted backdrop (.z-values-backdrop) overlapped by a clean centered
   white card (.z-values-card) with a 2x2 grid of brand-colored outline icons. */

export default function About({ data = DEFAULT_CONTENT.about }) {
  if (data?.visible === false) return null;

  const features = Array.isArray(data?.features) ? data.features : [];
  const lines =
    Array.isArray(data?.headingLines) && data.headingLines.length
      ? data.headingLines
      : DEFAULT_CONTENT.about.headingLines;

  return (
    <section className="z-values-band" id="about" aria-labelledby="values-heading">
      <div className="z-values-backdrop" aria-hidden="true" />

      <div className="container">
        <div className="z-values-card" data-sr="scale">
          <div className="z-values-card-head">
            <div className="z-eyebrow">{data?.kicker || "Core Values & Craft"}</div>
            <h2 className="z-h2" id="values-heading">
              {lines.join(" ")}
            </h2>
          </div>

          {features.length > 0 && (
            <div className="z-values-grid">
              {features.map((f, i) => (
                <article className="z-value-item" data-sr="up" key={`${f.title}-${i}`}>
                  <svg
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: resolveFeatureIcon(f.icon) }}
                  />
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          )}

          <div className="z-values-foot">
            <a className="z-btn blue-outline" href="#contact">
              Start a project <span aria-hidden="true">›</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
