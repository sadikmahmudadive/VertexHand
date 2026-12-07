import { Suspense } from "react";
import { notFound } from "next/navigation";
import DetailPageView from "@/components/DetailPageView";
import HomeSkeleton from "@/components/HomeSkeleton";
import { getServerSiteContent } from "@/lib/serverContent";
import { getIndustryDetail } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const content = await getServerSiteContent();
  const detail = getIndustryDetail(content, slug);
  if (!detail) return { title: "Industry Not Found" };

  return {
    title: `${detail.title} Solutions`,
    description: detail.tagline || detail.description,
    alternates: { canonical: `/industries/${slug}` },
  };
}

async function IndustryPageContent({ slug }) {
  const content = await getServerSiteContent();
  const detail = getIndustryDetail(content, slug);
  if (!detail) notFound();
  return <DetailPageView initialContent={content} detail={detail} />;
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <IndustryPageContent slug={slug} />
    </Suspense>
  );
}
