import Link from "next/link";
import { ImageOptimisee } from "@/components/ImageOptimisee";
import { MenuMobile } from "@/components/MenuMobile";
import { NavigationPrincipale } from "@/components/NavigationPrincipale";
import { Telephone, classesBoutonCorail } from "@/components/Telephone";
import { contact } from "@/lib/contenu";
import { logo } from "@/lib/navigation";

export function EnTete() {
  return (
    <header className="relative z-30 border-b-2 border-dashed border-pointilles bg-creme">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-10 md:py-4">
        <Link href="/" className="flex items-center gap-2.5 md:gap-3">
          <ImageOptimisee
            image={{ ...logo, alt: "" }}
            sizes="72px"
            prioritaire
            className="h-12 w-12 object-contain md:h-16 md:w-16"
          />
          <span className="font-manuscrite text-[1.65rem] font-bold leading-none text-brique md:text-[2.1rem]">
            Les délices de Nini
          </span>
        </Link>

        <NavigationPrincipale className="hidden md:flex" />

        <div className="hidden items-center gap-4 lg:flex">
          {contact.telephone && (
            <Telephone icone={false} className="font-bold" />
          )}
          <Telephone
            libelle="Appeler"
            className={`${classesBoutonCorail} px-5 py-3`}
          />
        </div>

        <MenuMobile />
      </div>
    </header>
  );
}
