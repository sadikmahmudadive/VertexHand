import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Finale({ data = DEFAULT_CONTENT.finale }) {
  if (data?.visible === false) return null;
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.finale.headingLines;

  return (
    <section className="sec finale" id="contact">
      <div className="wrap center">
        <SplitHeading lines={lines} />
        {data?.lede && <p className="lede" data-reveal="">{data.lede}</p>}
        <div className="cta-row" data-reveal="">
          {data?.primaryCta?.label && (
            <a className="pill dark lg" href={data.primaryCta.href || "mailto:hello@vertexhand.com"}>
              {data.primaryCta.label}
            </a>
          )}
          {data?.secondaryCta?.label && (
            <a className="pill soft lg" href={data.secondaryCta.href || "#projects"}>
              {data.secondaryCta.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
