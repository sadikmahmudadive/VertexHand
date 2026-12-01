import SiteShell from "@/components/SiteShell";
import { getServerSiteContent } from "@/lib/serverContent";

export const dynamic = "force-dynamic";

export default async function Home() {
  const initialContent = await getServerSiteContent();
  return <SiteShell initialContent={initialContent} />;
}
