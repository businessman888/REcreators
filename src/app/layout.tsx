import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RunEasy Creators",
  description: "Transforme sua influência em novos corredores. Crie. Inspire. Gere impacto. Cresça com a RunEasy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-[#F8F9FA] text-[#111111]">{children}</body>
    </html>
  );
}
