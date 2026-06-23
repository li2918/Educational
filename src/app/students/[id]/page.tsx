import { students } from "@/lib/mock/data";
import StudentDetailClient from "./StudentDetailClient";

/** Pre-render one static page per student for the static export. */
export function generateStaticParams() {
  return students.map((s) => ({ id: s.id }));
}

export default async function StudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <StudentDetailClient id={id} />;
}
