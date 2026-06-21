import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frutas do Campo | O Frescor da Terra à Sua Mesa",
  description: "Descubra a frescura dos legumes e frutas biológicas de Frutas do Campo. Cabazes semanais colhidos hoje e entregues diretamente na sua casa em Lisboa.",
  keywords: ["frutas", "legumes", "biológico", "cabaz semanal", "fresco", "Lisboa", "mercado local", "entrega ao domicílio"],
  authors: [{ name: "Frutas do Campo" }],
  openGraph: {
    title: "Frutas do Campo | O Frescor da Terra à Sua Mesa",
    description: "Cabazes semanais de frutas e legumes frescos, colhidos hoje e entregues diretamente na sua casa em Lisboa.",
    type: "website",
    locale: "pt_PT",
    url: "https://frutasdocampo.pt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-PT"
      className={`${playfair.variable} ${plusJakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-900 font-sans">
        {children}
      </body>
    </html>
  );
}

