/* Pinned process. lib/scene.js drives the active step (.on) and its progress
   line (--p) from scroll, and moves the 3D camera to match. */
const STEPS = [
  ["Discovery, simplified", "One conversation maps your workflow, users and goals. You leave with a clear scope, a timeline and an honest estimate. No jargon and no obligation."],
  ["Designed before it is built", "Flows and interfaces you can click through and approve. Every screen is agreed first, so nothing surprising reaches the build."],
  ["Built in the open", "Short sprints with working demos along the way. You see real progress every week on a modern stack, and the code is documented and tested."],
  ["Launched without drama", "Store releases, domains, SSL and hosting, all handled by us. We take it from a finished build to live, fast and secure."],
  ["Supported for the long run", "Monitoring, updates and new features as you grow. The team that built it stays with it long after launch day."],
];

export default function Process() {
  return (
    <section className="proc" id="process" aria-label="How we work">
      <div className="proc-stage">
        <div className="proc-ui">
          <ol className="psteps" id="procSteps">
            {STEPS.map(([title, text], i) => (
              <li key={title} className={i === 0 ? "pstep on" : "pstep"}>
                <span className="pn">{String(i + 1).padStart(2, "0")}</span>
                <div className="pt">
                  <h3>{title}</h3>
                  <div className="pd">
                    <div className="pdin">
                      <span className="pbar"><i /></span>
                      <p>{text}</p>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
