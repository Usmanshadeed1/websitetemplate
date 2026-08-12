import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLeadBySlug } from "@/lib/store";
import { PreviewTemplate } from "@/components/PreviewTemplate";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const lead = await getLeadBySlug(slug);
  return { title: lead ? `${lead.title} — Website Preview` : "Preview not found" };
}

export default async function SitePreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lead = await getLeadBySlug(slug);

  if (!lead) notFound();

  return <PreviewTemplate lead={lead} />;
}
