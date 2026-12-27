import type { MetadataRoute } from "next";
import { businessInfo } from "@/lib/business-info";
import { campus, campusScreens } from "@/lib/campus";
import { expertises } from "@/lib/expertises";
import { projectPages } from "@/lib/projects";
import { topicPath, topics } from "@/lib/topics";

export const dynamic = "force-static";

/** Date de la dernière modification réelle du contenu : à changer à chaque mise à jour importante. */
const lastModified = new Date("2026-12-27");
const absolute = (path: string) => `${businessInfo.siteUrl}${path}`;

const routes: { path: string; priority: number; images?: string[] }[] = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: campus.path, priority: 0.9, images: campusScreens.map((screen) => screen.image) },
  ...expertises.map((expertise) => ({ path: `/services/${expertise.id}`, priority: 0.9, images: expertise.photo ? [expertise.photo] : undefined })),
  ...topics.map((topic) => ({ path: topicPath(topic), priority: 0.9 })),
  { path: "/tarifs", priority: 0.9 },
  ...projectPages.map((project) => ({ path: project.path, priority: 0.8, images: [project.image] })),
  ...["/solutions", "/projets", "/a-propos", "/contact"].map((path) => ({ path, priority: 0.7 })),
  ...["/mentions-legales", "/confidentialite"].map((path) => ({ path, priority: 0.2 })),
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
