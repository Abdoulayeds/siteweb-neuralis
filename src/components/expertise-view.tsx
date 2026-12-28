import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { ExpertiseContent } from "@/lib/expertises";
import { faqSchema, serviceSchema, type Crumb } from "@/lib/structured-data";
import { Breadcrumbs } from "./breadcrumbs";
import { ExpertiseScene } from "./expertise-scene";
import { JsonLd } from "./json-ld";
import { PageHero } from "./page-hero";
import { SectionSpy } from "./section-spy";

type ExpertiseViewProps = {
  content: ExpertiseContent;
  path: string;
  /** Page Expertise dont dépend un sujet. */
  parent?: Crumb;
  budgetTitle?: string;
  /** Partie de la page Tarifs à ouvrir. */
  priceGroup: string;
};

/** Mise en page commune aux Expertises et aux pages de sujet : même thème, même ordre de lecture. */
export function ExpertiseView({ content, path, parent, budgetTitle = "Ce qui fait varier le budget", priceGroup }: ExpertiseViewProps) {
  const summary = [...content.sections.map(section => ({ id: section.id, label: section.navLabel })), { id: "budget", label: "Budget" }, { id: "questions", label: "Questions" }];
  // Les fonds alternent d'une section à l'autre, budget compris.
  const tint = (index: number) => index % 2 === 1 ? "studio-section-tint" : "";
  const count = content.sections.length;
  const [lead, ...others] = content.sections;

  return <>
    <JsonLd data={[serviceSchema({ name: content.h1, description: content.metaDescription, path, serviceType: content.label }), faqSchema(content.faq)]} />
    <PageHero title={content.h1} description={content.intro} breadcrumbs={<Breadcrumbs crumbs={[{ name: "Accueil", path: "/" }, { name: "Expertises", path: "/services" }, ...(parent ? [parent] : []), { name: content.label, path }]} />} />

    <nav id="sommaire" className="section-nav" aria-label="Sommaire de la page"><SectionSpy navId="sommaire" ids={summary.map(item => item.id)} /><div className="studio-container flex flex-wrap items-center gap-3">{summary.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</div></nav>

    <section id={lead.id} className="studio-section expertise-section ribbon-section ribbon-title-side ribbon-lead scroll-mt-20">
      <div className="studio-container expertise-lead">
        <div>
          <h2 className="studio-heading">{lead.title}</h2>
          <p className="studio-copy mt-5">{lead.text}</p>
          <ul className="check-list mt-8">{lead.points.map(point => <li key={point}><Check aria-hidden /><span>{point}</span></li>)}</ul>
        </div>
        <ExpertiseScene id={content.id} alt={content.visualAlt} />
        {lead.advice ? <div className="lead-advice"><h3>{lead.advice.title}</h3><div><p>{lead.advice.text}</p>
          {lead.link ? <Link href={lead.link.href} className="studio-link mt-3">{lead.link.label} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link> : null}
        </div></div> : null}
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
      <h2 className="studio-heading">{budgetTitle}</h2>
      <div className="mt-9 grid gap-8 md:grid-cols-2 lg:gap-16">{content.budget.map(item => <div key={item.title} className="expertise-budget"><h3>{item.title}</h3><p>{item.text}</p></div>)}</div>
      <Link href={`/tarifs#${priceGroup}`} className="studio-link mt-9">Voir nos tarifs <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
    </div></section>

    <section id="questions" className="studio-section expertise-section ribbon-section ribbon-title-side scroll-mt-20"><div className="studio-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <h2 className="studio-heading">Vos questions</h2>
      <div className="grid content-start gap-3">{content.faq.map(item => <details key={item.question} className="studio-faq"><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </div></section>
  </>;
}
