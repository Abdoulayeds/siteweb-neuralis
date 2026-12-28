import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExpertiseView } from "@/components/expertise-view";
import { expertises, getExpertise } from "@/lib/expertises";
import { createPageMetadata } from "@/lib/page-metadata";

type PageProps = { params: Promise<{ service: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return expertises.map(expertise => ({ service: expertise.id })); }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const expertise = getExpertise((await params).service);
  if (!expertise) return {};
  return createPageMetadata(expertise.metaTitle, expertise.metaDescription, `/services/${expertise.id}`, { keywords: expertise.keywords });
}

export default async function ExpertisePage({ params }: PageProps) {
  const expertise = getExpertise((await params).service);
  if (!expertise) notFound();
  return <ExpertiseView content={expertise} path={`/services/${expertise.id}`} priceGroup={expertise.group} />;
}
