import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "California Qazaq Community",
  description:
    "Connecting Kazakhs in the Greater Los Angeles area and preserving Qazaq culture, language, and tradition.",
  keywords: ["Kazakh", "Qazaq", "Los Angeles", "California", "Community", "Culture", "Language"],
  openGraph: {
    title: "California Qazaq Community",
    description: "Connecting Kazakhs in the Greater Los Angeles area.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
