import { profile } from "@/content/profile";
import { Frame, Label } from "@/components/ui/primitives";
import { ContactForm } from "./ContactBlock";

/** Zona de contacto sobre blanco. Solo se muestra si hay correo público. */
export function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const email = profile.contact.email;
  if (!email) return null;
  const H = headingLevel;
  return (
    <section aria-labelledby="contacto-titulo" className="border-t border-calibration-gray">
      <Frame className="grid gap-14 py-24 md:grid-cols-12 md:gap-10 md:py-32">
        <div className="md:col-span-5">
          <Label>Contacto</Label>
          <H id="contacto-titulo" className={`${headingLevel === "h1" ? "t-display" : "t-stat"} mt-8 max-w-[12ch] text-balance`}>
            Hablemos de proyectos.
          </H>
          <p className="t-body-lg mt-6 max-w-[28rem] text-pretty">
            Para proponer un proyecto, unas prácticas o simplemente preguntar por algo de lo que hay aquí.
          </p>
          <p className="mt-8">
            <a href={`mailto:${email}`} className="t-button underline-control break-all">
              {email}
            </a>
          </p>
        </div>
        <div className="md:col-span-6 md:col-start-7 md:pt-3">
          <ContactForm email={email} />
        </div>
      </Frame>
    </section>
  );
}
