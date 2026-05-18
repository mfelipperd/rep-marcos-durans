import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Marcos Durans Representações | Cama, Mesa, Banho e Confeitaria",
  description: "Website institucional de representação comercial de excelência. Conectando lojistas, hotéis e indústrias às grandes marcas de Cama, Mesa e Banho (Teka) e Confeitaria (Brilhart Celebrate). Baixe nossos catálogos completos.",
  keywords: [
    "Teka", 
    "Teka Profiline", 
    "Teka Home", 
    "Celebrate Confeitaria", 
    "Brilhart Celebrate", 
    "Representante comercial cama mesa banho", 
    "Utensílios de confeitaria atacado",
    "Distribuidor hotelaria enxoval"
  ],
  authors: [{ name: "Marcos Durans Representações" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${outfit.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fdfdfd] text-[#0f172a] antialiased">
        {children}
      </body>
    </html>
  );
}
