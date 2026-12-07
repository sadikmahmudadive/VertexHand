"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Year from "./Year";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

function footerHref(href) {
  if (!href) return "/";
  if (href.startsWith("#")) return `/${href}`;
  return href;
}

/* Zoho-style Multi-Column Soft-Grey Upper Footer (#F3F5F8) + Deep Dark Copyright Strip (#0B0D17). */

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
  const brandName = meta?.brandName || "VertexHand";

  return (
    <footer>
      <div className="z-footer-upper">
        <div className="container">
          <div className="z-footer-cols">
            <div>
              <Link className="z-brand" href="/">
                <img
                  src={meta?.logoDark || meta?.logoLight || "/assets/vertexhand-dark.png"}
                  alt=""
                  width="28"
                  height="28"
                />
                <span>{brandName}</span>
              </Link>
              {data?.description && <p className="z-footer-desc">{data.description}</p>}
            </div>

            {columns.map((col, ci) => (
              <div key={`${col.heading}-${ci}`}>
                <h4>{col.heading}</h4>
                {(col.links || []).map((link, li) => (
                  <a key={`${link.href}-${li}`} href={footerHref(link.href)}>
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>

          <div className="z-footer-legal">
            <span>Dhaka {liveTime || "00:00:00"} BST</span>
            <span>·</span>
            <span>23.8103° N, 90.4125° E</span>
            <span>·</span>
            <Link href="/suite">Suite</Link>
            <span>·</span>
            <Link href="/#services">Capabilities</Link>
            <span>·</span>
            <Link href="/#projects">Products</Link>
            <span>·</span>
            <Link href="/#labs">Labs</Link>
          </div>
        </div>
      </div>

      <div className="z-footer-dark">
        <div className="container z-footer-dark-inner">
          <img
            src={meta?.logoLight || meta?.logoDark || "/assets/vertexhand-white.png"}
            alt={brandName}
            width="24"
            height="24"
          />
          <span>
            © <Year /> {data?.copyrightText || "VertexHand. All rights reserved."}
          </span>
        </div>
      </div>
    </footer>
  );
}
