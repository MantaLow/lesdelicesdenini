import type { ImageRef } from "@/types/contenu";

/**
 * Catégories présentées dans le lot 1 (page « Nos créations » et cartes de l'accueil).
 * Les noms affichés, descriptions et textes viennent de `src/data/categories.ts`.
 */
export const categoriesLot1: { slug: "chocolats" | "patisseries"; titre: string; image: ImageRef }[] = [
  {
    slug: "chocolats",
    titre: "Chocolats",
    image: { fichier: "galerie/assortiment-chocolats.jpg", alt: "Plaque de chocolats carrés et ronds décorés" },
  },
  {
    slug: "patisseries",
    titre: "Pâtisseries",
    image: {
      fichier: "galerie/entremets-japon-fruits-rouges.jpg",
      alt: "Entremets glacé aux fruits rouges sur le thème du Japon",
    },
  },
];
