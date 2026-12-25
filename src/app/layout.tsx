import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/nunito-sans";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/700.css";
import "./globals.css";
import { BandeauAnnonce } from "@/components/BandeauAnnonce";
import { BoutonAppelerMobile } from "@/components/BoutonAppelerMobile";
import { EnTete } from "@/components/EnTete";
import { PageAttente } from "@/components/PageAttente";
import { PiedDePage } from "@/components/PiedDePage";
import { modeAttente } from "@/config/mise-en-ligne";

export const metadata: Metadata = {
  metadataBase: new URL("https://lesdelicesdenini.fr"),
  title: {
    default: "Les Délices de Nini – Pâtisserie et chocolats artisanaux",
    template: "%s – Les Délices de Nini",
  },
  description: "Des créations artisanales pour des instants gourmands.",
  // Site ouvert (25/12/2026) mais pas encore indexé : à retirer quand les contenus de Nini
  // sont complets (plus aucun « [À COMPLÉTER] ») – décision de Lucas.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        {modeAttente ? (
          // Production tant que le site n'est pas ouvert : page d'attente sur toutes les adresses.
          <PageAttente />
        ) : (
          <>
            <a
              href="#contenu"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-papier focus:px-4 focus:py-2 focus:font-bold"
            >
              Aller au contenu
            </a>
            <BandeauAnnonce />
            <EnTete />
            <div id="contenu" className="flex flex-1 flex-col">
              {children}
            </div>
            <PiedDePage />
            <BoutonAppelerMobile />
          </>
        )}
      </body>
    </html>
  );
}
