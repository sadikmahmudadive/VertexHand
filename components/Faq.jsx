"use client";

import { useState } from "react";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Faq({ data = DEFAULT_CONTENT.faq }) {
  const [open, setOpen] = useState(0);
  if (data?.visible === false) return null;

  const items = Array.isArray(data?.items) ? data.items : [];
  const lines =
    Array.isArray(data?.headingLines) && data.headingLines.length
      ? data.headingLines
      : DEFAULT_CONTENT.faq.headingLines;

  return (
    <section className="z-faq-band" id="faq" aria-labelledby="faq-heading">
      <div className="container z-faq-grid">
        <div data-sr="left">
          <div className="z-eyebrow">Frequently Asked Questions</div>
          <h2 className="z-h2" id="faq-heading">
            {lines.join(" ")}
          </h2>
          <p className="z-sub">
            Clear answers on scope, ownership, timelines, and long-term partnership
            before we write a single line of code.
          </p>
        </div>

        <div className="z-faq-list" id="faqList">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={`${item.question}-${i}`}
                className={`z-faq-row${isOpen ? " on" : ""}`}
                data-sr="up"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{item.question}</span>
                  <span className="z-faq-icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div className="z-faq-ans">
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
