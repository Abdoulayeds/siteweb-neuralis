import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { ServiceDetail } from "@/components/service-detail";
import { createPageMetadata } from "@/lib/page-metadata";
import { seoLandingPages } from "@/lib/seo-landing-pages";
import { serviceCatalog, getService } from "@/lib/service-catalog";
import { faqSchema, serviceSchema } from "@/lib/structured-data";

export const dynamicParams = false;
export function generateStaticParams() { return serviceCatalog.map(service => ({ service: service.id })); }

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service: id } = await params;
  const service = getService(id);
  if (!service) return {};
  return createPageMetadata(`${service.title} à Bamako`, service.summary, `/services/${id}`);
}

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service: id } = await params;
  const service = getService(id);
  if (!service) notFound();
  const path = `/services/${id}`;
  const localPages = seoLandingPages.filter(page => page.serviceId === id);
  return <section className="studio-section"><div className="studio-container">
    <JsonLd data={[serviceSchema({ name: service.title, description: service.summary, path, serviceType: service.title, audience: service.forWho }), faqSchema(service.faq)]} />
    <Breadcrumbs crumbs={[{ name: "Accueil", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path }]} />
    <p className="studio-kicker mt-9">{service.eyebrow}</p>
    <h1 className="studio-heading mt-4 max-w-4xl">{service.title}</h1>
    <p className="studio-copy mb-10 mt-5 max-w-3xl">{service.summary}</p>
    <div className="studio-panel p-6 md:p-10"><ServiceDetail service={service} standalone /></div>
    <div className="mt-16"><h2 className="studio-subheading">Cette expertise au Mali</h2><ul className="related-list mt-6">{localPages.map(page => <li key={page.slug}><Link href={`/${page.slug}`}><span className="related-title">{page.title}<ArrowRight aria-hidden /></span><span className="related-text">{page.searchIntent}</span></Link></li>)}</ul></div>
    <div className="mt-12"><h2 className="text-2xl font-semibold text-white">À découvrir aussi</h2><div className="studio-tags mt-5">{serviceCatalog.filter(item => item.id !== id && item.category === service.category).map(item => <Link key={item.id} href={`/services/${item.id}`}>{item.title}</Link>)}</div></div>
  </div></section>;
}
