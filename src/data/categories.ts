import type { Categorie } from "@/types/contenu";

/** Catégories issues du cahier des charges. Descriptions à fournir par Nini. */
export const categories: Categorie[] = [
  { slug: "chocolats", nom: "Chocolats artisanaux", description: null, visible: true, ordre: 1 },
  // Masquée tant que les pâtisseries réellement proposées ne sont pas confirmées.
  { slug: "patisseries", nom: "Pâtisseries", description: null, visible: false, ordre: 2 },
  { slug: "pates-a-tartiner", nom: "Pâtes à tartiner et gourmandises", description: null, visible: true, ordre: 3 },
  { slug: "confiseries", nom: "Confiseries", description: null, visible: true, ordre: 4 },
  { slug: "saisonnier", nom: "Collections saisonnières", description: null, visible: true, ordre: 5 },
  { slug: "vanille", nom: "Vanille", description: null, visible: true, ordre: 6 },
];
