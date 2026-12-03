import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/ui/Reveal";
import { ScrollProgress } from "@/components/fx/Interactive";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

// Geist sustituye a PP Neue Montreal: una sola familia, de 300 (texto) a 600 (etiquetas).
const montreal = Geist({ variable: "--font-montreal", subsets: ["latin"], weight: ["300", "400", "500", "600"] });
// Monoespaciada solo para los datos de las fichas técnicas.
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} · Portafolio`,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  authors: [{ name: siteName }],
  creator: siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName,
    title: `${siteName} · Portafolio`,
    description: siteDescription,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${montreal.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-void text-bone">
        <MotionProvider>
          <ScrollProgress />
          <SiteHeader />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
