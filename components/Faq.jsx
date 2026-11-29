"use client";

import { useState } from "react";
import SplitHeading from "./SplitHeading";

const QA = [
  ["How long does a project take?", "It depends on scope. Most websites go live in a few weeks, while apps and business systems take a few months. After the discovery call you get a written plan with milestones, so you always know what ships when."],
  ["What do you need from us to get started?", "A short conversation about your goals, the people who will use the product, and any systems it needs to connect to. Rough notes or sketches are plenty; we'll turn them into a clear scope."],
  ["Who owns the code and the accounts?", "You do. We build the product for your business and set up the repositories, domains and hosting accounts so they belong to you from the start."],
  ["Can you handle hosting and our domain?", "Yes. We register and renew domains, manage SSL and DNS through Cloudflare, and host on infrastructure we monitor, so there is one team to call when something needs attention."],
  ["Which technologies do you use?", "Python, Java, Flutter, Firebase, Cloudflare, Node.js, React, Next.js and Vite. We pick the smallest stack that does the job well and that your team can maintain."],
  ["What happens after launch?", "We keep going. That means monitoring, security and dependency updates, bug fixes and new features as your needs change, on a support plan that fits your size."],
];

export default function Faq() {
  const [open, setOpen] = useState(0); // one open at a time
  return (
    <section className="sec soft" id="faq">
      <div className="wrap faq-wrap">
        <SplitHeading lines={["How we work and how we deliver."]} />
        <div className="faq" id="faqList">
          {QA.map(([q, a], i) => (
            <div key={q} className={open === i ? "q on" : "q"} data-reveal="">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{q}</span>
                <i aria-hidden="true" />
              </button>
              <div className="a"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
