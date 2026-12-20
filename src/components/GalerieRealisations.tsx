import { ImageOptimisee } from "@/components/ImageOptimisee";
import type { PhotoGalerie } from "@/types/contenu";

/** Mosaïque de photos de réalisations (bords blancs, coins arrondis). */
export function GalerieRealisations({ photos }: { photos: PhotoGalerie[] }) {
  return (
    <ul className="columns-2 gap-4 md:columns-3 md:gap-6 lg:columns-4">
      {photos.map(({ image }) => (
        <li key={image.fichier} className="mb-4 break-inside-avoid md:mb-6">
          <ImageOptimisee
            image={image}
            sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
            className="h-auto w-full rounded-2xl border-[6px] border-white shadow-vignette"
          />
        </li>
      ))}
    </ul>
  );
}
