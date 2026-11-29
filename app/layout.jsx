import "./globals.css";

export const metadata = {
  title: "VertexHand — Custom Software, Shaped by Hand",
  description:
    "VertexHand builds custom Android & iOS apps, websites, e-commerce, ERP, CRM, POS, HRM and management systems, IoT & embedded solutions — plus hosting and domains.",
  icons: { icon: "/assets/vertexhand-dark.png", apple: "/assets/vertexhand-dark.png" },
};

export const viewport = { themeColor: "#d8e3ef" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:wght@400..700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
