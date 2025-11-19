import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Nappy Pottery",
  description: "Poteries faites avec le coeur – Nappy Pottery.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="page-shell">
        <Header />
        <main className="page-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
