import "./globals.css";
import { DEFAULT_CONTENT } from "@/lib/defaultContent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vertexhand.com";
const defaultMeta = DEFAULT_CONTENT.meta || {};
const defaultBrand = defaultMeta.brandName || "VertexHand";
const defaultTitle = defaultMeta.title || "VertexHand — Engineering what's next";
const defaultDesc =
  defaultMeta.description ||
  "VertexHand builds intelligent software, connected SaaS products (FBecommerce, VertexHand HRM, PetMaya), custom ERP/CRM/POS systems and AI-powered business automation.";
const defaultIcon = defaultMeta.favicon || defaultMeta.logoDark || "/assets/vertexhand-dark.png";

/* Static fallback metadata in RootLayout so the root layout never blocks streaming
   of `app/loading.jsx` Skeleton UI. Dynamic CMS metadata overrides this on `app/page.jsx`. */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${defaultBrand}`,
  },
  description: defaultDesc,
  icons: { icon: defaultIcon, apple: defaultIcon },
};

export const viewport = {
  themeColor: defaultMeta.themeColor || "#f8f9fb",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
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
