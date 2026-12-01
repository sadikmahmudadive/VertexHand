"use client";

import { useEffect, useState } from "react";
import Year from "./Year";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Footer({
  data = DEFAULT_CONTENT.footer,
  meta = DEFAULT_CONTENT.meta,
}) {
  const [liveTime, setLiveTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setLiveTime(
        now.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Dhaka",
        }),
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const columns = Array.isArray(data?.columns) ? data.columns : [];

  return (
    <footer className="foot-dark" data-nav-theme="dark">
      <div className="container">
        <div className="foot-cols">
          <div>
            <a className="foot-brand" href="#top">
              <img
                src={meta?.logoLight || meta?.logoDark || "/assets/vertexhand-white.png"}
                alt=""
                width="28"
                height="28"
              />
              <span>{meta?.brandName || "VertexHand"}</span>
            </a>
            {data?.description && <p className="foot-desc">{data.description}</p>}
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

        <div className="foot-telemetry">
          <div className="foot-telemetry-live">
            <span>
              <i className="foot-live-dot" aria-hidden="true" />
              DHAKA {liveTime || "00:00:00"} BST
            </span>
            <span>23.8103° N · 90.4125° E</span>
          </div>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 18 }}>
            <span>
              © <Year /> {data?.copyrightText || "VertexHand. All rights reserved."}
            </span>
            <a className="foot-admin-link" href="/admin">
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
