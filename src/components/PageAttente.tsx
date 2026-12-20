import { Mail, Phone } from "lucide-react";
import { Feuillage } from "@/components/Feuillage";
import { contact, lienTelephone } from "@/lib/contenu";

/**
 * Page d'attente « Bientôt en ligne ».
 * Elle valide toute la chaîne (GitHub → build → Cloudflare → domaine) avant le vrai site.
 */
export function PageAttente() {
  return (
    <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden px-6 py-16">
      {/* Taches aquarelle décoratives */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose-clair opacity-80 blur-3xl" />
        <div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-vert-pastel opacity-90 blur-3xl" />
        <div className="absolute right-1/4 top-10 h-40 w-40 rounded-full bg-peche/25 blur-3xl" />
      </div>

      <div className="w-full max-w-xl rounded-[2rem] bg-white/70 px-8 py-12 text-center shadow-[0_10px_40px_-12px_rgba(73,51,45,0.18)] backdrop-blur-sm sm:px-12">
        <p className="font-titre text-sm uppercase tracking-[0.3em] text-anthracite">
          Pâtisserie · Chocolats
        </p>

        <h1 className="mt-4 font-titre text-4xl font-semibold leading-tight text-chocolat sm:text-5xl">
          Les Délices de Nini
        </h1>

        <Feuillage className="mx-auto mt-6 h-6 w-40" />

        <p className="mt-6 font-titre text-xl italic text-chocolat">
          Des créations artisanales pour des instants gourmands.
        </p>

        <p className="mt-8 text-base leading-relaxed text-anthracite">
          Notre site est en cours de préparation.
          <br />
          Il sera bientôt en ligne.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          {contact.telephone && (
            <a
              href={lienTelephone(contact.telephone)}
              className="inline-flex items-center gap-2 rounded-full bg-corail px-6 py-3 font-bold text-chocolat-fonce shadow-sm transition hover:brightness-105"
            >
              <Phone aria-hidden="true" className="h-5 w-5" />
              Commander par téléphone : {contact.telephone}
            </a>
          )}
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 text-chocolat underline decoration-corail decoration-2 underline-offset-4 transition hover:decoration-chocolat"
          >
            <Mail aria-hidden="true" className="h-5 w-5" />
            {contact.email}
          </a>
        </div>
      </div>
    </main>
  );
}
