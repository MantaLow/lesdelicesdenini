import { ImageOptimisee } from "@/components/ImageOptimisee";
import { A_COMPLETER, type Allergene, type Produit } from "@/types/contenu";

const libellesAllergenes: Record<Allergene, string> = {
  gluten: "gluten",
  crustaces: "crustacés",
  oeufs: "œufs",
  poissons: "poissons",
  arachides: "arachides",
  soja: "soja",
  lait: "lait",
  "fruits-a-coque": "fruits à coque",
  celeri: "céleri",
  moutarde: "moutarde",
  sesame: "sésame",
  sulfites: "sulfites",
  lupin: "lupin",
  mollusques: "mollusques",
};

const formatPrix = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

/** Texte provisoire, visuellement discret mais lisible. */
function Provisoire({ children = A_COMPLETER }: { children?: string }) {
  return <span className="italic text-chocolat-doux">{children}</span>;
}

/**
 * Fiche produit consultative (aucun bouton d'achat : commandes par téléphone).
 * Les informations manquantes s'affichent « [À COMPLÉTER] » au lieu d'être inventées.
 */
export function CarteProduit({ produit }: { produit: Produit }) {
  const {
    nom,
    description,
    conditionnements,
    allergenes,
    disponibilite,
    image,
  } = produit;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-chocolat bg-papier shadow-carnet">
      {image && (
        <ImageOptimisee
          image={image}
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          className="h-52 w-full border-b-2 border-chocolat object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 px-5 py-5 md:px-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-titre text-2xl font-bold leading-tight">{nom}</h3>
          {disponibilite === "hors-saison" && (
            <span className="shrink-0 rounded-full bg-rose-clair px-3 py-1 text-xs font-bold">
              Hors saison
            </span>
          )}
        </div>

        <p className="text-chocolat-doux">
          {description ?? (
            <Provisoire>{`Description ${A_COMPLETER}`}</Provisoire>
          )}
        </p>

        <div className="mt-auto flex flex-col gap-2 border-t-2 border-dashed border-pointilles pt-3 text-sm">
          <div>
            <span className="font-bold">Formats et prix indicatifs : </span>
            {conditionnements.length === 0 ? (
              <Provisoire />
            ) : (
              <ul className="mt-1 flex flex-col gap-0.5">
                {conditionnements.map((c) => (
                  <li key={c.libelle} className="flex justify-between gap-4">
                    <span>{c.libelle}</span>
                    <span className="font-bold">
                      {c.prix === null ? (
                        <Provisoire>prix à venir</Provisoire>
                      ) : (
                        formatPrix.format(c.prix)
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <p>
            <span className="font-bold">Allergènes : </span>
            {allergenes === null ? (
              <Provisoire />
            ) : allergenes.length === 0 ? (
              "aucun des 14 allergènes réglementaires"
            ) : (
              allergenes.map((a) => libellesAllergenes[a]).join(", ")
            )}
          </p>
        </div>
      </div>
    </article>
  );
}
