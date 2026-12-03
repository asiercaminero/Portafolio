import { profile, contactLinks } from "@/content/profile";
import { Frame, Label } from "@/components/ui/primitives";
import { SplitReveal } from "@/components/fx/Interactive";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactBlock";

/** Contacto: titular grande, correo y formulario mínimo. Solo se muestra si hay un correo público. */
export function ContactSection({ inline = false }: { inline?: boolean }) {
  const email = profile.contact.email;
  if (!email) return null;
  const others = contactLinks.filter((l) => l.key !== "email");

  return (
    <section id="contacto" aria-labelledby="contacto-t" className="scroll-mt-24">
      <Frame className={`grid gap-16 md:grid-cols-12 md:gap-10 ${inline ? "py-20 md:py-28" : "pb-12 pt-36 md:pt-48"}`}>
        <div className="md:col-span-6">
          <Label>Contacto</Label>
          {inline ? (
            <h2 id="contacto-t" className="t-display mt-8 max-w-[10ch]">
              <SplitReveal text="Hablemos de proyectos." />
            </h2>
          ) : (
            <h1 id="contacto-t" className="t-display mt-8 max-w-[10ch]">
              <SplitReveal text="Hablemos de proyectos." immediate delay={0.1} />
            </h1>
          )}
          <Reveal immediate={!inline} delay={0.4} className="mt-10">
            <p className="t-body max-w-[26rem] text-mist">Para colaborar, preguntar por un proyecto o proponer una idea.</p>
            <a href={`mailto:${email}`} className="t-title link-ghost mt-8 inline-block break-all text-bone">
              {email}
            </a>
            {others.length > 0 && (
              <ul className="mt-6 grid gap-3">
                {others.map((l) => (
                  <li key={l.key}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="t-nav link-ghost text-ash hover:text-bone">
                      {l.label} ↗<span className="sr-only"> (se abre en una pestaña nueva)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
        <Reveal immediate={!inline} delay={0.5} className="md:col-span-5 md:col-start-8 md:pt-24">
          <ContactForm email={email} />
        </Reveal>
      </Frame>
    </section>
  );
}
