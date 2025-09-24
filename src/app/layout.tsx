import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fahad Abdul Qayyum | MERN Full-Stack Developer",
  description:
    "Portfolio of Fahad Abdul Qayyum, a MERN full-stack developer and creative designer building fast, expressive web products.",
  openGraph: {
    title: "Fahad Abdul Qayyum | MERN Full-Stack Developer",
    description:
      "Explore projects, experience, and services from Fahad Abdul Qayyum — MERN developer crafting elegant digital experiences.",
    url: "https://fahadd.netlify.app",
    siteName: "Fahad Abdul Qayyum Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fahad Abdul Qayyum | MERN Full-Stack Developer",
    description:
      "Full-stack MERN developer delivering polished web products and immersive experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-slate-950">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
