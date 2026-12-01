import "./globals.css";
import { getServerSiteContent } from "@/lib/serverContent";

export async function generateMetadata() {
  const content = await getServerSiteContent();
  const meta = content.meta || {};
  const icon = meta.favicon || meta.logoDark || "/assets/vertexhand-dark.png";

  return {
    title: meta.title || "VertexHand — Custom Software, Shaped by Hand",
    description:
      meta.description ||
      "VertexHand builds custom Android & iOS apps, websites, e-commerce, ERP, CRM, POS, HRM and management systems, IoT & embedded solutions — plus hosting and domains.",
    icons: { icon, apple: icon },
  };
}

export async function generateViewport() {
  const content = await getServerSiteContent();
  return {
    themeColor: content.meta?.themeColor || content.theme?.bg || "#111419",
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
