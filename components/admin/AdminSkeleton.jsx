/* Skeleton loaders for the warm tactile VertexHand Admin CMS. */

export function AdminAuthSkeleton() {
  return (
    <div className="adm-auth-wrap" role="status" aria-busy="true" aria-label="Loading admin portal">
      <div className="adm-auth-card" aria-hidden="true">
        <div className="adm-auth-brand">
          <span className="adm-sk" style={{ width: 42, height: 42, borderRadius: 13 }} />
          <span className="adm-sk" style={{ width: 136, height: 16 }} />
        </div>
        <span className="adm-sk" style={{ width: "68%", height: 28, marginBottom: 10 }} />
        <span className="adm-sk" style={{ width: "92%", height: 14, marginBottom: 6 }} />
        <span className="adm-sk" style={{ width: "66%", height: 14 }} />

        <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <span className="adm-sk" style={{ width: 88, height: 12, marginBottom: 8 }} />
            <span className="adm-sk" style={{ width: "100%", height: 42 }} />
          </div>
          <div>
            <span className="adm-sk" style={{ width: 72, height: 12, marginBottom: 8 }} />
            <span className="adm-sk" style={{ width: "100%", height: 42 }} />
          </div>
          <span className="adm-sk" style={{ width: "100%", height: 44, borderRadius: 999, marginTop: 4 }} />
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
      className="adm-stack"
    >
      <div className="adm-sk-grid" aria-hidden="true">
        <div className="adm-card" style={{ height: 220, padding: 24 }}>
          <span className="adm-sk" style={{ width: 140, height: 16, marginBottom: 24 }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, alignItems: "end", height: 130 }}>
            <span className="adm-sk" style={{ height: 64 }} />
            <span className="adm-sk" style={{ height: 48 }} />
            <span className="adm-sk" style={{ height: 112 }} />
            <span className="adm-sk" style={{ height: 92 }} />
          </div>
        </div>
        <div className="adm-card" style={{ height: 220, padding: 24 }}>
          <span className="adm-sk" style={{ width: 120, height: 16, marginBottom: 24 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span className="adm-sk" style={{ width: "52%", height: 14 }} />
            <span className="adm-sk" style={{ width: "44%", height: 14 }} />
            <span className="adm-sk" style={{ width: "48%", height: 14 }} />
          </div>
        </div>
      </div>

      <div className="adm-card" aria-hidden="true" style={{ height: 150, padding: 24 }}>
        <span className="adm-sk" style={{ width: 190, height: 18, marginBottom: 14 }} />
        <span className="adm-sk" style={{ width: "62%", height: 14, marginBottom: 20 }} />
        <div style={{ display: "flex", gap: 12 }}>
          <span className="adm-sk" style={{ width: 140, height: 44, borderRadius: 14 }} />
          <span className="adm-sk" style={{ width: 140, height: 44, borderRadius: 14 }} />
          <span className="adm-sk" style={{ width: 140, height: 44, borderRadius: 14 }} />
        </div>
      </div>
    </div>
  );
}

export function AdminShellSkeleton() {
  return (
    <div className="adm-shell" role="status" aria-busy="true" aria-label="Loading admin workspace">
      <aside className="adm-rail" aria-hidden="true">
        <span className="adm-sk" style={{ width: 44, height: 44, borderRadius: 14, marginBottom: 12 }} />
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="adm-sk" style={{ width: 42, height: 42, borderRadius: 14 }} />
        ))}
      </aside>

      <div className="adm-main">
        <header className="adm-topbar" aria-hidden="true">
          <span className="adm-sk" style={{ width: 160, height: 20, borderRadius: 999 }} />
          <div style={{ display: "flex", gap: 10 }}>
            <span className="adm-sk" style={{ width: 180, height: 34, borderRadius: 999 }} />
            <span className="adm-sk" style={{ width: 130, height: 34, borderRadius: 999 }} />
          </div>
        </header>
        <div className="adm-content">
          <AdminContentSkeleton />
        </div>
      </div>
    </div>
  );
}
