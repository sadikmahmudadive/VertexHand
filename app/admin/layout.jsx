import "./admin.css";

export const metadata = {
  title: "Admin Panel — VertexHand",
  description: "Manage every section, project, theme, and asset on VertexHand.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="admin-root">{children}</div>;
}
