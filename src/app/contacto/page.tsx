import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasContact } from "@/content/profile";
import { ContactSection } from "@/components/contact/ContactSection";

/**
 * Esta página solo existe si hay datos de contacto en src/content/profile.ts.
 * Mientras no los haya, devuelve 404 y no aparece en el menú ni en el sitemap.
 */
export const metadata: Metadata = {
  title: "Contacto",
  description: "Formas de contactar con Asier Caminero.",
  alternates: { canonical: "/contacto" },
  robots: hasContact ? undefined : { index: false },
};

export default function ContactPage() {
  if (!hasContact) notFound();
  return (
    <div className="pt-[72px] md:pt-[98px]">
      <ContactSection headingLevel="h1" />
    </div>
  );
}
