import type { PhotoGalerie } from "@/types/contenu";

/**
 * Photos de la galerie (fichiers dans `images/sources/galerie/`).
 * Reprises des stories Instagram de Nini : recadrées, agrandies, interface Instagram retirée.
 * Les textes alternatifs décrivent uniquement ce que montre la photo.
 */
function photo(fichier: string, categorie: string, alt: string): PhotoGalerie {
  return { image: { fichier: `galerie/${fichier}`, alt }, categorie };
}

export const galerie: PhotoGalerie[] = [
  photo("ecureuils-chocolat.jpg", "chocolats", "Deux écureuils en chocolat assemblés en pièce montée"),
  photo("coeur-chocolat-saint-valentin.jpg", "chocolats", "Cœur en chocolat et disque en dentelle de chocolat blanc pour la Saint-Valentin"),
  photo("boule-chocolat-bouquet-et-bonbons.jpg", "chocolats", "Demi-sphère en chocolat garnie de bonbons, à côté d'un bouquet de roses en chocolat"),
  photo("boules-chocolat-fleuries.jpg", "chocolats", "Sphères en chocolat décorées de roses et de fleurs en chocolat"),
  photo("boule-chocolat-roses.jpg", "chocolats", "Sphère en chocolat recouverte de roses blanches et roses en chocolat"),
  photo("assortiment-chocolats.jpg", "chocolats", "Plaque de chocolats carrés et ronds décorés"),
  photo("bonbons-chocolat-citron-vert.jpg", "chocolats", "Bonbons de chocolat vert brillant avec des rondelles de citron vert"),
  photo("tablettes-et-ourson-chocolat.jpg", "chocolats", "Tablette de chocolat aux noix de pécan, ourson en chocolat et bouquet de roses en chocolat"),
  photo("buches-chocolat-noel.jpg", "patisseries", "Deux bûches de Noël au chocolat décorées d'étoiles"),
  photo("paris-brest-et-saint-honore.jpg", "patisseries", "Paris-Brest et Saint-Honoré"),
  photo("gateau-noces-dor.jpg", "patisseries", "Gâteau au chocolat personnalisé pour des noces d'or"),
  photo("entremets-japon-fruits-rouges.jpg", "patisseries", "Entremets glacé aux fruits rouges sur le thème du Japon"),
  photo("tarte-citron-meringuee.jpg", "patisseries", "Tarte au citron meringuée"),
  photo("entremets-le-reunionnais.jpg", "patisseries", "Entremets glacé caramel « Le Réunionnais »"),
  photo("tarte-fruits-frais.jpg", "patisseries", "Tarte aux fruits frais : fraises, pêches, raisins et kiwi"),
  photo("tarte-fruits-rouges.jpg", "patisseries", "Tarte aux fruits rouges, entourée de tartelettes aux fraises"),
  photo("fraisiers-meringues.jpg", "patisseries", "Deux gâteaux meringués aux fraises et fruits"),
  photo("gateau-anniversaire-fruits.jpg", "patisseries", "Gâteau d'anniversaire meringué décoré de fruits frais"),
  photo("gateau-anniversaire-laurie.jpg", "patisseries", "Gâteau d'anniversaire rectangulaire meringué aux fruits rouges"),
  photo("gateaux-anniversaire-noe.jpg", "patisseries", "Deux gâteaux d'anniversaire personnalisés aux fruits"),
  photo("plaque-fraises.jpg", "patisseries", "Grande plaque de tarte aux fraises"),
  photo("gateau-bapteme-alessio.jpg", "patisseries", "Gâteau de baptême meringué décoré d'un ourson et de fraises au chocolat"),
  photo("number-cake-1.jpg", "patisseries", "Number cake aux fruits frais en forme de chiffres"),
  photo("number-cake-2.jpg", "patisseries", "Number cake aux fruits frais en forme de chiffres"),
];
