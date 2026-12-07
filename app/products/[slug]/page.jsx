import { Suspense } from "react";
import { notFound } from "next/navigation";
import DetailPageView from "@/components/DetailPageView";
import HomeSkeleton from "@/components/HomeSkeleton";
import { getServerSiteContent } from "@/lib/serverContent";
import { getProductDetail } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const content = await getServerSiteContent();
  const detail = getProductDetail(content, slug);
  if (!detail) return { title: "Product Not Found" };

  return {
    title: detail.title,
    description: detail.tagline || detail.description,
    alternates: { canonical: `/products/${slug}` },
  };
}

async function ProductPageContent({ slug }) {
  const content = await getServerSiteContent();
  const detail = getProductDetail(content, slug);
  if (!detail) notFound();
  return <DetailPageView initialContent={content} detail={detail} />;
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <ProductPageContent slug={slug} />
    </Suspense>
  );
}
