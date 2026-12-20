/**
 * Schéma des contenus du site.
 *
 * Tous les contenus modifiables (coordonnées, catégories, produits, annonces)
 * sont décrits ici et renseignés dans `src/data/`. Une valeur `null` signifie
 * « information pas encore fournie » : l'interface l'affiche comme provisoire
 * au lieu d'inventer une donnée.
 */

/** Marqueur des contenus provisoires, à remplacer par les vraies informations. */
export const A_COMPLETER = "[À COMPLÉTER]";

export type Disponibilite = "disponible" | "hors-saison";

/** Les 14 allergènes à déclaration obligatoire (règlement UE n° 1169/2011). */
export type Allergene =
  | "gluten"
  | "crustaces"
  | "oeufs"
  | "poissons"
  | "arachides"
  | "soja"
  | "lait"
  | "fruits-a-coque"
  | "celeri"
  | "moutarde"
  | "sesame"
  | "sulfites"
  | "lupin"
  | "mollusques";

export interface Conditionnement {
  /** Ex. « Boîte de 12 », « Pot de 250 g ». */
  libelle: string;
  /** Prix indicatif en euros TTC, `null` tant que non communiqué. */
  prix: number | null;
}

/** Référence à une image source déposée dans `images/sources/`. */
export interface ImageRef {
  /** Chemin relatif à `images/sources/`, ex. `produits/orangettes.jpg`. */
  fichier: string;
  /** Texte alternatif décrivant l'image (accessibilité). */
  alt: string;
}

export interface Categorie {
  slug: string;
  nom: string;
  description: string | null;
  /** Permet de masquer une catégorie tant qu'elle n'a pas de contenu. */
  visible: boolean;
  ordre: number;
}

export interface Produit {
  slug: string;
  nom: string;
  /** Slug de la catégorie de rattachement. */
  categorie: string;
  description: string | null;
  conditionnements: Conditionnement[];
  /** `null` = allergènes non encore renseignés (ne pas afficher « aucun »). */
  allergenes: Allergene[] | null;
  disponibilite: Disponibilite;
  image: ImageRef | null;
  /** Mis en avant sur la page d'accueil. */
  misEnAvant: boolean;
}

export interface Annonce {
  /** Affichée uniquement si `active` est vrai et que la date du build est dans la période. */
  active: boolean;
  message: string;
  /** Dates au format AAAA-MM-JJ, incluses. */
  debut: string | null;
  fin: string | null;
}

export interface CreneauHoraire {
  jours: string;
  heures: string;
}

export interface Contact {
  nomCommercial: string;
  /** Format lisible, ex. « 06 12 34 56 78 ». */
  telephone: string | null;
  email: string;
  creneauxAppel: CreneauHoraire[];
  horaires: CreneauHoraire[];
  adresse: string | null;
  /** Lien « Voir l'itinéraire » (pas d'intégration de carte). */
  lienItineraire: string | null;
  instagram: string | null;
  facebook: string | null;
}

export interface PhotoGalerie {
  image: ImageRef;
  /** Slug de la catégorie, utilisé pour les filtres de la galerie. */
  categorie: string;
}
