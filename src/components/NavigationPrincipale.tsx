"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { liensMenu } from "@/lib/navigation";

interface Props {
  className?: string;
  /** Disposition verticale (menu mobile). */
  vertical?: boolean;
  onNaviguer?: () => void;
}

export function NavigationPrincipale({
  className = "",
  vertical = false,
  onNaviguer,
}: Props) {
  const chemin = usePathname();

  return (
    <nav aria-label="Menu principal" className={className}>
      <ul
        className={vertical ? "flex flex-col gap-1" : "flex items-center gap-9"}
      >
        {liensMenu.map(({ href, libelle }) => {
          const actif = href === "/" ? chemin === "/" : chemin.startsWith(href);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNaviguer}
                aria-current={actif ? "page" : undefined}
                className={
                  vertical
                    ? `block rounded-xl px-4 py-3 text-lg font-bold ${actif ? "bg-vert-pastel" : "hover:bg-vert-pastel/60"}`
                    : `border-b-[3px] pb-1 font-bold transition ${actif ? "border-turquoise" : "border-transparent hover:border-turquoise/60"}`
                }
              >
                {libelle}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
