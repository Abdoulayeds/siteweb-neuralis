import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ButtonLink } from "@/components/button-link";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { campus } from "@/lib/campus";
import { createPageMetadata } from "@/lib/page-metadata";
import { getService } from "@/lib/service-catalog";
import { seoLandingPages, getSeoLandingPage } from "@/lib/seo-landing-pages";
import { faqSchema, serviceSchema } from "@/lib/structured-data";

type PageProps = { params: Promise<{ landing: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return seoLandingPages.map(page => ({ landing: page.slug })); }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { landing } = await params;
  const page = getSeoLandingPage(landing);
  if (!page) return {};
  return createPageMetadata(page.metaTitle, page.metaDescription, `/${page.slug}`, { keywords: page.keywords });
}

export default async function SeoLandingPage({ params }: PageProps) {
  const { landing } = await params;
  const page = getSeoLandingPage(landing);
  if (!page) notFound();
  const service = getService(page.serviceId)!;
  const path = `/${page.slug}`;
  const related = page.related.map(slug => getSeoLandingPage(slug)!);

  return <>
    <JsonLd data={[serviceSchema({ name: page.metaTitle, description: page.metaDescription, path, serviceType: page.title, audience: page.audience }), faqSchema(page.faq)]} />
    <PageHero eyebrow={page.eyebrow} title={page.h1} description={page.intro} secondaryLabel="Découvrir les possibilités" secondaryHref="#possibilites" breadcrumbs={<Breadcrumbs crumbs={[{ name: "Accueil", path: "/" }, { name: "Services", path: "/services" }, { name: page.title, path }]} />} />

    <section id="possibilites" className="studio-section scroll-mt-28"><div className="studio-container grid gap-9 lg:grid-cols-2 lg:items-center lg:gap-16">
      <Image src={service.image} alt={service.imageAlt} width={1200} height={800} className="aspect-[3/2] w-full rounded-3xl object-cover" />
      <div><p className="studio-kicker">Votre objectif</p><h2 className="studio-heading mt-4">Une solution au service de votre activité.</h2><p className="studio-copy mt-5">{page.searchIntent}</p><div className="studio-tags mt-5">{page.audience.map(item => <span key={item}>{item}</span>)}</div>
        <ul className="check-list mt-7">{page.outcomes.map(item => <li key={item}><Check aria-hidden /><span>{item}</span></li>)}</ul>
      </div>
    </div></section>

    <section className="studio-section studio-section-tint"><div className="studio-container grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div><h2 className="studio-subheading">Ce que nous pouvons prévoir</h2><ul className="check-list mt-7">{page.deliverables.map(item => <li key={item}><Check aria-hidden /><span>{item}</span></li>)}</ul></div>
      <div><h2 className="studio-subheading">Un démarrage bien cadré</h2><ol className="step-line mt-7">{page.process.map((item, index) => <li key={item}><span className="method-step">{index + 1}</span><span>{item}</span></li>)}</ol></div>
      <p className="max-w-2xl text-base leading-7 text-slate-600 lg:col-span-2">Les fonctionnalités, les intégrations, le calendrier et les conditions de suivi sont précisés dans votre proposition.</p>
    </div></section>

    {page.guide ? <section className="studio-section"><div className="studio-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
      <div className="lg:sticky lg:top-32 lg:self-start"><h2 className="studio-heading">Pour bien décider.</h2><p className="studio-copy mt-5">Les repères utiles avant de vous lancer.</p></div>
      <div className="guide-list">{page.guide.map(item => <article key={item.title} className="guide-item"><h3>{item.title}</h3>{item.paragraphs.map(text => <p key={text}>{text}</p>)}</article>)}
        {page.slug === "lms-erp-ecoles-mali" ? <Link href={campus.path} className="studio-link">Découvrir {campus.name} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link> : null}
      </div>
    </div></section> : null}

    <section className="studio-section studio-section-alt"><div className="studio-container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="studio-kicker">Avant de commencer</p><h2 className="studio-heading mt-4">Les réponses à vos questions.</h2><Link href={`/services/${service.id}`} className="studio-link mt-6">La fiche expertise complète <ArrowUpRight className="h-4 w-4" aria-hidden /></Link></div><div className="grid content-start gap-3">{page.faq.map(item => <details key={item.question} className="studio-faq"><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>

    <section className="studio-section"><div className="studio-container">
      <h2 className="studio-subheading">À découvrir aussi</h2>
      <ul className="related-list mt-6">{related.map(item => <li key={item.slug}><Link href={`/${item.slug}`}><span className="related-title">{item.title}<ArrowRight aria-hidden /></span><span className="related-text">{item.searchIntent}</span></Link></li>)}</ul>
      <div className="studio-cta mt-16"><div><p className="studio-kicker">NEURALIS · Bamako, Mali</p><h2 className="studio-heading mt-4">Votre prochain projet<br />commence par un échange.</h2><p className="studio-copy mt-4">Expliquez votre besoin. Nous vous aidons à choisir la prochaine étape.</p></div><ButtonLink href="/contact">Parler de mon projet</ButtonLink></div>
    </div></section>
  </>;
}
