import Link from "next/link";
import { projectNumber, projects } from "@/content/projects";
import { awards } from "@/content/achievements";
import { profile, hasContact } from "@/content/profile";
import { education } from "@/content/education";
import { skillGroups } from "@/content/skills";
import { projectVisual } from "@/lib/media";
import { Button, Frame, GhostLink, Label, SectionHead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Constellation } from "@/components/fx/Constellation";
import { Magnetic, Marquee, ScrollText, SplitReveal } from "@/components/fx/Interactive";
import { ProjectFeature } from "@/components/projects/ProjectFeature";
import { AwardList, StatRow } from "@/components/projects/AwardList";

export default function HomePage() {
  const drones = projects.filter((p) => p.category === "drones").length;
  const current = education[0];

  // Herramientas aplicadas en proyectos reales (nivel «práctica»).
  const tools = skillGroups.flatMap((g) => g.skills).filter((s) => s.level === "practica").map((s) => s.name);

  return (
    <>
      {/* ── 1. Apertura: el trabajo, no la persona ── */}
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
          <Reveal immediate delay={0.7} className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
            <p className="t-body max-w-[30rem] text-mist text-pretty md:col-span-6">
              Dos drones FPV de 5″ montados pieza a pieza, un robot con ESP32 y Electrobump, una propuesta de energía
              urbana premiada en equipo en dos concursos de innovación.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-6 md:justify-end">
              <Magnetic>
                <Button href="#proyectos">Ver proyectos</Button>
              </Magnetic>
              <GhostLink href="#logros">Logros</GhostLink>
            </div>
          </Reveal>
        </Frame>
      </section>

      {/* ── 2. Banda con los nombres de los proyectos ── */}
      <Marquee
        speed={36}
        className="py-10"
        items={projects.map((p) => (
          <Link key={p.slug} href={`/proyectos/${p.slug}`} className="t-heading-lg whitespace-nowrap text-ash transition-colors hover:text-bone">
            {p.title}
          </Link>
        ))}
      />

      {/* ── 3. Proyectos, del más reciente al más antiguo ── */}
      <section id="proyectos" aria-labelledby="proyectos-t" className="scroll-mt-10 pt-24 md:pt-36">
        <Frame>
          <SectionHead id="proyectos-t" label={`Proyectos · ${String(projects.length).padStart(2, "0")}`} title="Del primer boceto al primer vuelo.">
            {drones} drones, un robot y una idea de energía urbana. Cada proyecto empieza donde terminó el anterior.
          </SectionHead>
        </Frame>
        <div className="mt-8 md:mt-12">
          {projects.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} visual={projectVisual(p)} number={projectNumber(p.slug)} index={i} priority={i === 0} />
          ))}
        </div>
      </section>

      {/* ── 4. Logros ── */}
      <section id="logros" aria-labelledby="logros-t" className="scroll-mt-10 py-24 md:py-36">
        <Frame>
          <SectionHead id="logros-t" label="Logros · en equipo" title="Electrobump, en dos escenarios.">
            Una propuesta conceptual de badenes que aprovechan la energía del paso de los coches, presentada en Bilbao y en
            Valencia. Los reconocimientos pertenecen a los cuatro miembros del equipo.
          </SectionHead>
          <div className="mt-20 md:mt-28">
            <StatRow
              stats={[
                { value: String(awards.length).padStart(2, "0"), label: "Concursos de innovación con Electrobump" },
                { value: "1.º", label: "Puesto en YouLead, Valencia" },
                { value: "2.000 €", label: "Premio de Making Cities 2030, para el centro educativo" },
              ]}
            />
          </div>
          <div className="mt-24 md:mt-32">
            <AwardList awards={awards} />
          </div>
        </Frame>
      </section>

      {/* ── 5. Herramientas aplicadas ── */}
      <section aria-labelledby="herramientas-t" className="py-16 md:py-24">
        <Frame className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label>Herramientas · aplicadas en proyectos</Label>
            <h2 id="herramientas-t" className="t-heading mt-5">
              <SplitReveal text="Con las manos dentro." />
            </h2>
          </div>
          <GhostLink href="/competencias">Todas las competencias</GhostLink>
        </Frame>
        <Marquee
          speed={48}
          className="mt-12"
          items={tools.map((t) => (
            <span key={t} className="t-subheading whitespace-nowrap text-mist">
              {t}
            </span>
          ))}
        />
      </section>

      {/* ── 6. Sobre mí: breve y al final ── */}
      <section aria-labelledby="sobre-t" className="py-24 md:py-36">
        <Frame className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Label>Sobre mí</Label>
            <h2 id="sobre-t" className="sr-only">
              Sobre mí
            </h2>
          </div>
          <div className="md:col-span-8">
            <ScrollText
              className="t-subheading text-balance"
              text="Estudio Automatización* y* Robótica* Industrial* y aprendo como mejor sé: con las manos dentro del proyecto. Monto y reparo mis propios drones, he construido un robot con ESP32 y, en equipo, llevamos una idea de energía urbana a dos concursos."
            />
            <dl className="mt-16 grid gap-10 sm:grid-cols-2">
              {current && (
                <div>
                  <dt className="t-label text-ash">Formación actual</dt>
                  <dd className="t-title mt-3">{current.title}</dd>
                  <dd className="t-small mt-1 text-ash">
                    {current.center} · {current.status.toLowerCase()}
                  </dd>
                </div>
              )}
              <div>
                <dt className="t-label text-ash">Idiomas</dt>
                <dd className="t-title mt-3">{profile.languages.map((l) => l.name).join(" · ")}</dd>
                <dd className="t-small mt-1 text-ash">{profile.languagesNote}</dd>
              </div>
            </dl>
            <p className="mt-12 flex flex-wrap gap-x-8 gap-y-4">
              <GhostLink href="/formacion">Formación</GhostLink>
              <GhostLink href="/trayectoria">Trayectoria</GhostLink>
            </p>
          </div>
        </Frame>
      </section>

      {/* ── 7. Contacto ── */}
      {hasContact && (
        <section aria-labelledby="contacto-t" className="relative overflow-hidden py-28 md:py-40">
          <div aria-hidden className="absolute inset-0 opacity-70">
            <Constellation seed={29} count={700} motes={60} spread={1.2} />
          </div>
          <Frame className="relative text-center">
            <Label>Contacto</Label>
            <h2 id="contacto-t" className="t-display mx-auto mt-8 max-w-[12ch]">
              <SplitReveal text="¿Hablamos de proyectos?" />
            </h2>
            <Reveal delay={0.3} className="mt-12 flex flex-col items-center gap-6">
              <Magnetic>
                <Button href="/contacto">Escribir un mensaje</Button>
              </Magnetic>
              <a href={`mailto:${profile.contact.email}`} className="t-title link-ghost text-mist hover:text-bone">
                {profile.contact.email}
              </a>
            </Reveal>
          </Frame>
        </section>
      )}
    </>
  );
}
