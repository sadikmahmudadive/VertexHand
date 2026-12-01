import "./globals.css";
import { getServerSiteContent } from "@/lib/serverContent";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vertexhand.com";

export async function generateMetadata() {
  const content = await getServerSiteContent();
  const meta = content.meta || {};
  const title = meta.title || "VertexHand — Engineering what's next";
  const description =
    meta.description ||
    "VertexHand builds intelligent software, connected SaaS products (FBecommerce, VertexHand HRM, PetMaya), custom ERP/CRM/POS systems and AI-powered business automation.";
  const brand = meta.brandName || "VertexHand";
  const icon = meta.favicon || meta.logoDark || "/assets/vertexhand-dark.png";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s | ${brand}`,
    },
    description,
    keywords: [
      "VertexHand",
      "custom software development",
      "SaaS development",
      "ERP software Bangladesh",
      "HRM software",
      "FBecommerce",
      "PetMaya",
      "AI workflow automation",
      "Next.js agency",
      "Flutter mobile app development",
      "CRM POS development",
      "Dhaka software company",
    ],
    authors: [{ name: brand, url: SITE_URL }],
    creator: brand,
    publisher: brand,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: SITE_URL,
      siteName: brand,
      title,
      description,
      images: [
        {
          url: "/assets/projects/pet-maya.webp",
          width: 1200,
          height: 630,
          alt: `${brand} — Intelligent Software & SaaS Engineering`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/assets/projects/pet-maya.webp"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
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
