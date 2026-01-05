import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tabela de Preços 2026 - Kelvim Adler",
  description: "Desenvolvimento Web Full Stack • Tabela 2026",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
