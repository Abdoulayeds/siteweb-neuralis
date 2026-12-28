import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { businessInfo } from "@/lib/business-info";
import { messageRetention } from "@/lib/legal";
import { createPageMetadata } from "@/lib/page-metadata";

const web3FormsAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

export const metadata = createPageMetadata("Contact et devis pour votre projet digital à Bamako", "Contactez NEURALIS à Bamako par téléphone, e-mail ou WhatsApp pour votre site web, application, plateforme, data ou IA. Parlons de votre projet au Mali.", "/contact");

const channels = [
  { label: "WhatsApp", value: businessInfo.phoneDisplay, href: businessInfo.whatsappUrl, external: true },
  { label: "Téléphone", value: businessInfo.phoneDisplay, href: `tel:${businessInfo.phoneInternational}` },
  { label: "E-mail", value: businessInfo.email, href: `mailto:${businessInfo.email}` },
  { label: `${businessInfo.city}, ${businessInfo.country}`, value: "Voir notre fiche Google", href: businessInfo.googleMapsUrl, external: true },
];

function ContactForm() {
  return (
    <form action="https://api.web3forms.com/submit" method="POST" className="contact-card">
      <input type="hidden" name="access_key" value={web3FormsAccessKey} />
      <input type="hidden" name="subject" value="Nouvelle demande de devis NEURALIS" />
      <input type="hidden" name="from_name" value="Site web NEURALIS" />
      <input type="hidden" name="redirect" value="https://neuralis-mali.com/merci" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <h2>Votre demande</h2>
      <label>Nom<input name="name" autoComplete="name" maxLength={120} required /></label>
      <label>Téléphone ou WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="+223" maxLength={40} required /></label>
      <label><span>E-mail <small>(facultatif)</small></span><input name="email" type="email" autoComplete="email" maxLength={160} /></label>
      <label>Votre besoin<textarea name="message" rows={5} maxLength={4000} placeholder="Votre activité, ce que vous voulez améliorer et votre délai, si vous en avez un." required /></label>
      <button type="submit">Envoyer ma demande</button>
      <p>Vos coordonnées servent seulement à vous répondre. Elles nous parviennent par le service Web3Forms et sont conservées {messageRetention}. Vous pouvez demander à les consulter, les corriger ou les supprimer. <Link href="/confidentialite">Confidentialité</Link></p>
    </form>
  );
}

/** Affiché quand la clé du formulaire n'est pas configurée, par exemple en local. */
function ContactFallback() {
  return (
    <div className="contact-card">
      <h2>Votre demande</h2>
      <p>Écrivez-nous par e-mail ou sur WhatsApp. Pour préparer notre échange, indiquez simplement votre activité, le besoin à résoudre et votre délai, si vous en avez un.</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${businessInfo.email}?subject=Mon%20projet%20digital%20NEURALIS`}>Écrire par e-mail</ButtonLink>
        <ButtonLink href={businessInfo.whatsappUrl} variant="ghost" whatsapp>Échanger sur WhatsApp</ButtonLink>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return <>
    <PageHero eyebrow="Contact" title="Parlons de votre projet." description="Décrivez votre besoin avec vos mots, ou écrivez-nous directement sur WhatsApp." primaryLabel={null} />
    <section id="formulaire" className="studio-section expertise-section ribbon-section scroll-mt-20"><div className="studio-container contact-grid">
      {web3FormsAccessKey ? <ContactForm /> : <ContactFallback />}
      <div className="contact-card">
        <h2>Contact direct</h2>
        <ul className="contact-channels">{channels.map((channel) => <li key={channel.label}><a href={channel.href} {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}><small>{channel.label}</small> {channel.value}</a></li>)}</ul>
      </div>
    </div></section>
  </>;
}
