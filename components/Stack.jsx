import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Stack({ data = DEFAULT_CONTENT.stack }) {
  if (data?.visible === false) return null;
  const tools = Array.isArray(data?.tools) ? data.tools : [];
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.stack.headingLines;

  return (
    <section className="sec soft" id="stack">
      <div className="wrap center">
        {data?.kicker && <p className="kicker" data-reveal="">{data.kicker}</p>}
        <SplitHeading lines={lines} />
        {data?.lede && <p className="lede" data-reveal="">{data.lede}</p>}
        <ul className="chips" data-reveal="">
          {tools.map((t, i) => <li key={`${t}-${i}`}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
