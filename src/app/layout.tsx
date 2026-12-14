import type { Metadata } from "next";
import { Header } from "@/components";
import { site } from "@/content";

import "./globals.css";

/**
 * Enables the hidden-until-revealed state, then gives it back if the app
 * bundle never starts (failed chunk, blocked script), so content cannot stay hidden.
 */
const revealGate =
  'document.documentElement.classList.add("js");' +
  "setTimeout(function(){" +
  'if(!window.__revealReady)document.documentElement.classList.remove("js")' +
  "},3000)";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: "matdev",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The inline script adds a class before hydration, hence the suppressed warning.
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* Scroll reveals only hide content when scripts actually run. */}
        <script dangerouslySetInnerHTML={{ __html: revealGate }} />
      </head>
      <body className="flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-gray-200">
        <Header />
        <main className="flex w-full flex-col items-center">{children}</main>
        <footer className="text_sm py-8 text-center text-gray-400">
          © {new Date().getFullYear()} Mateo Pedehontaa · matdev.site
        </footer>
      </body>
    </html>
  );
}
