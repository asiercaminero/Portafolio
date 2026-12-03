import Link from "next/link";
import { nav } from "@/lib/site";
import { profile, contactLinks } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto grid max-w-[1280px] gap-14 px-6 pb-12 pt-28 md:grid-cols-12 md:px-10 md:pt-40">
        <div className="md:col-span-6">
          <p className="display text-[clamp(2.6rem,5vw,4.4rem)]">{profile.headline}</p>
          <p className="lede mt-6 max-w-sm text-fg-2">
            {profile.occupation} en {profile.location}. Este portafolio crece con cada proyecto nuevo: vuelve pronto.
          </p>
        </div>
        <nav aria-label="Pie de página" className="grid gap-10 sm:grid-cols-2 md:col-span-6">
          <div>
            <p className="label mb-5">Secciones</p>
            <ul className="grid gap-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline text-[0.95rem] text-fg-3 transition-colors hover:text-fg">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {contactLinks.length > 0 && (
            <div>
              <p className="label mb-5">Contacto</p>
              <ul className="grid gap-2.5">
                {contactLinks.map((c) => (
                  <li key={c.key}>
                    <a
                      href={c.href}
                      className="link-underline text-[0.95rem] text-fg-3 transition-colors hover:text-fg"
                      rel="noopener noreferrer"
                      target={c.key === "email" ? undefined : "_blank"}
                    >
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </nav>
      </div>
      <p
        aria-hidden
        className="display pointer-events-none mx-auto max-w-[1280px] select-none whitespace-nowrap px-4 text-center leading-[0.9] tracking-[-0.03em] text-fg"
        style={{ fontSize: "clamp(2.6rem, 10.4vw, 9.6rem)" }}
      >
        {profile.name}
      </p>
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-6 py-8 md:px-10">
        <p className="label">© {profile.name}</p>
        <p className="label">Bizkaia · Diseñado y construido como espacio en evolución</p>
      </div>
    </footer>
  );
}
