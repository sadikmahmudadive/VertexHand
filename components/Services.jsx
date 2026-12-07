import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { resolveServiceIcon } from "@/lib/icons";

/* Clean Soft-Grey 4x3 Capabilities Directory (#F5F7FA), matching Zoho's high-trust,
   zero-animation enterprise product/capability directory cards. */

export default function Services({ data = DEFAULT_CONTENT.services }) {
  if (data?.visible === false) return null;

  const items = Array.isArray(data?.items) ? data.items : [];
  const lines =
    Array.isArray(data?.headingLines) && data.headingLines.length
      ? data.headingLines
      : DEFAULT_CONTENT.services.headingLines;

  return (
    <section className="z-svc-band" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="z-sec-head" data-sr="up">
          <div>
            <div className="z-eyebrow">{data?.kicker || "Capabilities"}</div>
            <h2 className="z-h2" id="services-heading">
              {lines.join(" ")}
            </h2>
            <p className="z-sub">
              End-to-end software engineering across SaaS platforms, web and Flutter
              mobile apps, ERP/CRM systems, AI automation, and managed cloud operations.
            </p>
          </div>
          <a className="z-btn blue-outline" href="#contact">
            Discuss your scope <span aria-hidden="true">›</span>
          </a>
        </div>

        <div className="z-svc-grid" role="list">
          {items.map((item, i) => (
            <article className="z-svc-card" role="listitem" data-sr="up" key={`${item.title}-${i}`}>
              <div className="z-svc-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  dangerouslySetInnerHTML={{ __html: resolveServiceIcon(item.icon) }}
                />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
