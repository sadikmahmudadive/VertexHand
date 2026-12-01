import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Finale({ data = DEFAULT_CONTENT.finale }) {
  if (data?.visible === false) return null;

  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.finale.headingLines;

  return (
    <section className="finale-dark band-dark" id="contact" data-nav-theme="dark">
      <div className="finale-orbit-bg" aria-hidden="true" />
      <div className="container finale-grid">
        <div className="finale-left">
          <div className="kicker">
            <span className="br">[</span> 7.0 <span className="br">]</span> CONTACT
          </div>
          <SplitHeading lines={lines} className="h2-editorial split" />
          {data?.lede && <p data-reveal="">{data.lede}</p>}
        </div>

        <div className="finale-actions" data-reveal="">
          {data?.primaryCta?.label && (
            <a
              className="btn-sharp accent"
              href={data.primaryCta.href || "mailto:hello@vertexhand.com"}
            >
              {data.primaryCta.label}
            </a>
          )}
          {data?.secondaryCta?.label && (
            <a
              className="btn-sharp outline-dark"
              href={data.secondaryCta.href || "#projects"}
            >
              {data.secondaryCta.label}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
