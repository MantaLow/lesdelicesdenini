import type { Produit } from "@/types/contenu";

/**
 * Catalogue. Les noms viennent du cahier des charges ; descriptions,
 * conditionnements, tarifs, allergènes et photos restent à fournir par Nini.
 */
function produit(slug: string, nom: string, categorie: string): Produit {
  return {
    slug,
    nom,
    categorie,
    description: null,
    conditionnements: [],
    allergenes: null,
    disponibilite: "disponible",
    image: null,
    misEnAvant: false,
  };
}

export const produits: Produit[] = [
  produit("chocolats-caramel-beurre-sale", "Caramel au beurre salé", "chocolats"),
  produit("chocolats-praline-amandes-noisettes", "Praliné amandes et noisettes", "chocolats"),
  produit("chocolats-praline-feuillete", "Praliné feuilleté", "chocolats"),
  produit("chocolats-assortiments", "Assortiments de chocolats", "chocolats"),
  produit("chocolats-noir-lait-blanc", "Chocolat noir, lait et blanc", "chocolats"),

  produit("tartiner-caramel-beurre-sale", "Caramel au beurre salé", "pates-a-tartiner"),
  produit("tartiner-praline", "Pâte à tartiner praliné", "pates-a-tartiner"),

  produit("orangettes", "Orangettes", "confiseries"),
  produit("mendiants", "Mendiants", "confiseries"),
  produit("roses-des-sables", "Roses des sables", "confiseries"),

  produit("chocolats-de-noel", "Chocolats de Noël", "saisonnier"),
  produit("fritures-chocolat", "Fritures en chocolat", "saisonnier"),

  produit("vanille-madagascar", "Gousses de vanille de Madagascar", "vanille"),
];
