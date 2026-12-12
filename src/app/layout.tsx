import type { Metadata } from "next";
import { Header, Toaster } from "@/components";
import { site } from "@/content";

import "./globals.css";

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
    <html lang="es">
      <body className="flex min-h-screen w-full flex-col items-center overflow-x-hidden bg-gray-200">
        <Header />
        <main className="flex w-full flex-col items-center">{children}</main>
        <Toaster />
        <footer className="text_sm py-8 text-center text-gray-400">
          © {new Date().getFullYear()} Mateo Pedehontaa · matdev.site
        </footer>
      </body>
    </html>
  );
}
