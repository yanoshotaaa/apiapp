import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

import { t } from "@/lib/i18n";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mixology Master - カクテルデータベース",
  description: "究極のカクテルレシピを見つけよう。プレミアムなカクテル体験をあなたに。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <header className="sticky top-0 z-50 glass-card mx-4 mt-4 px-6 py-4 flex justify-between items-center transition-all duration-300">
          <Link href="/" className="text-2xl font-bold gradient-text font-display tracking-tight">
            Mixology
          </Link>
          <nav className="space-x-8 hidden md:block">
            <Link href="/" className="hover:text-amber-500 transition-colors font-medium">{t("Home")}</Link>
            <Link href="/#categories" className="hover:text-amber-500 transition-colors font-medium">{t("Categories")}</Link>
          </nav>
        </header>
        <main className="flex-grow container mx-auto px-4 py-8 fade-in">
          {children}
        </main>
        <footer className="border-t border-white/5 py-12 text-center text-neutral-500 text-sm">
          <p className="mb-2">© 2026 Mixology Master. Crafted with Elegance.</p>
          <p>Powered by TheCocktailDB.</p>
        </footer>
      </body>
    </html>
  );
}
