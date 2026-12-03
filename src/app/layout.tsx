import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MotionProvider } from "@/components/ui/Reveal";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

// Sustitutos de la referencia: Inter por Neue Haas Grotesk y Space Grotesk por PP Neue Machina.
const haas = Inter({ variable: "--font-haas", subsets: ["latin"], weight: ["400", "500"] });
const machina = Space_Grotesk({ variable: "--font-machina-sub", subsets: ["latin"], weight: ["400"] });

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
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${haas.variable} ${machina.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-lab-white text-figure-black">
        <MotionProvider>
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
