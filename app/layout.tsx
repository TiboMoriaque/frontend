import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const customFont = localFont({
  src: [
    { path: "../fonts/Brown-Thin.woff2", weight: "100", style: "normal" },
    { path: "../fonts/Brown-ThinItalic.woff2", weight: "100", style: "italic" },

    { path: "../fonts/Brown-Light.woff2", weight: "300", style: "normal" },
    {
      path: "../fonts/Brown-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },

    { path: "../fonts/Brown-Regular.woff2", weight: "400", style: "normal" },
    {
      path: "../fonts/Brown-RegularItalic.woff2",
      weight: "400",
      style: "italic",
    },

    { path: "../fonts/Brown-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/Brown-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--brownFont",
});

export const metadata: Metadata = {
  title: "Domeo — Vos services maison, simplifiés",
  description:
    "Déménagement, livraison, nettoyage et interventions à domicile. Demandez un devis gratuit en quelques clics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${customFont.variable}  h-full antialiased font-normal`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
