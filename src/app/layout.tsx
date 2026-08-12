import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aarvi Lighting Solutions",
    template: "%s | Aarvi Lighting Solutions",
  },

  description:
    "Premium architectural and decorative lighting solutions for residential, commercial and hospitality spaces.",

  keywords: [
    "Aarvi Lighting",
    "architectural lighting",
    "decorative lighting",
    "LED lighting",
    "lighting solutions",
    "architectural lights",
    "commercial lighting",
    "residential lighting",
    "hospitality lighting",
  ],

  authors: [
    {
      name: "Aarvi Lighting Solutions",
    },
  ],

  creator: "Aarvi Lighting Solutions",

  openGraph: {
    title: "Aarvi Lighting Solutions",
    description:
      "Premium architectural and decorative lighting solutions.",
    type: "website",
    locale: "en_IN",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}