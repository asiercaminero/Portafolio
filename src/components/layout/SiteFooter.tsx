import Link from "next/link";
import { nav } from "@/lib/site";
import { chronological } from "@/content/projects";
import { contactLinks, profile } from "@/content/profile";
import { Label } from "@/components/ui/primitives";

/** Matriz de navegación del pie: grupos densos, 40 px entre grupos. */
export function SiteFooter() {
  return (
    <footer className="border-t border-calibration-gray bg-lab-white text-figure-black">
      <div className="grid gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-24">
        <div className="md:col-span-4">
          <p className="t-nav">{profile.name}</p>
          <p className="t-body mt-5 max-w-[22rem] text-machine-gray">{profile.occupation}. Bizkaia.</p>
        </div>

        <nav aria-label="Pie de página" className="grid gap-10 sm:grid-cols-3 md:col-span-8">
          <div>
            <Label as="h2">Secciones</Label>
            <ul className="mt-5 grid gap-4">
              <li>
                <Link href="/" className="t-nav hover:text-machine-gray">
                  Inicio
                </Link>
              </li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="t-nav hover:text-machine-gray">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Label as="h2">Proyectos</Label>
            <ul className="mt-5 grid gap-4">
              {chronological.map((p) => (
                <li key={p.slug}>
                  <Link href={`/proyectos/${p.slug}`} className="t-body hover:text-machine-gray">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {contactLinks.length > 0 && (
            <div>
              <Label as="h2">Contacto</Label>
              <ul className="mt-5 grid gap-4">
                {contactLinks.map((c) => (
                  <li key={c.key}>
                    <a
                      href={c.href}
                      className="t-button underline-control break-all"
                      {...(c.key === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {c.value}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-calibration-gray px-5 py-6 md:px-10">
        <Label>© {profile.name}</Label>
        <Label>Portafolio en evolución</Label>
      </div>
    </footer>
  );
}
