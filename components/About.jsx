import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { resolveFeatureIcon } from "@/lib/icons";

export default function About({ data = DEFAULT_CONTENT.about }) {
  if (data?.visible === false) return null;
  const features = Array.isArray(data?.features) ? data.features : [];
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.about.headingLines;

  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SplitHeading lines={lines} />
        <div className="feat-grid">
          {features.map((f, i) => (
            <article className="feat" data-reveal="" key={`${f.title}-${i}`}>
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
      </div>
    </section>
  );
}
