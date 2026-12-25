import { businessInfo } from "./business-info.ts";

export const ORGANIZATION_ID = `${businessInfo.siteUrl}/#organization`;

export type Crumb = { name: string; path: string };
type Question = { question: string; answer: string };

const absolute = (path: string) => (path === "/" ? businessInfo.siteUrl : `${businessInfo.siteUrl}${path}`);

export function serviceSchema(input: { name: string; description: string; path: string; serviceType: string; audience?: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absolute(input.path)}#service`,
    name: input.name,
    description: input.description,
    url: absolute(input.path),
    serviceType: input.serviceType,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: [{ "@type": "Country", name: "Mali" }, { "@type": "City", name: "Bamako" }],
    ...(input.audience ? { audience: input.audience.map((audienceType) => ({ "@type": "Audience", audienceType })) } : {}),
  };
}

export function faqSchema(questions: readonly Question[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  };
}

export function breadcrumbSchema(crumbs: readonly Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: absolute(crumb.path) })),
  };
}
