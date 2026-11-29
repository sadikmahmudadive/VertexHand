import SplitHeading from "./SplitHeading";

export default function Finale() {
  return (
    <section className="sec finale" id="contact">
      <div className="wrap center">
        <SplitHeading lines={["Have an idea?", "Let's give it shape."]} />
        <p className="lede" data-reveal="">Tell us about your app, website or system. We'll reply with a plan, a timeline and an honest price.</p>
        <div className="cta-row" data-reveal="">
          <a className="pill dark lg" href="mailto:hello@vertexhand.com?subject=New%20project">Start a project</a>
          <a className="pill soft lg" href="#projects">See our work</a>
        </div>
      </div>
    </section>
  );
}
