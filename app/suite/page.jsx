import { Suspense } from "react";
import DetailPageView from "@/components/DetailPageView";
import HomeSkeleton from "@/components/HomeSkeleton";
import { getServerSiteContent } from "@/lib/serverContent";
import { getSuiteDetail } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const content = await getServerSiteContent();
  const detail = getSuiteDetail(content);
  return {
    title: detail.title,
    description: detail.description,
    alternates: { canonical: "/suite" },
  };
}

async function SuitePageContent() {
  const content = await getServerSiteContent();
  const detail = getSuiteDetail(content);
  return <DetailPageView initialContent={content} detail={detail} />;
}

export default function SuitePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <SuitePageContent />
    </Suspense>
  );
}
