/**
 * Informations légales de l'éditeur du site (loi LCEN, art. 6 III).
 * Liste des mentions : https://entreprendre.service-public.gouv.fr/vosdroits/F37351
 *
 * Informations fournies le 20/12/2026 (micro-entreprise, pas de TVA).
 * Un champ à `null` s'affiche « [À COMPLÉTER] » ; ne pas le remplir au hasard.
 */
export const editeur = {
  /**
   * Entreprise individuelle / micro-entreprise : « Prénom Nom, entrepreneur individuel (EI) ».
   * Société : dénomination sociale.
   */
  identite: "Manon Thimonier, entrepreneure individuelle (EI)" as string | null,
  /** Société uniquement : forme juridique et capital (ex. « SARL au capital de … € »). Laisser `null` sinon. */
  formeEtCapital: null as string | null,
  /** Adresse du siège ou de domiciliation. */
  adresse: "6 impasse du 11 Novembre 1918, 69540 Irigny" as string | null,
  /** Numéro d'immatriculation : RNE pour une activité artisanale (et/ou RCS). */
  immatriculation: "SIREN 928 099 621 – Registre national des entreprises (RNE)" as string | null,
  /** Numéro de TVA intracommunautaire, si l'entreprise y est assujettie. */
  numeroTva: null as string | null, // micro-entreprise non assujettie à la TVA
  /** Directeur ou directrice de la publication (prénom et nom). */
  directeurPublication: "Manon Thimonier" as string | null,
};

/** Hébergeur du site (informations publiques de Cloudflare, vérifiées le 20/12/2026). */
export const hebergeur = {
  nom: "Cloudflare, Inc.",
  adresse: "101 Townsend Street, San Francisco, CA 94107, États-Unis",
  telephone: "+1 888 993 5273",
  site: "https://www.cloudflare.com",
};

/** Date de dernière mise à jour des pages légales. */
export const derniereMiseAJour = "20 décembre 2026";
