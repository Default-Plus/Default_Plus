import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/profile";
import { PersistentScene, SceneProvider } from "./components/PersistentScene";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "DEFAULT_PLUS | Product Engineer & Designer",
    template: "%s | DEFAULT_PLUS",
  },
  description: SITE_CONFIG.introStatement,
  keywords: [
    "Default_Plus",
    "Product Engineer",
    "UI/UX",
    "Frontend Engineering",
    "AI Engineering",
    "Machine Learning",
    "Backend Engineering",
    "Next.js",
    "TypeScript",
    "RAG",
    "Yeobaek",
    "Sem",
    "ARCHIVE_CAT",
    "Portfolio",
  ],
  authors: [{ name: SITE_CONFIG.handle, url: SITE_CONFIG.githubUrl }],
  creator: SITE_CONFIG.brand,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brand,
    title: "DEFAULT_PLUS | Product Engineer & Designer",
    description: `${SITE_CONFIG.tagline} ${SITE_CONFIG.introStatement}`,
  },
  twitter: {
    card: "summary_large_image",
    title: "DEFAULT_PLUS | Product Engineer & Designer",
    description: `${SITE_CONFIG.tagline} ${SITE_CONFIG.introStatement}`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_CONFIG.brand,
  alternateName: SITE_CONFIG.handle,
  url: SITE_CONFIG.url,
  description: SITE_CONFIG.introStatement,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Noto Sans KR v40 dynamic subset URLs break Next 16.1.6 next/font/google */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&display=swap"
        />
      </head>
      <body className="min-h-screen bg-black font-sans text-white antialiased selection:bg-blue-500/35 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SceneProvider>
          <PersistentScene />
          <Navbar />
          <CommandPalette />
          <div className="relative z-10">{children}</div>
        </SceneProvider>
      </body>
    </html>
  );
}
