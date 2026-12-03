
import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://toolnest.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ToolNest — Free Online Tools for Everyday Tasks",
    template: "%s | ToolNest",
  },
  description:
    "Use simple, free online calculators and productivity tools. Fast, private, and easy to use on any device.",
  applicationName: "ToolNest",
  keywords: [
    "free online tools",
    "online calculators",
    "age calculator",
    "percentage calculator",
    "word counter",
    "unit converter",
  ],
  openGraph: {
    type: "website",
    siteName: "ToolNest",
    title: "ToolNest — Free Online Tools",
    description: "Simple tools for everyday tasks.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9446995589356656"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
