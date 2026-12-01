"use client";

import { useState } from "react";
import SplitHeading from "./SplitHeading";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Faq({ data = DEFAULT_CONTENT.faq }) {
  const [open, setOpen] = useState(0);
  if (data?.visible === false) return null;

  const items = Array.isArray(data?.items) ? data.items : [];
  const lines = Array.isArray(data?.headingLines) && data.headingLines.length
    ? data.headingLines
    : DEFAULT_CONTENT.faq.headingLines;

  return (
    <section className="faq-light band-light" id="faq" data-nav-theme="light">
      <div className="container faq-grid">
        <div className="faq-sticky">
          <div className="kicker">
            <span className="br">[</span> 6.5 <span className="br">]</span> QUESTIONS
          </div>
          <SplitHeading lines={lines} className="h2-editorial split" />
        </div>

        <div className="faq-list" id="faqList">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={`${item.question}-${i}`}
                className={`faq-row${isOpen ? " on" : ""}`}
                data-reveal=""
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{item.question}</span>
                  <span className="faq-plus" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div className="faq-ans">
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
