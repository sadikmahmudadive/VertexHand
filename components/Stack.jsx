import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Clean White Horizontal Trust / Technology Strip (#FFFFFF), mirroring zoho.com's
   "Brands that trust us" band with centered eyebrow, horizontal wordmark strip, and blue link. */

export default function Stack({ data = DEFAULT_CONTENT.stack }) {
  if (data?.visible === false) return null;

  const tools = Array.isArray(data?.tools) ? data.tools : [];

  return (
    <section className="z-trust-band" id="stack" aria-label={data?.kicker || "Engineering stack"}>
      <div className="container" data-sr="up">
        <div className="z-eyebrow">
          {data?.kicker || "Production technologies powering our platforms"}
        </div>

        <div className="z-logo-strip" role="list">
          {tools.map((tool, i) => (
            <span className="z-logo-word" role="listitem" data-sr="up" key={`${tool}-${i}`}>
              {tool}
            </span>
          ))}
        </div>

        <a className="z-link" href="#services">
          Explore capabilities <span aria-hidden="true">›</span>
        </a>
      </div>
    </section>
  );
}
