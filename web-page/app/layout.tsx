import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tech News - Noticias de Tecnología e Informática",
  description: "Portal de noticias sobre herramientas de sistemas, análisis de hardware y tutoriales de informática",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-100 dark:bg-gray-900">
        <Navigation />
        <main className="flex-1">{children}</main>
        <footer className="bg-gray-800 dark:bg-black text-white text-center py-6 mt-12">
          <p>&copy; 2026 Tech News. Todos los derechos reservados.</p>
        </footer>
      </body>
    </html>
  );
}
