import { Phone } from "lucide-react";
import { contact, lienTelephone } from "@/lib/contenu";

interface Props {
  /** Texte du bouton ; par défaut, le numéro lui-même. */
  libelle?: string;
  className?: string;
  /** Afficher l'icône téléphone. */
  icone?: boolean;
}

/**
 * Lien `tel:` vers le numéro de commande.
 * Tant que le numéro n'est pas fourni (src/data/contact.ts), affiche « [TÉLÉPHONE] », non cliquable.
 */
export function Telephone({ libelle, className, icone = true }: Props) {
  const contenu = (
    <>
      {icone && (
        <Phone aria-hidden="true" className="h-[1.1em] w-[1.1em] shrink-0" />
      )}
      <span>{libelle ?? contact.telephone ?? "[TÉLÉPHONE]"}</span>
    </>
  );

  if (!contact.telephone) {
    return (
      <span
        className={className}
        title="Numéro de téléphone pas encore renseigné"
      >
        {contenu}
      </span>
    );
  }

  return (
    <a
      href={lienTelephone(contact.telephone)}
      className={className}
      aria-label={libelle ? `${libelle} : ${contact.telephone}` : undefined}
    >
      {contenu}
    </a>
  );
}

/** Classes du bouton corail « Appeler » (texte chocolat foncé : contraste AA). */
export const classesBoutonCorail =
  "inline-flex items-center justify-center gap-2.5 rounded-xl bg-corail font-bold text-chocolat-fonce transition hover:brightness-105 active:translate-y-px";
