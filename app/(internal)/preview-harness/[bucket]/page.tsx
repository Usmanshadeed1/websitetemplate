import { notFound } from "next/navigation";
import { SKIN_BUCKETS, type SkinBucket } from "@/lib/categories";
import { PreviewTemplate } from "@/components/PreviewTemplate";
import { FIXTURES } from "../fixtures";

export function generateStaticParams() {
  return SKIN_BUCKETS.map((bucket) => ({ bucket }));
}

export default async function HarnessBucketPage({ params }: { params: Promise<{ bucket: string }> }) {
  const { bucket } = await params;
  if (!SKIN_BUCKETS.includes(bucket as SkinBucket)) notFound();

  const lead = FIXTURES[bucket as SkinBucket];
  return <PreviewTemplate lead={lead} />;
}
