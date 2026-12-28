import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactRail } from "@/components/contact-rail";
import { NeuralBackground } from "@/components/neural-background";
import { SiteAssistant } from "@/components/site-assistant";
import { NavigationEffects } from "@/components/navigation-effects";
import { businessInfo } from "@/lib/business-info";
import { campus } from "@/lib/campus";
import { SHARE_IMAGE } from "@/lib/page-metadata";
import { expertises } from "@/lib/expertises";
import "./globals.css";

const figtree = localFont({ src: "./fonts/figtree.woff2", weight: "300 900", display: "swap", variable: "--font-figtree" });

export const metadata: Metadata = {
  applicationName: "NEURALIS",
  title: {
    default: "Entreprise digitale au Mali : sites web, applications, IA | NEURALIS",
    template: "%s | NEURALIS",
  },
  description:
    "NEURALIS, entreprise digitale à Bamako : création de sites web, applications mobiles, logiciels, data, agents IA et formation au Mali. Parlons de votre projet.",
  keywords: [
    "NEURALIS",
    "NEURALIS Mali",
    "entreprise digitale Mali",
    "meilleure entreprise informatique Mali",
    "agence web Bamako",
    "création site web Mali",
    "application mobile Mali",
    "application web Bamako",
    "dashboard Mali",
    "entreprise data Mali",
    "agent IA Mali",
    "intelligence artificielle Mali",
    "formation informatique Bamako",
    "logiciel gestion université Mali",
  ],
  metadataBase: new URL(businessInfo.siteUrl),
  authors: [{ name: "NEURALIS", url: businessInfo.siteUrl }],
  creator: "NEURALIS",
  publisher: "NEURALIS",
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [{ url: "/brand/favicon-48.png", sizes: "48x48", type: "image/png" }],
    shortcut: "/brand/favicon-48.png",
    apple: "/brand/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: businessInfo.siteUrl,
  },
  openGraph: {
    title: "NEURALIS - Solutions digitales professionnelles au Mali",
    description:
      "Sites web, applications, plateformes métiers, communication digitale, data, IA et formation pour les organisations au Mali.",
    url: businessInfo.siteUrl,
    siteName: "NEURALIS",
    locale: "fr_ML",
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "NEURALIS - Solutions digitales professionnelles au Mali",
    description:
      "Création de sites web, applications, LMS, ERP, data, IA et formation pour les organisations au Mali.",
    images: [SHARE_IMAGE.url],
  },
  other: {
    "geo.region": "ML-BKO",
    "geo.placename": "Bamako",
    "content-language": "fr-ML",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": `${businessInfo.siteUrl}/#organization`,
  name: businessInfo.name,
  url: businessInfo.siteUrl,
  logo: `${businessInfo.siteUrl}/brand/neuralis-icon-512.png`,
  image: `${businessInfo.siteUrl}/brand/neuralis-icon-512.png`,
  sameAs: [...businessInfo.socials.map((social) => social.href), businessInfo.googleMapsUrl],
  hasMap: businessInfo.googleMapsUrl,
  email: businessInfo.email,
  telephone: businessInfo.phoneInternational,
  priceRange: "$$",
  description:
    "NEURALIS est une entreprise digitale basée à Bamako. Elle accompagne les entreprises, écoles et organisations au Mali : sites web, applications web et mobiles, plateformes métiers, data, agents IA, automatisation et formation. Elle édite NEURALIS Campus, un logiciel de gestion pour les universités.",
  address: {
    "@type": "PostalAddress",
    addressLocality: businessInfo.city,
    addressCountry: businessInfo.countryCode,
  },
  areaServed: [
    { "@type": "Country", name: "Mali" },
    { "@type": "City", name: "Bamako" },
  ],
  knowsAbout: [
    "Création de sites web",
    "Site e-commerce",
    "Développement d’applications web",
    "Développement d’applications mobiles",
    "Plateformes LMS et ERP",
    "Tableaux de bord et Business Intelligence",
    "Analyse de données",
    "Intelligence artificielle",
    "Agents IA et chatbots",
    "Automatisation",
    "Communication digitale",
    "Formation en développement, data et IA",
    "Conseil et audit digital",
  ],
  owns: { "@type": "Product", name: campus.name, url: campus.url, description: campus.metaDescription },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services digitaux NEURALIS",
    itemListElement: expertises.map((expertise) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": `${businessInfo.siteUrl}/services/${expertise.id}#service`,
        name: expertise.h1,
        url: `${businessInfo.siteUrl}/services/${expertise.id}`,
      },
    })),
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: businessInfo.email,
    telephone: businessInfo.phoneInternational,
    contactType: "customer service",
    areaServed: businessInfo.countryCode,
    availableLanguage: ["fr"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`scroll-smooth ${figtree.variable}`}>
      <body id="top" className="theme-dark">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        <NeuralBackground />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", "@id": `${businessInfo.siteUrl}/#website`, url: businessInfo.siteUrl, name: businessInfo.name, inLanguage: "fr", publisher: { "@id": `${businessInfo.siteUrl}/#organization` } }).replace(/</g, "\\u003c") }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Header />
        <NavigationEffects />
        <main id="contenu">{children}</main>
        <ContactRail />
        <SiteAssistant />
        <Footer />
      </body>
    </html>
  );
}
