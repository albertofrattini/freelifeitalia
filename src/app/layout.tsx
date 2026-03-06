import type { Metadata } from "next";
import { Nunito, DM_Sans } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.freelifeitalia.it"),
  title: {
    default: "Free Life Italia — Bontà Senza Glutine e Senza Lattosio",
    template: "%s | Free Life Italia",
  },
  description:
    "Free Life Italia produce prodotti di pasticceria artigianale senza glutine e senza lattosio di altissima qualità. Biscotti, crostate, creme e snack buoni per tutti.",
  keywords: [
    "senza glutine",
    "senza lattosio",
    "gluten free",
    "biscotti",
    "crostate",
    "snack",
    "pasticceria artigianale",
    "Free Life Italia",
    "Paruzzaro",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Free Life Italia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body
        className={`${nunito.variable} ${dmSans.variable} antialiased`}
      >
        <Header />
        <main className="pt-16 md:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
