import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lasorrerabikepark.com"),
  title: {
    default: "La Sorrera Bike Park — La Garriga (Barcelona)",
    template: "%s — La Sorrera Bike Park",
  },
  description:
    "Bike park del Club BTT La Garriga: circuits de descens, forfaits, lloguer de material, cursos i escola de BTT per a totes les edats.",
  openGraph: {
    title: "La Sorrera Bike Park",
    description:
      "Bike park del Club BTT La Garriga: circuits, forfaits, cursos i escola de BTT.",
    locale: "ca_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ca" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body className="font-sans">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
