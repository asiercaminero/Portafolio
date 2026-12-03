import Link from "next/link";
import { profile, hasContact } from "@/content/profile";
import { projects } from "@/content/projects";
import { nav } from "@/lib/site";
import { Frame } from "@/components/ui/primitives";
import { Logo } from "@/components/layout/SiteHeader";

/** Pie: enlaces agrupados flotando sobre el vacío, sin reglas ni cajas. */
export function SiteFooter() {
  return (
    <footer className="pb-10 pt-24 md:pt-32">
      <Frame>
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Link href="/" aria-label="Asier Caminero, inicio">
              <Logo />
            </Link>
            <p className="t-small mt-5 max-w-[22rem] text-ash">{profile.occupation}.</p>
          </div>

          <nav aria-label="Secciones" className="md:col-span-2">
            <p className="t-label text-ash">Secciones</p>
            <ul className="mt-5 grid gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="t-small link-ghost text-mist hover:text-bone">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Proyectos" className="md:col-span-2">
            <p className="t-label text-ash">Proyectos</p>
            <ul className="mt-5 grid gap-3">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/proyectos/${p.slug}`} className="t-small link-ghost text-mist hover:text-bone">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {hasContact && (
            <div className="md:col-span-3">
              <p className="t-label text-ash">Contacto</p>
              <ul className="mt-5 grid gap-3">
                <li>
                  <a href={`mailto:${profile.contact.email}`} className="t-small link-ghost break-all text-mist hover:text-bone">
                    {profile.contact.email}
                  </a>
                </li>
                <li>
                  <Link href="/#contacto" className="t-small link-ghost text-mist hover:text-bone">
                    Escribir un mensaje
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>

        <div className="t-small mt-20 flex flex-wrap justify-between gap-4 text-ash">
          <p>© Asier Caminero</p>
          <p>Portafolio en evolución</p>
        </div>
      </Frame>
    </footer>
  );
}
