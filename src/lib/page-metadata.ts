import type { Metadata } from "next";
import { businessInfo } from "./business-info.ts";

export const SHARE_IMAGE = { url: "/partage-neuralis.png", width: 1200, height: 630, alt: "NEURALIS, solutions digitales à Bamako, Mali", type: "image/png" };

type PageMetadataOptions = { keywords?: string[]; image?: typeof SHARE_IMAGE };

export function createPageMetadata(title: string, description: string, path: string, options: PageMetadataOptions = {}): Metadata {
  const image = options.image ?? SHARE_IMAGE;
  return {
    title,
    description,
    keywords: options.keywords,
    alternates: { canonical: path },
    openGraph: { title: `${title} | NEURALIS`, description, url: path, siteName: businessInfo.name, locale: "fr_ML", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title: `${title} | NEURALIS`, description, images: [image.url] },
  };
}
