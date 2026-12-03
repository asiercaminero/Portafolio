import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { education } from "@/content/education";
import { ArrowLink, Container, FactList, PageIntro } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "Asier Caminero, 19 años, estudiante de Automatización y Robótica Industrial en FP Barakaldo. Curiosidad por la tecnología, la electrónica y el desarrollo de proyectos prácticos.",
  alternates: { canonical: "/sobre-mi" },
};

export default function AboutPage() {
  const current = education[0];
  const facts = [
    { label: "Ubicación", value: profile.location },
    { label: "Estudios", value: current.title },
    { label: "Centro", value: current.center },
    { label: "Idiomas", value: profile.languages.map((l) => l.name).join(", ") },
  ];

  return (
    <>
      <PageIntro
        index="02"
        eyebrow="Sobre mí"
        title={
          <>
            De la curiosidad
            <br />
            <span className="text-fg-3">a la práctica.</span>
          </>
        }
      />

      <Container className="mt-16 md:mt-24">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-6 md:col-start-4">
            <div className="prose-body text-xl leading-relaxed text-fg-2 text-pretty md:text-2xl md:leading-snug">
              <p className="text-fg">{profile.about[0]}</p>
              {[profile.about[1], profile.about[3]].map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <div className="md:col-span-3">
            <FactList facts={facts} columns={1} />
          </div>
        </div>
      </Container>

      <Container className="mt-28">
        <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-12">
          <h2 className="label md:col-span-3">Cómo trabajo</h2>
          <ol className="grid gap-px border-y border-line bg-line sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
            {profile.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="bg-bg p-6">
                <p className="label tabular-nums text-spark">{String(i + 1).padStart(2, "0")}</p>
                <p className="display mt-10 text-2xl">{v.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>

      <Container className="mt-28">
        <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-12">
          <h2 className="label md:col-span-3">Seguir leyendo</h2>
          <ul className="grid gap-4 sm:grid-cols-2 md:col-span-9 lg:grid-cols-4">
            {[
              { href: "/proyectos", label: "Proyectos" },
              { href: "/competencias", label: "Competencias" },
              { href: "/formacion", label: "Formación e idiomas" },
              { href: "/reconocimientos", label: "Concursos" },
            ].map((l) => (
              <li key={l.href} className="border-b border-line pb-4">
                <ArrowLink href={l.href}>{l.label}</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </>
  );
}
