/**
 * Informations légales de l'éditeur du site (loi LCEN, art. 6 III).
 * Liste des mentions : https://entreprendre.service-public.gouv.fr/vosdroits/F37351
 *
 * Les champs à `null` n'ont pas encore été fournis par Nini : ne pas les remplir au hasard.
 * Ils s'affichent « [À COMPLÉTER] » sur la page. Le site ne doit pas être ouvert au public
 * (SITE_OUVERT) tant qu'ils ne sont pas renseignés.
 */
export const editeur = {
  /**
   * Entreprise individuelle / micro-entreprise : « Prénom Nom, entrepreneur individuel (EI) ».
   * Société : dénomination sociale.
   */
  identite: null as string | null,
  /** Société uniquement : forme juridique et capital (ex. « SARL au capital de … € »). Laisser `null` sinon. */
  formeEtCapital: null as string | null,
  /** Adresse du siège ou de domiciliation. */
  adresse: null as string | null,
  /** Numéro d'immatriculation : RNE pour une activité artisanale (et/ou RCS). */
  immatriculation: null as string | null,
  /** Numéro de TVA intracommunautaire, si l'entreprise y est assujettie. */
  numeroTva: null as string | null,
  /** Directeur ou directrice de la publication (prénom et nom). */
  directeurPublication: null as string | null,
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
