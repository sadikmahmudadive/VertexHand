import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Authoritative Full-Bleed Cobalt Blue Craft & 5-Step Delivery Process Band (#1D66D0),
   inspired by zoho.com's iconic blue scale/trust section with warm gold step numerals
   and crisp white outline CTA. */

export default function Process({
  data = DEFAULT_CONTENT.process,
  statement = DEFAULT_CONTENT.statement,
}) {
  if (data?.visible === false) return null;

  const steps =
    Array.isArray(data?.steps) && data.steps.length
      ? data.steps
      : DEFAULT_CONTENT.process.steps;

  const headingLines =
    Array.isArray(statement?.headingLines) && statement.headingLines.length
      ? statement.headingLines
      : DEFAULT_CONTENT.statement.headingLines;

  return (
    <section
      className="z-blue-band"
      id="process"
      aria-label={data?.ariaLabel || "How we build and deliver software"}
    >
      <div className="container">
        <div className="z-blue-head">
          <div className="z-eyebrow">Engineering &amp; Delivery Process</div>
          <h2>{headingLines.join(" ")}</h2>
          {statement?.lede && <p>{statement.lede}</p>}
        </div>

        <ol className="z-blue-steps" style={{ listStyle: "none" }}>
          {steps.map((step, i) => (
            <li className="z-blue-step" key={`${step.title}-${i}`}>
              <span className="z-blue-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="z-blue-foot">
          <a
            className="z-btn white-outline"
            href={statement?.ctaHref || "#projects"}
          >
            {statement?.ctaLabel || "Explore our products"} <span aria-hidden="true">›</span>
          </a>
        </div>
      </div>
    </section>
  );
}
