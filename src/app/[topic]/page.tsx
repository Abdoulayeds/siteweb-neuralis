import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExpertiseView } from "@/components/expertise-view";
import { getExpertise } from "@/lib/expertises";
import { createPageMetadata } from "@/lib/page-metadata";
import { getTopic, topicPath, topics } from "@/lib/topics";

type PageProps = { params: Promise<{ topic: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return topics.map(topic => ({ topic: topic.id })); }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const topic = getTopic((await params).topic);
  if (!topic) return {};
  return createPageMetadata(topic.metaTitle, topic.metaDescription, topicPath(topic), { keywords: topic.keywords });
}

export default async function TopicPage({ params }: PageProps) {
  const topic = getTopic((await params).topic);
  if (!topic) notFound();
  const expertise = getExpertise(topic.expertiseId)!;
  return <ExpertiseView content={topic} path={topicPath(topic)} parent={{ name: expertise.label, path: `/services/${expertise.id}` }} budgetTitle={topic.budgetTitle} priceGroup={expertise.group} />;
}
