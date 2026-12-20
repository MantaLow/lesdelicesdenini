import { annonceActive } from "@/lib/contenu";

/** Bandeau d'annonce temporaire, réglé dans src/data/annonces.ts. */
export function BandeauAnnonce() {
  const annonce = annonceActive();
  if (!annonce) return null;

  return (
    <p className="bg-turquoise px-4 py-2 text-center text-sm font-bold text-[#1f3a3b]">
      {annonce.message}
    </p>
  );
}
