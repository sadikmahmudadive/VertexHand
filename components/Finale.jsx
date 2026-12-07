import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Soft-Grey Centered Closing CTA Band (#F5F7FA), mirroring zoho.com's
   "Ready to do your best work? Let's get you started." band. */

export default function Finale({ data = DEFAULT_CONTENT.finale }) {
  if (data?.visible === false) return null;

  const lines =
    Array.isArray(data?.headingLines) && data.headingLines.length
      ? data.headingLines
      : DEFAULT_CONTENT.finale.headingLines;

  return (
    <section className="z-cta-band" id="contact" aria-labelledby="cta-heading">
      <div className="container" data-sr="scale">
        <div className="z-eyebrow">Get Started</div>
        <h2 id="cta-heading">{lines.join(" ")}</h2>
        {data?.lede && <p>{data.lede}</p>}

        <div className="z-cta-actions">
          {data?.primaryCta?.label && (
            <a
              className="z-btn red"
              href={data.primaryCta.href || "mailto:hello@vertexhand.com"}
            >
              {data.primaryCta.label} <span aria-hidden="true">›</span>
            </a>
          )}
          {data?.secondaryCta?.label && (
            <a
              className="z-btn blue-outline"
              href={data.secondaryCta.href || "#labs"}
            >
              {data.secondaryCta.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
