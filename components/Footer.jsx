import Year from "./Year";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Footer({ data = DEFAULT_CONTENT.footer, meta = DEFAULT_CONTENT.meta }) {
  const columns = Array.isArray(data?.columns) ? data.columns : [];

  return (
    <footer className="foot">
      <div className="wrap foot-cols">
        <div>
          <a className="brand" href="#top">
            <img src={meta?.logoDark || "/assets/vertexhand-dark.png"} alt="" width="30" height="30" />
            <span>{meta?.brandName || "VertexHand"}</span>
          </a>
          {data?.description && <p>{data.description}</p>}
        </div>
        {columns.map((col, ci) => (
          <div key={`${col.heading}-${ci}`}>
            <h4>{col.heading}</h4>
            {(col.links || []).map((link, li) => (
              <a key={`${link.href}-${li}`} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </div>
      <p className="fine">
        © <Year /> {data?.copyrightText || "VertexHand. All rights reserved."}
      </p>
    </footer>
  );
}
