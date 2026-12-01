import SiteShell from "@/components/SiteShell";
import { getServerSiteContent } from "@/lib/serverContent";

export const dynamic = "force-dynamic";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://vertexhand.com";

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

export default async function Home() {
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
