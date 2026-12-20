import Link from "next/link";
import { ImageOptimisee } from "@/components/ImageOptimisee";
import { Telephone } from "@/components/Telephone";
import { contact } from "@/lib/contenu";
import { liensMenu, logo } from "@/lib/navigation";
import { A_COMPLETER } from "@/types/contenu";

export function PiedDePage() {
  return (
    // pb-28 sur mobile : laisse la place au bouton « Appeler » fixe
    <footer className="bg-chocolat pb-28 text-creme md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 text-center md:grid-cols-3 md:px-10 md:text-left">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-creme">
            <ImageOptimisee
              image={logo}
              sizes="112px"
              className="h-[6.25rem] w-[6.25rem] object-contain"
            />
          </div>
          <p className="leading-relaxed">
            Pâtisserie &amp; chocolats artisanaux
            <br />
            Commandes uniquement par téléphone
          </p>
        </div>

        <nav
          aria-label="Pied de page"
          className="flex flex-col items-center gap-3 md:items-start"
        >
          <h2 className="font-titre text-xl font-bold">Le site</h2>
          {liensMenu.map(({ href, libelle }) => (
            <Link key={href} href={href} className="hover:underline">
              {libelle}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col items-center gap-3 md:items-start">
          <h2 className="font-titre text-xl font-bold">Contact</h2>
          <Telephone icone={false} className="font-bold hover:underline" />
          <a href={`mailto:${contact.email}`} className="hover:underline">
            {contact.email}
          </a>
          {contact.adresse && <span>{contact.adresse}</span>}
          {contact.instagram || contact.facebook ? (
            <span className="flex gap-4">
              {contact.instagram && (
                <a href={contact.instagram} className="hover:underline">
                  Instagram
                </a>
              )}
              {contact.facebook && (
                <a href={contact.facebook} className="hover:underline">
                  Facebook
                </a>
              )}
            </span>
          ) : (
            <span>Instagram · Facebook {A_COMPLETER}</span>
          )}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-creme/25 px-5 py-5 text-sm md:flex-row md:px-10">
        <span>© {contact.nomCommercial}</span>
        {/* Pages à créer à l'étape 5 du plan d'action */}
        <div className="flex gap-6">
          <Link href="/mentions-legales" className="hover:underline">
            Mentions légales
          </Link>
          <Link href="/confidentialite" className="hover:underline">
            Confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
