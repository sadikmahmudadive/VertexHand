import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

/* Strict 4xN hairline architectural matrix inspired by marble-imaging.de [ 6.0 ] PARTNERS */

export default function Stack({ data = DEFAULT_CONTENT.stack }) {
  if (data?.visible === false) return null;

  const tools = Array.isArray(data?.tools) ? data.tools : [];
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.stack.headingLines;

  // Pad grid cleanly to a multiple of 4 on desktop if needed? Or render exact items + footer bar
  return (
    <section className="stack-dark band-dark" id="stack" data-nav-theme="dark">
      <div className="container">
        <div className="sec-intro-split">
          <div>
            <div className="kicker">
              <span className="br">[</span> 6.0 <span className="br">]</span>{" "}
              {data?.kicker || "Technology"}
            </div>
            <SplitHeading lines={lines} className="h2-editorial split" />
          </div>
          {data?.lede && <p data-reveal="">{data.lede}</p>}
        </div>

        <div className="tech-matrix" role="list">
          {tools.map((t, i) => (
            <div className="tech-cell" role="listitem" data-reveal="" key={`${t}-${i}`}>
              <span className="tech-idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="tech-name">{t}</span>
            </div>
          ))}
        </div>
        <div className="tech-matrix-foot">
          And custom integrations tailored to your stack
        </div>
      </div>
    </section>
  );
}
