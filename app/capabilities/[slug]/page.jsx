import { Suspense } from "react";
import { notFound } from "next/navigation";
import DetailPageView from "@/components/DetailPageView";
import HomeSkeleton from "@/components/HomeSkeleton";
import { getServerSiteContent } from "@/lib/serverContent";
import { getCapabilityDetail } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const content = await getServerSiteContent();
  const detail = getCapabilityDetail(content, slug);
  if (!detail) return { title: "Capability Not Found" };

  return {
    title: detail.title,
    description: detail.tagline || detail.description,
    alternates: { canonical: `/capabilities/${slug}` },
  };
}

async function CapabilityPageContent({ slug }) {
  const content = await getServerSiteContent();
  const detail = getCapabilityDetail(content, slug);
  if (!detail) notFound();
  return <DetailPageView initialContent={content} detail={detail} />;
}

export default async function CapabilityDetailPage({ params }) {
  const { slug } = await params;
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <CapabilityPageContent slug={slug} />
    </Suspense>
  );
}
