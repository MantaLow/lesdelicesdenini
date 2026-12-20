import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { EnTetePage } from "@/components/EnTetePage";
import { Telephone, classesBoutonCorail } from "@/components/Telephone";
import { modeAttente } from "@/config/mise-en-ligne";
import { contact } from "@/data/contact";
import { A_COMPLETER } from "@/types/contenu";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Commander aux Délices de Nini : les commandes se passent uniquement par téléphone.",
};

const classeBloc =
  "flex flex-col gap-3 rounded-2xl border-2 border-chocolat bg-papier px-6 py-6 shadow-carnet md:px-8";

/* Aucun formulaire de contact (règle du projet) : téléphone et e-mail uniquement. */
export default function PageContact() {
  if (modeAttente) return null;

  return (
    <main>
      <EnTetePage accroche="Une envie gourmande ?" titre="Contact">
        <p>
          Toutes les commandes se passent par téléphone. Pour une question,
          l’e-mail fonctionne aussi.
        </p>
      </EnTetePage>

      <section className="mx-auto grid w-full max-w-5xl gap-8 px-5 pb-16 md:grid-cols-2 md:gap-10 md:px-10 md:pb-24">
        {/* Téléphone : moyen de commande, mis en avant */}
        <div
          className={`${classeBloc} items-center text-center md:col-span-2 md:py-10`}
        >
          <Phone aria-hidden="true" className="h-8 w-8 text-brique" />
          <h2 className="font-titre text-2xl font-bold md:text-3xl">
            Pour commander
          </h2>
          <p className="text-chocolat-doux">
            Un appel suffit : on en parle ensemble.
          </p>
          <Telephone
            className={`${classesBoutonCorail} mt-2 px-8 py-4 text-xl md:text-2xl`}
          />
        </div>

        <div className={classeBloc}>
          <Clock aria-hidden="true" className="h-7 w-7 text-brique" />
          <h2 className="font-titre text-2xl font-bold">Quand appeler ?</h2>
          {contact.creneauxAppel.length > 0 ? (
            <ul className="flex flex-col gap-1">
              {contact.creneauxAppel.map((c) => (
                <li key={c.jours} className="flex justify-between gap-4">
                  <span className="font-bold">{c.jours}</span>
                  <span>{c.heures}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="italic text-chocolat-doux">
              Créneaux d’appel {A_COMPLETER}
            </p>
          )}
        </div>

        <div className={classeBloc}>
          <Mail aria-hidden="true" className="h-7 w-7 text-brique" />
          <h2 className="font-titre text-2xl font-bold">Par e-mail</h2>
          <a
            href={`mailto:${contact.email}`}
            className="break-all font-bold underline decoration-corail decoration-2 underline-offset-4 hover:decoration-chocolat"
          >
            {contact.email}
          </a>
          <p className="text-sm text-chocolat-doux">
            Pour une question ou une demande particulière.
          </p>
        </div>

        <div className={`${classeBloc} md:col-span-2`}>
          <h2 className="font-titre text-2xl font-bold">
            Suivre les créations
          </h2>
          {contact.instagram || contact.facebook ? (
            <div className="flex flex-wrap gap-4">
              {contact.instagram && (
                <a
                  href={contact.instagram}
                  className="rounded-xl border-2 border-chocolat px-5 py-3 font-bold hover:bg-vert-pastel"
                >
                  Instagram
                </a>
              )}
              {contact.facebook && (
                <a
                  href={contact.facebook}
                  className="rounded-xl border-2 border-chocolat px-5 py-3 font-bold hover:bg-vert-pastel"
                >
                  Facebook
                </a>
              )}
            </div>
          ) : (
            <p className="italic text-chocolat-doux">
              Liens Instagram et Facebook {A_COMPLETER}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
