import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ExpertiseScene } from "@/components/expertise-scene";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SectionSpy } from "@/components/section-spy";
import { expertises, getExpertise } from "@/lib/expertises";
import { createPageMetadata } from "@/lib/page-metadata";
import { faqSchema, serviceSchema } from "@/lib/structured-data";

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
  const path = `/services/${expertise.id}`;
  const summary = [...expertise.sections.map(section => ({ id: section.id, label: section.navLabel })), { id: "budget", label: "Budget" }, { id: "questions", label: "Questions" }];
  // Les fonds alternent d'une section à l'autre, budget compris.
  const tint = (index: number) => index % 2 === 1 ? "studio-section-tint" : "";
  const count = expertise.sections.length;
  const [lead, ...others] = expertise.sections;

  return <>
    <JsonLd data={[serviceSchema({ name: expertise.h1, description: expertise.metaDescription, path, serviceType: expertise.label }), faqSchema(expertise.faq)]} />
    <PageHero title={expertise.h1} description={expertise.intro} breadcrumbs={<Breadcrumbs crumbs={[{ name: "Accueil", path: "/" }, { name: "Expertises", path: "/services" }, { name: expertise.label, path }]} />} />

    <nav id="sommaire" className="section-nav" aria-label="Sommaire de la page"><SectionSpy navId="sommaire" ids={summary.map(item => item.id)} /><div className="studio-container flex flex-wrap items-center gap-3">{summary.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</div></nav>

    <section id={lead.id} className="studio-section expertise-section ribbon-section ribbon-title-side ribbon-lead scroll-mt-20">
      <div className="studio-container expertise-lead">
        <div>
          <h2 className="studio-heading">{lead.title}</h2>
          <p className="studio-copy mt-5">{lead.text}</p>
          <ul className="check-list mt-8">{lead.points.map(point => <li key={point}><Check aria-hidden /><span>{point}</span></li>)}</ul>
        </div>
        <ExpertiseScene id={expertise.id} alt={expertise.visualAlt} />
        {lead.advice ? <div className="lead-advice"><h3>{lead.advice.title}</h3><p>{lead.advice.text}</p></div> : null}
      </div>
    </section>

    {others.map((section, index) => (
      <section id={section.id} key={section.id} className={`studio-section expertise-section scroll-mt-20 ${tint(index + 1)}`}>
        <div className="studio-container grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="studio-heading">{section.title}</h2>
            <p className="studio-copy mt-5">{section.text}</p>
          </div>
          <div>
            <ul className="check-list">{section.points.map(point => <li key={point}><Check aria-hidden /><span>{point}</span></li>)}</ul>
            {section.advice ? <div className="expertise-advice mt-9"><h3>{section.advice.title}</h3><p>{section.advice.text}</p>
              {section.link ? <Link href={section.link.href} className="studio-link mt-4">{section.link.label} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link> : null}
            </div> : null}
          </div>
        </div>
      </section>
    ))}

    <section id="budget" className={`studio-section expertise-section scroll-mt-20 ${tint(count)}`}><div className="studio-container">
      <h2 className="studio-heading">Ce qui fait varier le budget</h2>
      <div className="mt-9 grid gap-8 md:grid-cols-2 lg:gap-16">{expertise.budget.map(item => <div key={item.title} className="expertise-budget"><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
    </div></section>

    <section id="questions" className="studio-section expertise-section ribbon-section ribbon-title-side scroll-mt-20"><div className="studio-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <h2 className="studio-heading">Vos questions</h2>
      <div className="grid content-start gap-3">{expertise.faq.map(item => <details key={item.question} className="studio-faq"><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </div></section>
  </>;
}
