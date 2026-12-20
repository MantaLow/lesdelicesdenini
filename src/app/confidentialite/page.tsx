import type { Metadata } from "next";
import Link from "next/link";
import { PageTexte, SectionTexte } from "@/components/PageTexte";
import { modeAttente } from "@/config/mise-en-ligne";
import { contact } from "@/data/contact";
import { derniereMiseAJour, editeur, hebergeur } from "@/data/mentions-legales";
import { A_COMPLETER } from "@/types/contenu";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Comment le site Les Délices de Nini traite vos données : aucun formulaire, aucun cookie.",
};

/*
 * Contenu à tenir à jour si le site évolue : mesure d'audience (Cloudflare Web Analytics),
 * contenus intégrés de tiers, formulaire… (aucun n'existe au 20/12/2026).
 */
export default function Confidentialite() {
  if (modeAttente) return null;

  return (
    <PageTexte
      accroche="Vos données"
      titre="Politique de confidentialité"
      miseAJour={derniereMiseAJour}
    >
      <SectionTexte titre="En bref">
        <ul>
          <li>
            Aucun formulaire, aucun compte client, aucun paiement en ligne.
          </li>
          <li>
            Aucun cookie, aucun outil publicitaire ni de mesure d’audience.
          </li>
          <li>
            Les polices et les images sont servies par le site lui-même, sans
            appel à des services tiers.
          </li>
          <li>
            Les commandes se passent par téléphone : le site ne recueille donc
            pas vos coordonnées.
          </li>
        </ul>
      </SectionTexte>

      <SectionTexte titre="Responsable du traitement">
        <p>
          {editeur.identite ?? A_COMPLETER}, {contact.nomCommercial} — joignable
          à <a href={`mailto:${contact.email}`}>{contact.email}</a>. Voir aussi
          les <Link href="/mentions-legales">mentions légales</Link>.
        </p>
      </SectionTexte>

      <SectionTexte titre="Données techniques de connexion">
        <p>
          Comme pour tout site internet, l’affichage d’une page nécessite que
          certaines données techniques (notamment l’adresse IP et le type de
          navigateur) soient traitées par l’hébergeur, {hebergeur.nom}, pour
          acheminer les pages et protéger le site contre les attaques. Ce
          traitement repose sur l’intérêt légitime de l’éditeur à faire
          fonctionner son site de façon sûre.
        </p>
        <p>
          {hebergeur.nom} est établi aux États-Unis : ces données peuvent donc
          être traitées hors de l’Union européenne, avec les garanties décrites
          dans sa{" "}
          <a href="https://www.cloudflare.com/fr-fr/privacypolicy/">
            politique de confidentialité
          </a>
          .
        </p>
      </SectionTexte>

      <SectionTexte titre="Si vous nous écrivez ou nous appelez">
        <p>
          Les informations que vous nous transmettez par e-mail ou par téléphone
          (nom, coordonnées, détails d’une commande) servent uniquement à vous
          répondre et à préparer votre commande. Elles ne sont ni vendues ni
          transmises à des tiers. La messagerie <strong>{contact.email}</strong>{" "}
          est hébergée par OVHcloud.
        </p>
        <p>
          Durée de conservation : ces informations sont conservées le temps
          nécessaire pour vous répondre et traiter votre commande, puis elles
          sont supprimées.
        </p>
      </SectionTexte>

      <SectionTexte titre="Liens vers les réseaux sociaux">
        <p>
          Les liens vers Instagram ou Facebook vous emmènent sur ces plateformes
          : leurs propres règles de confidentialité s’appliquent alors.
        </p>
      </SectionTexte>

      <SectionTexte titre="Vos droits">
        <p>
          Vous pouvez demander l’accès à vos données, leur rectification, leur
          effacement, la limitation de leur traitement ou vous y opposer, en
          écrivant à <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez
          adresser une réclamation à la CNIL (
          <a href="https://www.cnil.fr">www.cnil.fr</a>).
        </p>
      </SectionTexte>
    </PageTexte>
  );
}
