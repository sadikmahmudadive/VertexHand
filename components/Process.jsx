/* Pinned process. lib/scene.js drives the active step (.on) and its progress
   line (--p) from scroll, and moves the 3D camera to match. */
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

export default function Process({ data = DEFAULT_CONTENT.process }) {
  if (data?.visible === false) return null;
  const steps = Array.isArray(data?.steps) && data.steps.length
    ? data.steps
    : DEFAULT_CONTENT.process.steps;

  return (
    <section className="proc" id="process" aria-label={data?.ariaLabel || "How we work"}>
      <div className="proc-stage">
        <div className="proc-ui">
          <ol className="psteps" id="procSteps">
            {steps.map((step, i) => (
              <li key={`${step.title}-${i}`} className={i === 0 ? "pstep on" : "pstep"}>
                <span className="pn">{String(i + 1).padStart(2, "0")}</span>
                <div className="pt">
                  <h3>{step.title}</h3>
                  <div className="pd">
                    <div className="pdin">
                      <span className="pbar"><i /></span>
                      <p>{step.text}</p>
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
