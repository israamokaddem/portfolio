import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Isra Mokaddem — Portfolio",
  description: "Étudiante en informatique (L3) — Développement & innovation",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
