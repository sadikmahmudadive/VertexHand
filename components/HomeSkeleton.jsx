/* Instant Skeleton Loading UI matching the Zoho-inspired VertexHand layout.
   Streams immediately on initial page load and route transitions so users never
   see a blank white screen while live Firestore content loads. */

export default function HomeSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading VertexHand">
      {/* Sticky Header Skeleton */}
      <header className="z-nav" aria-hidden="true">
        <div className="container z-nav-inner">
          <div className="z-nav-left">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
              <span className="z-sk" style={{ width: 28, height: 28, borderRadius: 6 }} />
              <span className="z-sk" style={{ width: 108, height: 18 }} />
            </div>
            <div className="z-nav-links">
              {[64, 78, 68, 42, 58, 36].map((w, i) => (
                <span key={i} className="z-sk" style={{ width: w, height: 14 }} />
              ))}
            </div>
          </div>

          <div className="z-nav-right">
            <span className="z-sk z-nav-signin" style={{ width: 44, height: 14 }} />
            <span className="z-sk red" style={{ width: 132, height: 34, borderRadius: 3 }} />
          </div>
        </div>
      </header>

      <main aria-hidden="true">
        {/* Hero + Floating Featured Products Card Skeleton */}
        <section className="z-hero">
          <div className="container z-hero-grid">
            <div>
              <span className="z-sk" style={{ width: "86%", height: 46, marginBottom: 12 }} />
              <span className="z-sk" style={{ width: "74%", height: 46, marginBottom: 12 }} />
              <span className="z-sk" style={{ width: "52%", height: 46 }} />

              <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                <span className="z-sk" style={{ width: "92%", maxWidth: 480, height: 16 }} />
                <span className="z-sk" style={{ width: "78%", maxWidth: 420, height: 16 }} />
              </div>

              <div className="z-hero-actions">
                <span className="z-sk red" style={{ width: 166, height: 42, borderRadius: 3 }} />
                <span className="z-sk" style={{ width: 164, height: 16 }} />
              </div>

              <div className="z-hero-note">
                <span className="z-sk" style={{ width: 140, height: 13 }} />
                <span className="z-sk" style={{ width: 148, height: 13 }} />
                <span className="z-sk" style={{ width: 132, height: 13 }} />
              </div>
            </div>

            <div className="z-featured-card">
              <div className="z-featured-head" style={{ display: "flex", justifyContent: "center" }}>
                <span className="z-sk" style={{ width: 168, height: 12 }} />
              </div>

              <div className="z-featured-grid">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div className="z-app-item" key={i}>
                    <span className="z-sk" style={{ width: 36, height: 36, borderRadius: 6 }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: 7, paddingTop: 2 }}>
                      <span className="z-sk" style={{ width: "72%", height: 15 }} />
                      <span className="z-sk" style={{ width: "95%", height: 11 }} />
                      <span className="z-sk" style={{ width: "68%", height: 11 }} />
                    </div>
                    <span className="z-sk" style={{ width: 10, height: 14, marginTop: 4 }} />
                  </div>
                ))}
              </div>

              <div className="z-featured-foot" style={{ display: "flex", justifyContent: "center" }}>
                <span className="z-sk" style={{ width: 186, height: 13 }} />
              </div>
            </div>
          </div>
        </section>

        {/* Dual Spotlight Cards Skeleton */}
        <section className="z-dual-wrap">
          <div className="container z-dual-grid">
            <div className="z-spot-card blue">
              <span className="z-sk soft" style={{ width: 138, height: 20, marginBottom: 18 }} />
              <span className="z-sk soft" style={{ width: "78%", height: 24, marginBottom: 10 }} />
              <span className="z-sk soft" style={{ width: "58%", height: 24, marginBottom: 18 }} />
              <span className="z-sk soft" style={{ width: "86%", height: 13, marginBottom: 8 }} />
              <span className="z-sk soft" style={{ width: "72%", height: 13, marginBottom: 24 }} />
              <span className="z-sk soft" style={{ width: 150, height: 13 }} />
            </div>

            <div className="z-spot-card lavender">
              <span className="z-sk soft" style={{ width: 138, height: 20, marginBottom: 18 }} />
              <span className="z-sk soft" style={{ width: "80%", height: 24, marginBottom: 10 }} />
              <span className="z-sk soft" style={{ width: "62%", height: 24, marginBottom: 18 }} />
              <span className="z-sk soft" style={{ width: "84%", height: 13, marginBottom: 8 }} />
              <span className="z-sk soft" style={{ width: "70%", height: 13, marginBottom: 24 }} />
              <span className="z-sk soft" style={{ width: 150, height: 13 }} />
            </div>
          </div>
        </section>

        {/* Warm Golden-Yellow Suite Band Skeleton */}
        <section className="z-suite-band">
          <div className="container z-suite-grid">
            <div className="z-suite-left">
              <span className="z-sk gold" style={{ width: 58, height: 58, borderRadius: 8, flex: "none" }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                <span className="z-sk gold" style={{ width: 140, height: 12 }} />
                <span className="z-sk gold" style={{ width: 240, height: 34 }} />
                <span className="z-sk gold" style={{ width: "88%", height: 15 }} />
                <span className="z-sk gold" style={{ width: "76%", height: 15 }} />
                <span className="z-sk red" style={{ width: 168, height: 42, marginTop: 8, borderRadius: 3 }} />
              </div>
            </div>

            <div className="z-suite-right" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <span className="z-sk gold round" style={{ width: 38, height: 38, marginBottom: 6 }} />
              <span className="z-sk gold" style={{ width: "95%", height: 20 }} />
              <span className="z-sk gold" style={{ width: "88%", height: 20 }} />
              <span className="z-sk gold" style={{ width: "64%", height: 20 }} />
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 14 }}>
                <span className="z-sk gold round" style={{ width: 48, height: 48 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                  <span className="z-sk gold" style={{ width: 156, height: 14 }} />
                  <span className="z-sk gold" style={{ width: 210, height: 12 }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
