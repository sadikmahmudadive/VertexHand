import SplitHeading from "./SplitHeading";

const SERVICES = [
  ["Android & iOS apps", "Native-feel apps from one Flutter codebase, or native Java where it counts.",
    <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 5h3M11 18.5h2" /></>],
  ["Websites", "Fast, search-friendly brand and company sites on React, Next.js and Vite.",
    <><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M2.5 8.5h19M5.5 6.25h.01M7.5 6.25h.01M6 12h7M6 15h4" /></>],
  ["E-commerce", "Storefronts with catalogue, cart, checkout and inventory that stays in sync.",
    <><path d="M3 4h2.5l2.2 11h10.6L20.5 7.5H7" /><circle cx="9" cy="19" r="1.5" /><circle cx="17" cy="19" r="1.5" /></>],
  ["ERP systems", "Finance, inventory, purchasing and production, finally talking to each other.",
    <><path d="m12 3 9 4.5-9 4.5-9-4.5Z" /><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" /></>],
  ["CRM systems", "Every lead, deal and customer conversation in one place your team will actually use.",
    <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.6.8 2.6 2.5 3 5.2" /></>],
  ["POS systems", "Quick, reliable checkout for shops and restaurants, with stock and sales live.",
    <><rect x="3" y="3" width="18" height="12" rx="2" /><path d="M7 19h10M12 15v4M7 7.5h4M7 10.5h7" /></>],
  ["Management systems", "School, clinic, property, fleet: custom systems for the way your operation runs.",
    <><rect x="3" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" /></>],
  ["HRM systems", "Attendance, payroll, leave and performance, handled without the spreadsheets.",
    <><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="10" r="2.75" /><path d="M7.5 17.5c.8-2 2.4-3 4.5-3s3.7 1 4.5 3" /></>],
  ["IoT & embedded", "Firmware, sensors and gateways connected to clean, real-time dashboards.",
    <><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" /></>],
  ["Hosting & domains", "Domain registration, SSL, DNS and managed hosting: one bill, one team.",
    <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" /></>],
];

export default function Services() {
  return (
    <section className="sec soft" id="services">
      <div className="wrap">
        <p className="kicker" data-reveal="">Services</p>
        <SplitHeading lines={["What we build."]} />
        <div className="svc-list">
          {SERVICES.map(([title, text, icon]) => (
            <article className="svc" data-reveal="" key={title}>
              <svg viewBox="0 0 24 24">{icon}</svg>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
