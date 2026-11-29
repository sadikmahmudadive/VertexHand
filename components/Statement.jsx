import SplitHeading from "./SplitHeading";

export default function Statement() {
  return (
    <section className="sec statement">
      <div className="wrap">
        <SplitHeading lines={["Built to last,", "on every screen."]} />
        <p className="lede" data-reveal="">
          Software is a long-term asset. We design it to be fast on day one and easy to extend in year five, then host and support it for as long as you need.
        </p>
        <a className="pill dark" data-reveal="" href="#projects">Explore our projects</a>
      </div>
    </section>
  );
}
