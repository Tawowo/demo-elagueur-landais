import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title:
    "Landais Cordiste & Élagueur — Élagage & abattage à La Flèche (72)",
  description:
    "Élagueur cordiste professionnel à La Flèche (Sarthe). Élagage, abattage en milieu contraint, broyage, soins aux arbres. Devis gratuit sous 24h, intervention rapide dans un rayon de 50 km : Le Mans, Saumur, Baugé-en-Anjou.",
  keywords: [
    "élagueur La Flèche",
    "élagage Sarthe 72",
    "abattage arbre Le Mans",
    "cordiste élagueur",
    "arbre dangereux intervention rapide",
  ],
  openGraph: {
    title: "Landais Cordiste & Élagueur — La Flèche (72)",
    description:
      "Spécialiste de l'élagage et de l'abattage en hauteur. Devis gratuit sous 24h.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
