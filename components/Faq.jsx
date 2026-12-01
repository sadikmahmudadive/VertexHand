"use client";

import { useState } from "react";
import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Faq({ data = DEFAULT_CONTENT.faq }) {
  const [open, setOpen] = useState(0); // one open at a time
  if (data?.visible === false) return null;

  const items = Array.isArray(data?.items) ? data.items : [];
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.faq.headingLines;

  return (
    <section className="sec soft" id="faq">
      <div className="wrap faq-wrap">
        <SplitHeading lines={lines} />
        <div className="faq" id="faqList">
          {items.map((item, i) => (
            <div key={`${item.question}-${i}`} className={open === i ? "q on" : "q"} data-reveal="">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{item.question}</span>
                <i aria-hidden="true" />
              </button>
              <div className="a"><p>{item.answer}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
