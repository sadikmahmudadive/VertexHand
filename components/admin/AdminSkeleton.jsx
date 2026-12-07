/* Skeleton loaders for the VertexHand Admin Portal (auth check, route transition, and live Firestore load). */

export function AdminAuthSkeleton() {
  return (
    <div className="adm-auth-wrap" role="status" aria-busy="true" aria-label="Loading admin portal">
      <div className="adm-auth-card" aria-hidden="true">
        <div className="adm-auth-brand">
          <span className="adm-sk" style={{ width: 34, height: 34, borderRadius: 8 }} />
          <span className="adm-sk" style={{ width: 148, height: 15 }} />
        </div>
        <span className="adm-sk" style={{ width: "78%", height: 28, marginBottom: 10 }} />
        <span className="adm-sk" style={{ width: "92%", height: 14, marginBottom: 6 }} />
        <span className="adm-sk" style={{ width: "68%", height: 14 }} />

        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <span className="adm-sk" style={{ width: 88, height: 12, marginBottom: 8 }} />
            <span className="adm-sk" style={{ width: "100%", height: 42 }} />
          </div>
          <div>
            <span className="adm-sk" style={{ width: 72, height: 12, marginBottom: 8 }} />
            <span className="adm-sk" style={{ width: "100%", height: 42 }} />
          </div>
          <span className="adm-sk" style={{ width: "100%", height: 44, marginTop: 4 }} />
        </div>
      </div>
    </div>
  );
}

export function AdminContentSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading workspace content"
      style={{ display: "flex", flexDirection: "column", gap: 18 }}
    >
      <div className="adm-sk-grid" aria-hidden="true">
        {Array.from({ length: 3 }).map((_, i) => (
          <div className="adm-card" key={i} style={{ padding: 20 }}>
            <span className="adm-sk" style={{ width: 110, height: 12, marginBottom: 14 }} />
            <span className="adm-sk" style={{ width: 84, height: 28, marginBottom: 10 }} />
            <span className="adm-sk" style={{ width: "75%", height: 12 }} />
          </div>
        ))}
      </div>

      <div className="adm-card" aria-hidden="true" style={{ padding: 22 }}>
        <span className="adm-sk" style={{ width: 180, height: 18, marginBottom: 18 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                padding: "10px 0",
                borderBottom: i < 4 ? "1px solid var(--adm-border)" : "none",
              }}
            >
              <span className="adm-sk" style={{ width: `${32 + (i % 3) * 14}%`, height: 14 }} />
              <span className="adm-sk" style={{ width: 78, height: 24 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminShellSkeleton() {
  return (
    <div className="adm-shell" role="status" aria-busy="true" aria-label="Loading admin workspace">
      <aside className="adm-sidebar" aria-hidden="true" style={{ padding: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <span className="adm-sk" style={{ width: 28, height: 28, borderRadius: 6 }} />
          <span className="adm-sk" style={{ width: 120, height: 15 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="adm-sk"
              style={{ width: `${65 + (i % 4) * 8}%`, height: 30, opacity: i === 0 ? 1 : 0.72 }}
            />
          ))}
        </div>
      </aside>

      <div className="adm-main">
        <header className="adm-topbar" aria-hidden="true">
          <span className="adm-sk" style={{ width: 150, height: 20 }} />
          <div style={{ display: "flex", gap: 10 }}>
            <span className="adm-sk" style={{ width: 112, height: 34 }} />
            <span className="adm-sk" style={{ width: 126, height: 34 }} />
          </div>
        </header>
        <div className="adm-content">
          <AdminContentSkeleton />
        </div>
      </div>
    </div>
  );
}
