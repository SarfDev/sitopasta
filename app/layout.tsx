import type { Metadata } from "next";
import { Barlow_Condensed, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Pastaforte Atelier",
  description: "Pasta italiana autentica, creata con ingredienti selezionati e tradizione artigianale in ogni pacco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${barlowCondensed.variable} ${playfairDisplay.variable}`}>
      <body className="bg-[#F2EDE4] text-[#1A1A1A] font-[family-name:var(--font-barlow)] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
