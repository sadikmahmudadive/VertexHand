export default function Hero() {
  return (
    <header id="hero">
      <span id="top" />
      <div className="hero-copy">
        <h1>
          <span className="ln"><span style={{ "--i": 0 }}>Software,</span></span>
          <span className="ln"><span style={{ "--i": 1 }}>shaped by hand.</span></span>
        </h1>
        <p>Custom apps, websites and business systems — designed, built and hosted by one team.</p>
      </div>
      <a className="cue" href="#process">
        <span>Scroll to discover our process</span>
        <svg viewBox="0 0 120 56" aria-hidden="true"><path d="M2 54 H40 Q58 54 58 36 V22 Q58 4 78 4 H118" /></svg>
      </a>
    </header>
  );
}
