import { Suspense } from "react";
import SiteShell from "@/components/SiteShell";
import HomeSkeleton from "@/components/HomeSkeleton";
import { getServerSiteContent } from "@/lib/serverContent";

export const dynamic = "force-dynamic";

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
    title,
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

function buildStructuredData(content) {
  const brand = content.meta?.brandName || "VertexHand";
  const desc = content.meta?.description || "";
  const logoPath = content.meta?.logoDark || "/assets/vertexhand-dark.png";
  const logoUrl = logoPath.startsWith("http") ? logoPath : `${SITE_URL}${logoPath}`;

  const services = (content.services?.items || []).map((s) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: s.title,
      description: s.text,
    },
  }));

  const faqEntries = (content.faq?.items || []).map((q) => ({
    "@type": "Question",
    name: q.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: q.answer,
    },
  }));

  const products = (content.projects?.items || []).map((p, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "SoftwareApplication",
      name: p.title,
      applicationCategory: p.catLabel || "BusinessApplication",
      description: p.tagline || p.desc,
      ...(p.url ? { url: p.url } : {}),
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: brand,
        url: SITE_URL,
        logo: logoUrl,
        description: desc,
        email: "hello@vertexhand.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${brand} Software & AI Services`,
          itemListElement: services,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: brand,
        description: desc,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      ...(products.length
        ? [
            {
              "@type": "ItemList",
              name: `${brand} Products & Projects`,
              itemListElement: products,
            },
          ]
        : []),
      ...(faqEntries.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqEntries,
            },
          ]
        : []),
    ],
  };
}

async function HomeContent() {
  const initialContent = await getServerSiteContent();
  const jsonLd = buildStructuredData(initialContent);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteShell initialContent={initialContent} />
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent />
    </Suspense>
  );
}
