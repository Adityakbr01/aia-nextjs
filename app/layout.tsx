import type { Metadata } from "next";
import React, { Suspense } from "react";
import "./globals.css";
import Navbar from "@/layout/navbar";
import Footer from "@/layout/footer";
import QueryProvider from "@/lib/query-provider";
import DeferredWidgets from "./_components/DeferredWidgets";
import { createMetadata, getSeoForRoute } from "@/seo";
import { SITE_ORIGIN } from "@/seo/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  // Home payload rendered through the shared metadata factory. Titles are
  // `{ absolute }` (see @/seo/metadata): every registry title already
  // carries its full suffix exactly as indexed, so no "%s | AIA" template
  // is applied on top.
  ...createMetadata(getSeoForRoute("/")),
  verification: {
    google: "rJlkOVXPnQNj8F3FD3_kwLVrqO0NydyxlvvWEtOReSo",
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased font-poppins">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KJ7WJLKJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <QueryProvider>
          <div className="font-sans text-gray-800 min-h-screen flex flex-col relative">
            <Navbar />
            <main className="grow min-h-screen">{children}</main>
            <Footer />
            <Suspense fallback={null}>
              <DeferredWidgets />
            </Suspense>
          </div>
        </QueryProvider>
      </body>
    </html>
  );
}
