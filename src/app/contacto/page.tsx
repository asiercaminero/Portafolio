import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { contactLinks, hasContact } from "@/content/profile";
import { Container, PageIntro } from "@/components/ui/primitives";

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
    <>
      <PageIntro index="09" eyebrow="Contacto" title="Contacto" lede="Si quieres hablar de algún proyecto o proponerme algo, puedes encontrarme aquí." />
      <Container className="mt-16">
        <ul className="border-t border-line">
          {contactLinks.map((c) => (
            <li key={c.key} className="border-b border-line">
              <a
                href={c.href}
                target={c.key === "email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-6"
              >
                <span className="label w-40">{c.label}</span>
                <span className="flex-1 truncate text-2xl font-medium group-hover:text-accent-text md:text-4xl">{c.value}</span>
                <ArrowUpRight className="h-6 w-6 text-fg-3 group-hover:text-accent-text" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
