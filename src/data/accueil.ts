import type { ImageRef } from "@/types/contenu";

/**
 * Contenus de la page de bienvenue.
 * Les photos viennent de images/sources/galerie/ ; changer un nom de fichier suffit pour changer une photo.
 * Les petites accroches manuscrites sont des propositions à faire valider par Nini.
 */
function img(fichier: string, alt: string): ImageRef {
  return { fichier: `galerie/${fichier}`, alt };
}

export const accueil = {
  slogan: "Des créations artisanales pour des instants gourmands.",

  photosHaut: {
    principale: img("boule-chocolat-roses.jpg", "Sphère en chocolat recouverte de roses blanches et roses en chocolat"),
    secondaire: img("tarte-fruits-frais.jpg", "Tarte aux fruits frais : fraises, pêches, raisins et kiwi"),
  },

  presentation: {
    accroche: "Fait maison, avec passion",
    /** `null` = texte pas encore fourni par Nini. */
    texte: null as string | null,
    photo: img("paris-brest-et-saint-honore.jpg", "Paris-Brest et Saint-Honoré"),
    photoSecondaire: img("boules-chocolat-fleuries.jpg", "Boules en chocolat décorées de fleurs"),
  },

  /** Cartes « Que vais-je vous préparer ? » (pages créées dans le lot 1). */
  categories: [
    { slug: "chocolats", titre: "Chocolats", image: img("assortiment-chocolats.jpg", "Plaque de chocolats carrés et ronds décorés") },
    { slug: "patisseries", titre: "Pâtisseries", image: img("entremets-japon-fruits-rouges.jpg", "Entremets glacé aux fruits rouges sur le thème du Japon") },
  ],

  selection: [
    { image: img("coeur-chocolat-saint-valentin.jpg", "Cœur en chocolat et disque en dentelle de chocolat blanc pour la Saint-Valentin"), legende: "cœur en chocolat" },
    { image: img("tarte-citron-meringuee.jpg", "Tarte au citron meringuée"), legende: "tarte citron" },
    { image: img("entremets-japon-fruits-rouges.jpg", "Entremets glacé aux fruits rouges sur le thème du Japon"), legende: "entremets fruits rouges" },
    { image: img("tablettes-et-ourson-chocolat.jpg", "Tablette de chocolat aux noix de pécan, ourson en chocolat et bouquet de roses en chocolat"), legende: "tablettes & ourson" },
  ],
};
