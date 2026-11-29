import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/sites/portfolio/site-shell";
import { buildPageMetadata, getSiteUrl, SITE_IDENTITY } from "@/lib/seo";

const defaultPageMeta = buildPageMetadata({
  title:
    "Vedansh Wandalkar — Multidisciplinary Designer | Brand & Product Design",
  description:
    "Vedansh Wandalkar is a multidisciplinary designer working across brand identity, visual communication, creative direction and digital product design.",
  path: "/",
  ogImage: "/assets/cine/hero.webp",
  ogImageAlt:
    "Vedansh Wandalkar — Multidisciplinary Designer working across brand identity and digital product design",
  ogImageWidth: 1333,
  ogImageHeight: 2000,
});

export const metadata: Metadata = {
  ...defaultPageMeta,
  metadataBase: new URL(getSiteUrl()),
  applicationName: SITE_IDENTITY.siteName,
  authors: [{ name: SITE_IDENTITY.name, url: getSiteUrl() }],
  creator: SITE_IDENTITY.name,
  publisher: SITE_IDENTITY.name,
  icons: {
    icon: [{ url: "/assets/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="js" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/fonts/fraunces-latin-standard-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/instrument-sans-latin-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/instrument-sans-latin-500-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="ready" suppressHydrationWarning>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
