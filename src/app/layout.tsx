import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vitrine Conecta — Inovação que ninguém vê é inovação que não existe",
  description:
    "Pôster digital e apresentação oficial do projeto Vitrine Conecta (LinkPoc) — O catálogo vivo de tudo que a universidade produz, desenvolvido no DCOMP/UFS.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col selection:bg-primary selection:text-white">
        {children}
      </body>
    </html>
  );
}
