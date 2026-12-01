import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Statement({ data = DEFAULT_CONTENT.statement }) {
  if (data?.visible === false) return null;
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.statement.headingLines;

  return (
    <section className="sec statement">
      <div className="wrap">
        <SplitHeading lines={lines} />
        {data?.lede && <p className="lede" data-reveal="">{data.lede}</p>}
        {data?.ctaLabel && (
          <a className="pill dark" data-reveal="" href={data.ctaHref || "#projects"}>
            {data.ctaLabel}
          </a>
        )}
      </div>
    </section>
  );
}
