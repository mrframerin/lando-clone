import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "2025 McLaren Formula 1 Driver — Lando Norris",
  description:
    "Official hub for British racing star Lando Norris: breaking news, 2025 race wins, exclusive merch, videos and behind-the-scenes access.",
  openGraph: {
    title: "2025 McLaren Formula 1 Driver — Lando Norris",
    description:
      "Official hub for British racing star Lando Norris: breaking news, 2025 race wins, exclusive merch, videos and behind-the-scenes access.",
    images: [
      "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68eb91477bcf3ee7d055ab45_lando-OpenGraph.webp",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "2025 McLaren Formula 1 Driver — Lando Norris",
    description:
      "Official hub for British racing star Lando Norris: breaking news, 2025 race wins, exclusive merch, videos and behind-the-scenes access.",
    images: [
      "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68eb91477bcf3ee7d055ab45_lando-OpenGraph.webp",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-wf-domain="landonorris.com"
      data-wf-page="67b5a02dc5d338960b17a7eb"
      data-wf-site="67b5a02dc5d338960b17a7e9"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdn.prod.website-files.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdn.prod.website-files.com" />
        <link
          rel="preload"
          href="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67bc6274c5b4108b123aa4d5_MonaSans-VariableFont_wdth%2Cwght.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="/css/lando-offbrand.shared.b89f36bcb.css"
          crossOrigin="anonymous"
        />
        <link
          rel="shortcut icon"
          href="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67b5a0969616f526f020ec0e_ln-favicon.png"
        />
        <link
          rel="apple-touch-icon"
          href="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67b5a098cbef46b41e40dfd2_ln-webclip.png"
        />
        <style>{`.w-webflow-badge{display:none!important}.transition-w{display:flex}`}</style>
      </head>
      <body data-edit="" suppressHydrationWarning>
        <Script id="webflow-mod" strategy="beforeInteractive">
          {`!function(o,c){var n=c.documentElement,t=" w-mod-";n.className+=t+"js",("ontouchstart"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+"touch")}(window,document);`}
        </Script>
        {children}
      </body>
    </html>
  );
}
