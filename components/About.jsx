import SplitHeading from "./SplitHeading";

const FEATURES = [
  {
    title: "Rapid delivery",
    text: "Short sprints and a working demo every week mean you are using real software in weeks, not quarters.",
    icon: <path d="M36 6 14 36h16l-4 22 24-32H34Z" />,
  },
  {
    title: "Honest engineering",
    text: "Clean, documented code on a modern stack: Flutter, React, Next.js, Node.js, Python and Java.",
    icon: <path d="m22 16-14 16 14 16M42 16l14 16-14 16M37 10 27 54" />,
  },
  {
    title: "Verified before release",
    text: "Every build is tested on real devices and reviewed before it ships, so launch day is uneventful.",
    icon: <><path d="M32 6 10 14v16c0 14 9 23 22 28 13-5 22-14 22-28V14Z" /><path d="m22 32 7 7 14-15" /></>,
  },
  {
    title: "Hosted and looked after",
    text: "Domains, SSL, Cloudflare and managed hosting stay with the team that built it. One number to call.",
    icon: <><path d="M18 46a12 12 0 0 1-1-24 16 16 0 0 1 31 4 10 10 0 0 1-2 20Z" /><path d="M32 30v18m-7-7 7 7 7-7" /></>,
  },
];

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SplitHeading lines={["One team for every screen,", "system and server."]} />
        <div className="feat-grid">
          {FEATURES.map((f) => (
            <article className="feat" data-reveal="" key={f.title}>
              <svg viewBox="0 0 64 64" aria-hidden="true">{f.icon}</svg>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
