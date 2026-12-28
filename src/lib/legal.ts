/**
 * Informations légales de NEURALIS, demandées par la loi malienne n° 2016-012 (articles 16 et 82).
 * Compléter les valeurs vides : chaque ligne n’apparaît sur le site qu’une fois renseignée.
 * Ne rien inscrire qui ne figure pas sur un document officiel.
 */
export const legal: Record<"companyName" | "legalForm" | "registration" | "taxId" | "address" | "publisher" | "apdpReference", string> = {
  /** Raison sociale exacte. */
  companyName: "",
  /** Forme juridique et capital, par exemple « SARL au capital de … FCFA ». */
  legalForm: "",
  /** Numéro RCCM. */
  registration: "",
  /** Numéro d’identification fiscale (NIF). */
  taxId: "",
  /** Adresse du siège social. */
  address: "",
  /** Nom du directeur de la publication. */
  publisher: "",
  /** Numéro du récépissé de déclaration à l’APDP qui couvre ce site. */
  apdpReference: "",
};

/** Durée annoncée dans la politique de confidentialité et sous le formulaire. */
export const messageRetention = "12 mois après notre dernier échange";

export const legalUpdatedAt = "27 décembre 2026";
