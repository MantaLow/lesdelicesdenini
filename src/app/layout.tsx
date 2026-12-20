import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/nunito-sans";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/700.css";
import "./globals.css";
import { BandeauAnnonce } from "@/components/BandeauAnnonce";
import { BoutonAppelerMobile } from "@/components/BoutonAppelerMobile";
import { EnTete } from "@/components/EnTete";
import { PiedDePage } from "@/components/PiedDePage";

export const metadata: Metadata = {
  metadataBase: new URL("https://lesdelicesdenini.fr"),
  title: {
    default: "Les Délices de Nini – Pâtisserie et chocolats artisanaux",
    template: "%s – Les Délices de Nini",
  },
  description: "Des créations artisanales pour des instants gourmands.",
  // Pas d'indexation avant la mise en ligne officielle (étape 8 du plan d'action).
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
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
      </body>
    </html>
  );
}
