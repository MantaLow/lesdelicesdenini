import type { Metadata } from "next";
import Link from "next/link";
import { Info, PageTexte, SectionTexte } from "@/components/PageTexte";
import { modeAttente } from "@/config/mise-en-ligne";
import { contact } from "@/data/contact";
import { derniereMiseAJour, editeur, hebergeur } from "@/data/mentions-legales";
import { A_COMPLETER } from "@/types/contenu";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site Les Délices de Nini : éditeur, hébergeur, propriété intellectuelle.",
};

const v = (valeur: string | null) => valeur ?? A_COMPLETER;

export default function MentionsLegales() {
  if (modeAttente) return null;

  return (
    <PageTexte
      accroche="Les petites lignes"
      titre="Mentions légales"
      miseAJour={derniereMiseAJour}
    >
      <SectionTexte titre="Éditeur du site">
        <p>
          Le site <strong>lesdelicesdenini.fr</strong> est édité par :
        </p>
        <Info libelle="Identité" valeur={v(editeur.identite)} />
        {editeur.formeEtCapital && (
          <Info libelle="Forme juridique" valeur={editeur.formeEtCapital} />
        )}
        <Info libelle="Nom commercial" valeur={contact.nomCommercial} />
        <Info libelle="Adresse" valeur={v(editeur.adresse)} />
        <Info libelle="Téléphone" valeur={v(contact.telephone)} />
        <Info
          libelle="E-mail"
          valeur={<a href={`mailto:${contact.email}`}>{contact.email}</a>}
        />
        <Info libelle="Immatriculation" valeur={v(editeur.immatriculation)} />
        {editeur.numeroTva && (
          <Info
            libelle="N° de TVA intracommunautaire"
            valeur={editeur.numeroTva}
          />
        )}
        <Info
          libelle="Directeur ou directrice de la publication"
          valeur={v(editeur.directeurPublication)}
        />
      </SectionTexte>

      <SectionTexte titre="Hébergeur">
        <p>Le site est hébergé par :</p>
        <Info libelle="Société" valeur={hebergeur.nom} />
        <Info libelle="Adresse" valeur={hebergeur.adresse} />
        <Info libelle="Téléphone" valeur={hebergeur.telephone} />
        <Info
          libelle="Site"
          valeur={<a href={hebergeur.site}>www.cloudflare.com</a>}
        />
      </SectionTexte>

      <SectionTexte titre="Un site uniquement informatif">
        <p>
          Ce site présente les créations des Délices de Nini à titre
          d’information. Il ne permet ni achat, ni paiement, ni réservation en
          ligne : les commandes se passent uniquement par téléphone.
        </p>
        <p>
          Les prix indiqués sur le site sont donnés à titre indicatif. Les
          photos illustrent des créations artisanales : chaque réalisation étant
          faite à la main, son aspect peut varier.
        </p>
      </SectionTexte>

      <SectionTexte titre="Propriété intellectuelle">
        <p>
          Les textes, photographies, logo et éléments graphiques de ce site sont
          protégés par le droit d’auteur. Toute reproduction ou réutilisation,
          totale ou partielle, sans autorisation écrite préalable est interdite.
        </p>
      </SectionTexte>

      <SectionTexte titre="Données personnelles et cookies">
        <p>
          Ce site ne collecte aucune donnée personnelle par formulaire et ne
          dépose aucun cookie. Pour en savoir plus, consultez la{" "}
          <Link href="/confidentialite">politique de confidentialité</Link>.
        </p>
      </SectionTexte>
    </PageTexte>
  );
}
