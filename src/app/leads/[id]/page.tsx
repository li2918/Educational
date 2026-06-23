import { leads } from "@/lib/mock/data";
import LeadDetailClient from "./LeadDetailClient";

/** Pre-render one static page per lead for the static export. */
export function generateStaticParams() {
  return leads.map((l) => ({ id: l.id }));
}

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <LeadDetailClient id={id} />;
}
