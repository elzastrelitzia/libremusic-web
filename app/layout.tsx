import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { SITE_URL } from "./lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// public paths are not rewritten by basePath, so add the prefix by hand
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: SITE_URL },
  title: "libremusic - Music streaming for everyone",
  description:
    "libremusic is a lightweight Android music player for YouTube Music. Play almost any song, keep lyrics, cache tracks for offline listening, and sync playlists.",
  keywords: [
    "libremusic",
    "YouTube Music",
    "Android music player",
    "offline music",
    "lyrics",
  ],
  openGraph: {
    type: "website",
    siteName: "libremusic",
    title: "libremusic - Music streaming for everyone",
    description:
      "A lightweight Android music player for YouTube Music. Lyrics, offline cache, Material You themes, Android Auto.",
    // relative to metadataBase, no leading slash
    images: [{ url: "icon.png", width: 512, height: 512, alt: "libremusic app icon" }],
  },
  twitter: {
    card: "summary",
    title: "libremusic - Music streaming for everyone",
    description: "A lightweight Android music player for YouTube Music.",
    images: ["icon.png"],
  },
  icons: {
    // icon hrefs are emitted verbatim, so they need the base path prefix
    icon: `${BASE}/icon.png`,
    apple: `${BASE}/icon.png`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
