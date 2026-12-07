import { Suspense } from "react";
import { notFound } from "next/navigation";
import DetailPageView from "@/components/DetailPageView";
import HomeSkeleton from "@/components/HomeSkeleton";
import { getServerSiteContent } from "@/lib/serverContent";
import { getLabsDetail } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const content = await getServerSiteContent();
  const detail = getLabsDetail(content, slug);
  if (!detail) return { title: "Labs Resource Not Found" };

  return {
    title: detail.title,
    description: detail.tagline || detail.description,
    alternates: { canonical: `/labs/${slug}` },
  };
}

async function LabsPageContent({ slug }) {
  const content = await getServerSiteContent();
  const detail = getLabsDetail(content, slug);
  if (!detail) notFound();
  return <DetailPageView initialContent={content} detail={detail} />;
}

export default async function LabsDetailPage({ params }) {
  const { slug } = await params;
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <LabsPageContent slug={slug} />
    </Suspense>
  );
}
