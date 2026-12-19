import { annonce } from "@/data/annonces";
import { categories } from "@/data/categories";
import { contact } from "@/data/contact";
import { produits } from "@/data/produits";
import type { Annonce, Categorie, Produit } from "@/types/contenu";

export { contact };

/** Catégories visibles, dans l'ordre d'affichage. */
export function categoriesVisibles(): Categorie[] {
  return categories.filter((c) => c.visible).sort((a, b) => a.ordre - b.ordre);
}

export function produitsDeCategorie(slug: string): Produit[] {
  return produits.filter((p) => p.categorie === slug);
}

export function produitsMisEnAvant(): Produit[] {
  return produits.filter((p) => p.misEnAvant);
}

/** Annonce à afficher, évaluée à la date du build (site statique). */
export function annonceActive(aujourdhui = new Date()): Annonce | null {
  if (!annonce.active || !annonce.message) return null;
  const jour = aujourdhui.toISOString().slice(0, 10);
  if (annonce.debut && jour < annonce.debut) return null;
  if (annonce.fin && jour > annonce.fin) return null;
  return annonce;
}

/** Lien `tel:` au format international (+33…) à partir d'un numéro français. */
export function lienTelephone(numero: string): string {
  const chiffres = numero.replace(/[^\d+]/g, "");
  return `tel:${chiffres.startsWith("0") ? `+33${chiffres.slice(1)}` : chiffres}`;
}
