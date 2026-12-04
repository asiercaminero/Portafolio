import { profile, contactLinks } from "@/content/profile";
import { Frame, Label } from "@/components/ui/primitives";
import { SplitReveal } from "@/components/fx/Interactive";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm, EmailCard } from "./ContactBlock";

/** Contacto: titular grande, correo y formulario mínimo. Solo se muestra si hay un correo público. */
export function ContactSection({ inline = false }: { inline?: boolean }) {
  const email = profile.contact.email;
  if (!email) return null;
  const others = contactLinks.filter((l) => l.key !== "email");

  return (
    <section id="contacto" aria-labelledby="contacto-t" className="scroll-mt-24">
      <Frame className={`grid items-center gap-14 md:grid-cols-12 md:gap-10 ${inline ? "py-20 md:py-28" : "pb-12 pt-36 md:pt-48"}`}>
        <div className="md:col-span-5">
          <Label>Contacto</Label>
          {inline ? (
            <h2 id="contacto-t" className="t-heading-lg mt-6 max-w-[12ch]">
              <SplitReveal text="Hablemos de proyectos." />
            </h2>
          ) : (
            <h1 id="contacto-t" className="t-heading-lg mt-6 max-w-[12ch]">
              <SplitReveal text="Hablemos de proyectos." immediate delay={0.1} />
            </h1>
          )}
          <Reveal immediate={!inline} delay={0.3} className="mt-6">
            <p className="t-body max-w-[24rem] text-mist">Escríbeme con el formulario o directamente a mi correo.</p>
          </Reveal>
          <Reveal immediate={!inline} delay={0.4} className="mt-10 max-w-[30rem]">
            <EmailCard email={email} />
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
        <Reveal immediate={!inline} delay={0.5} className="md:col-span-6 md:col-start-7">
          <div className="rounded-[28px] border border-white/10 bg-[#0a0a0a]/90 p-6 backdrop-blur-xl md:p-10">
            <ContactForm email={email} />
          </div>
        </Reveal>
      </Frame>
    </section>
  );
}
