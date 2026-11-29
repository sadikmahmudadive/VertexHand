import SplitHeading from "./SplitHeading";

const TOOLS = ["Python", "Java", "Flutter", "Firebase", "Cloudflare", "Node.js", "React", "Next.js", "Vite"];

export default function Stack() {
  return (
    <section className="sec soft" id="stack">
      <div className="wrap center">
        <p className="kicker" data-reveal="">Technology</p>
        <SplitHeading lines={["Tools we trust."]} />
        <p className="lede" data-reveal="">Chosen for the job, not inherited from habit.</p>
        <ul className="chips" data-reveal="">
          {TOOLS.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
