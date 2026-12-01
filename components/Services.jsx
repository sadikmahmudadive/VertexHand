import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";
import { resolveServiceIcon } from "@/lib/icons";

export default function Services({ data = DEFAULT_CONTENT.services }) {
  if (data?.visible === false) return null;
  const items = Array.isArray(data?.items) ? data.items : [];
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.services.headingLines;

  return (
    <section className="sec soft" id="services">
      <div className="wrap">
        {data?.kicker && <p className="kicker" data-reveal="">{data.kicker}</p>}
        <SplitHeading lines={lines} />
        <div className="svc-list">
          {items.map((item, i) => (
            <article className="svc" data-reveal="" key={`${item.title}-${i}`}>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: resolveServiceIcon(item.icon) }}
              />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
