import Link from "next/link";
import { projects, getProject } from "@/content/projects";
import { awards } from "@/content/achievements";
import { profile, hasContact } from "@/content/profile";
import { education, experience } from "@/content/education";
import { Button, Chips, Frame, GhostLink, Label, SectionHead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Constellation } from "@/components/fx/Constellation";
import { Magnetic, Marquee, ScrollText, SplitReveal } from "@/components/fx/Interactive";
import { ProjectList } from "@/components/projects/ProjectList";
import { AwardShowcase } from "@/components/projects/AwardShowcase";
import { StatRow } from "@/components/projects/AwardList";
import { SkillGroups } from "@/components/home/SkillGroups";
import { ContactSection } from "@/components/contact/ContactSection";
import { HashScroll } from "@/components/home/HashScroll";

/**
 * Todo el portafolio en una sola página, hacia abajo.
 * El menú de arriba salta a cada sección; solo los proyectos tienen página propia.
 */
export default function HomePage() {
  const drones = projects.filter((p) => p.category === "drones").length;

  return (
    <>
      <HashScroll />
      {/* ── Apertura ── */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[60%] opacity-60 md:inset-y-0 md:left-[38%] md:h-auto md:opacity-100">
          <Constellation seed={11} count={1500} motes={110} spread={0.95} />
        </div>
        <Frame className="relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:pb-24">
          <Reveal immediate y={12}>
            <Label>Automatización · Robótica · Drones FPV</Label>
          </Reveal>
          <h1 id="hero-title" className="t-display mt-8 max-w-[11ch]">
            <SplitReveal text={"Proyectos que\nvuelan, ruedan\ny compiten."} immediate delay={0.15} />
          </h1>
          <Reveal immediate delay={0.7} className="mt-12">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Magnetic>
                <Button href="#proyectos">Ver proyectos</Button>
              </Magnetic>
              <GhostLink href="#concursos">Concursos</GhostLink>
            </div>
          </Reveal>
        </Frame>
      </section>

      <Marquee
        speed={36}
        className="py-10"
        items={projects.map((p) => (
          <Link key={p.slug} href={`/proyectos/${p.slug}`} className="t-heading-lg whitespace-nowrap text-ash transition-colors hover:text-bone">
            {p.title}
          </Link>
        ))}
      />

      {/* ── Proyectos ── */}
      <section id="proyectos" aria-labelledby="proyectos-t" className="scroll-mt-24 py-20 md:py-28">
        <Frame>
          <SectionHead id="proyectos-t" label={`Proyectos · ${String(projects.length).padStart(2, "0")}`} title="Del primer boceto al primer vuelo.">
            {drones} drones, un robot y una idea de energía urbana.
          </SectionHead>
          <div className="mt-14 md:mt-20">
            <ProjectList projects={projects} />
          </div>
        </Frame>
      </section>

      {/* ── Concursos ── */}
      <section id="concursos" aria-labelledby="concursos-t" className="scroll-mt-24 py-20 md:py-28">
        <Frame>
          <SectionHead id="concursos-t" label="Concursos · en equipo" title="Dos concursos, dos premios.">
            Con Electrobump, junto a tres compañeros de Bachillerato. Los premios son de los cuatro.
          </SectionHead>
          <div className="mt-14 md:mt-20">
            <StatRow
              stats={[
                { value: String(awards.length).padStart(2, "0"), label: "Concursos de innovación con Electrobump" },
                { value: "1.º", label: "Puesto en YouLead, Valencia" },
                { value: "2.000 €", label: "Premio de Making Cities 2030, para el centro educativo" },
              ]}
            />
          </div>
          <div className="mt-14 md:mt-20">
            <AwardShowcase awards={awards} />
          </div>
        </Frame>
      </section>

      {/* ── Competencias ── */}
      <section id="competencias" aria-labelledby="competencias-t" className="scroll-mt-24 py-20 md:py-28">
        <Frame>
          <SectionHead id="competencias-t" label="Competencias" title="Lo que sé hacer, y lo que estoy aprendiendo." />
          <div className="mt-14 md:mt-16">
            <SkillGroups />
          </div>
        </Frame>
      </section>

      {/* ── Sobre mí: formación e idiomas ── */}
      <section id="sobre-mi" aria-labelledby="sobre-t" className="scroll-mt-24 py-20 md:py-28">
        <Frame>
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Label>Sobre mí</Label>
              <h2 id="sobre-t" className="sr-only">
                Sobre mí
              </h2>
            </div>
            <ScrollText
              className="t-subheading text-balance md:col-span-8"
              text="Estudio Automatización* y* Robótica* Industrial* y aprendo con las manos dentro del proyecto: drones, un robot y una idea que llegó a dos concursos."
            />
          </div>

          {/* Formación */}
          <div id="formacion" className="mt-20 grid scroll-mt-24 gap-10 md:mt-28 md:grid-cols-12">
            <h3 className="t-heading md:col-span-4">Formación</h3>
            <ol className="grid gap-12 md:col-span-8">
              {education.map((e) => {
                const related = (e.relatedProjects ?? []).map(getProject).filter((p) => p !== undefined);
                return (
                  <Reveal as="li" key={e.id}>
                    <p className="t-label text-ash">
                      {[e.center, e.kind, e.status, e.language && `En ${e.language.toLowerCase()}`, e.period].filter(Boolean).join(" · ")}
                    </p>
                    <p className="t-subheading mt-3">{e.title}</p>
                    {e.areas && <Chips items={e.areas} className="mt-5" />}
                    {related.length > 0 && (
                      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                        {related.map((p) => (
                          <Link key={p.slug} href={`/proyectos/${p.slug}`} className="t-nav link-ghost text-bone">
                            {p.title} →
                          </Link>
                        ))}
                      </p>
                    )}
                  </Reveal>
                );
              })}
              {experience.map((x) => (
                <Reveal as="li" key={x.id}>
                  <p className="t-label text-spark">{x.period}</p>
                  <p className="t-subheading mt-3">
                    {x.role} · {x.company}
                  </p>
                  {x.description?.[0] && <p className="t-body mt-4 max-w-[40rem] text-mist">{x.description[0]}</p>}
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Idiomas */}
          <div className="mt-20 grid gap-10 md:mt-24 md:grid-cols-12">
            <div className="md:col-span-4">
              <h3 className="t-heading">Idiomas</h3>
            </div>
            <dl className="grid gap-8 sm:grid-cols-3 md:col-span-8">
              {profile.languages.map((l, i) => (
                <Reveal key={l.name} delay={i * 0.08}>
                  <dt className="t-subheading">{l.name}</dt>
                  <dd className="t-label mt-3 text-spark">{l.level}</dd>
                  {"note" in l && l.note && <dd className="t-small mt-2 text-ash">{l.note}</dd>}
                </Reveal>
              ))}
            </dl>
          </div>
        </Frame>
      </section>

      {/* ── Contacto ── */}
      {hasContact && (
        <div className="relative overflow-hidden">
          <div aria-hidden className="absolute inset-0 opacity-50">
            <Constellation seed={29} count={700} motes={60} spread={1.2} />
          </div>
          <div className="relative">
            <ContactSection inline />
          </div>
        </div>
      )}
    </>
  );
}
