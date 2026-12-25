import type { MetadataRoute } from "next";
import { businessInfo } from "@/lib/business-info";
import { campus, campusScreens } from "@/lib/campus";
import { seoLandingPages } from "@/lib/seo-landing-pages";
import { getService, serviceCatalog } from "@/lib/service-catalog";

export const dynamic = "force-static";

/** Date de la dernière modification réelle du contenu : à changer à chaque mise à jour importante. */
const lastModified = new Date("2026-12-25");
const absolute = (path: string) => `${businessInfo.siteUrl}${path}`;

const routes: { path: string; priority: number; images?: string[] }[] = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: campus.path, priority: 0.9, images: campusScreens.map((screen) => screen.image) },
  ...seoLandingPages.map((page) => ({ path: `/${page.slug}`, priority: 0.9, images: [getService(page.serviceId)!.image] })),
  ...serviceCatalog.map((service) => ({ path: `/services/${service.id}`, priority: 0.8, images: [service.image] })),
  ...["/solutions", "/offres", "/projets", "/portfolio", "/a-propos", "/contact"].map((path) => ({ path, priority: 0.7 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: absolute(route.path),
    lastModified,
    changeFrequency: "monthly",
    priority: route.priority,
    images: route.images?.map(absolute),
  }));
}
