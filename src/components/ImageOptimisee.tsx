import manifeste from "@/generated/images.json";
import type { ImageRef } from "@/types/contenu";

type Variante = { largeur: number; src: string };
type EntreeManifeste = {
  largeur: number;
  hauteur: number;
  variantes: Variante[];
};

const images = manifeste as Record<string, EntreeManifeste>;

interface Props {
  image: ImageRef;
  /** Attribut `sizes`, ex. "(min-width: 768px) 50vw, 100vw". */
  sizes?: string;
  className?: string;
  /** Image principale visible dès l'ouverture (ex. photo d'en-tête). */
  prioritaire?: boolean;
}

/**
 * Image responsive en WebP, générée au build par scripts/optimiser-images.mjs.
 * Le navigateur choisit la taille adaptée à l'écran grâce à `srcset`.
 */
export function ImageOptimisee({
  image,
  sizes = "100vw",
  className,
  prioritaire = false,
}: Props) {
  const entree = images[image.fichier];
  if (!entree) {
    throw new Error(
      `Image introuvable : images/sources/${image.fichier}. Vérifier le nom du fichier dans les données.`,
    );
  }
  const plusGrande = entree.variantes[entree.variantes.length - 1];

  return (
    // eslint-disable-next-line @next/next/no-img-element -- images déjà optimisées au build
    <img
      src={plusGrande.src}
      srcSet={entree.variantes.map((v) => `${v.src} ${v.largeur}w`).join(", ")}
      sizes={sizes}
      width={entree.largeur}
      height={entree.hauteur}
      alt={image.alt}
      className={className}
      loading={prioritaire ? "eager" : "lazy"}
      fetchPriority={prioritaire ? "high" : "auto"}
      decoding="async"
    />
  );
}
