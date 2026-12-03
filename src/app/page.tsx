import Image from "next/image";
import { chronological, projectNumber, projects } from "@/content/projects";
import { awards } from "@/content/achievements";
import { projectMedia } from "@/lib/media";
import { Button, Frame, Label, SectionTitle, SpecRail, TextLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectChapter } from "@/components/projects/ProjectChapter";
import { AwardRows } from "@/components/projects/AwardRows";
import { ContactSection } from "@/components/contact/ContactSection";

const pad = (n: number) => String(n).padStart(2, "0");

export default function HomePage() {
  const total = pad(projects.length);
  const drones = projects.filter((p) => p.category === "drones").length;

  // Ficha técnica: solo cifras reales, derivadas del contenido siempre que es posible.
  const specs = [
    { value: pad(projects.length), label: "Proyectos documentados" },
    { value: pad(drones), label: "Drones FPV construidos desde cero" },
    { value: "5 pulgadas", label: "Formato de los dos drones" },
    { value: pad(awards.length), label: "Concursos de innovación con Electrobump, en equipo" },
    { value: "1.º", label: "Puesto en YouLead, Valencia" },
    { value: "2.000 €", label: "Premio de Making Cities 2030 para el centro educativo" },
  ];

  return (
    <>
      {/* ── Hero: pieza a la izquierda, título a la derecha ── */}
      <section aria-labelledby="hero-title" className="grid md:min-h-[100svh] md:grid-cols-2">
        <figure className="relative h-[58svh] min-h-[360px] overflow-hidden bg-lab-white md:h-auto">
          <Image
            src="/images/projects/electrobump/baden-medidas.webp"
            alt="Modelo digital del badén de Electrobump con sus cotas en milímetros."
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-[50%_45%]"
          />
          <figcaption className="t-nav absolute bottom-5 left-5 right-5 text-machine-gray md:bottom-10 md:left-10">
            Fig. 01 · Modelo del badén · Equipo Electrobump
          </figcaption>
        </figure>

        <div className="flex flex-col justify-end px-5 pb-14 pt-10 md:px-10 md:pb-20 md:pt-[140px]">
          <Reveal immediate>
            <Label>Automatización y Robótica Industrial</Label>
            <h1 id="hero-title" className="t-display mt-8">
              Asier
              <br />
              Caminero
            </h1>
            <p className="t-body mt-8 max-w-[30rem] text-pretty">
              Dos drones FPV montados pieza a pieza, un robot móvil con ESP32 y Electrobump, una propuesta de energía
              urbana que defendimos en equipo en dos concursos de innovación.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/proyectos">Ver proyectos</Button>
              <TextLink href="/reconocimientos">Concursos</TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Ficha técnica: lámina a la izquierda, raíl a la derecha ── */}
      <section aria-labelledby="ficha" className="grid border-t border-calibration-gray md:grid-cols-2">
        <figure className="relative h-[50svh] min-h-[320px] overflow-hidden bg-lab-white md:h-auto">
          <Image
            src="/images/projects/electrobump/bocetos.webp"
            alt="Hoja de bocetos a lápiz con las piezas de MDF y goma EVA de la maqueta del badén, con sus medidas."
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain p-5 md:p-10"
          />
          <figcaption className="t-nav absolute bottom-5 left-5 right-5 text-machine-gray md:bottom-10 md:left-10">
            Fig. 02 · Bocetos de la maqueta
          </figcaption>
        </figure>
        <div className="px-5 py-16 md:px-10 md:py-24">
          <Label className="text-right">Ficha técnica</Label>
          <h2 id="ficha" className="t-stat ml-auto mt-8 max-w-[14ch] text-right text-balance">
            Proyectos para tocar, volar o conducir.
          </h2>
          <SpecRail rows={specs} className="mt-12" />
        </div>
      </section>

      {/* ── Proyectos: capítulos negros a sangre ── */}
      <section aria-labelledby="proyectos" className="border-t border-calibration-gray">
        <Frame className="py-24 md:py-32">
          <SectionTitle label={`Proyectos · ${total}`} id="proyectos" title="Del papel al taller.">
            Una idea de energía urbana, dos drones y un robot. Cada proyecto empieza donde terminó el anterior.
          </SectionTitle>
        </Frame>
      </section>
      {chronological.map((p, i) => (
        <ProjectChapter
          key={p.slug}
          project={p}
          cover={projectMedia(p).cover}
          number={projectNumber(p.slug)}
          total={total}
          priority={i === 0}
        />
      ))}

      {/* ── Concursos ── */}
      <section aria-labelledby="concursos">
        <Frame className="py-24 md:py-32">
          <SectionTitle label="Concursos" id="concursos" title="Electrobump, en dos escenarios.">
            Una propuesta conceptual de badenes que aprovechan la energía del paso de los coches, presentada en equipo en
            Bilbao y en Valencia. Los reconocimientos pertenecen a los cuatro miembros del equipo.
          </SectionTitle>
          <div className="mt-16 md:mt-20">
            <AwardRows awards={awards} />
          </div>
        </Frame>
      </section>

      <ContactSection />
    </>
  );
}
