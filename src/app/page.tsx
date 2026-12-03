import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, chronological, projectNumber, projects } from "@/content/projects";
import { awards } from "@/content/achievements";
import { projectMedia } from "@/lib/media";
import { ArrowLink, Button, Container, SectionHeader } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover } from "@/components/projects/ProjectCard";
import { CountUp, SplitReveal } from "@/components/fx/Interactive";
import { Constellation } from "@/components/fx/Constellation";

export default function HomePage() {
  const order = ["electrobump", "fpv-drone-01", "fpv-drone-02", "esp32-robot"];
  const list = chronological
    .filter((p) => p.featured)
    .sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const total = String(projects.length).padStart(2, "0");
  const drones = projects.filter((p) => p.category === "drones").length;

  // Ficha técnica: solo cifras reales, derivadas del contenido siempre que es posible.
  const specs: { value: string; label: string; count?: boolean }[] = [
    { value: String(projects.length), label: "Proyectos documentados", count: true },
    { value: String(drones), label: "Drones FPV construidos desde cero", count: true },
    { value: String(awards.length), label: "Concursos de innovación con Electrobump, en equipo", count: true },
    { value: "1.º", label: "Puesto en YouLead, Valencia" },
    { value: "2.000 €", label: "Premio de Making Cities 2030 para el centro educativo", count: true },
  ];

  return (
    <>
      {/* ── Hero: lámina a la izquierda, título a la derecha ── */}
      <section aria-labelledby="hero-title" className="grid min-h-[100svh] md:grid-cols-2">
        <div className="relative h-[48svh] overflow-hidden bg-bg-3 md:h-auto">
          <Constellation seed={11} count={1500} motes={60} spread={0.9} />
          <p className="label absolute left-6 top-28 md:left-10">Fig. 01 · Ilustración generativa</p>
          <p className="label absolute bottom-6 left-6 md:left-10">Automatización · Robótica · Drones FPV</p>
        </div>

        <div className="flex flex-col justify-end px-6 pb-14 pt-12 md:px-10 md:pb-20 md:pt-32">
          <h1 id="hero-title" className="display text-[clamp(3.2rem,8.4vw,7.6rem)]">
            <span className="block">
              <SplitReveal text="Asier" immediate delay={0.1} />
            </span>
            <span className="block">
              <SplitReveal text="Caminero" immediate delay={0.2} />
            </span>
          </h1>
          <Reveal immediate delay={0.45}>
            <p className="mt-8 max-w-[34rem] text-[1rem] leading-[1.5] text-fg-2 text-pretty">
              Automatización y Robótica Industrial. Dos drones FPV montados pieza a pieza, un robot móvil con ESP32 y
              Electrobump, una propuesta de energía urbana que defendimos en equipo en dos concursos de innovación.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Button href="/proyectos">Ver proyectos</Button>
              <ArrowLink href="/reconocimientos">Concursos</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Ficha técnica ──────────────────────────────────── */}
      <section aria-labelledby="ficha" className="border-t border-line">
        <Container className="grid gap-14 py-24 md:grid-cols-12 md:py-32">
          <div className="md:col-span-5">
            <p className="label">Ficha técnica</p>
            <h2 id="ficha" className="display mt-8 text-[clamp(2.2rem,4.4vw,3.6rem)] text-balance">
              Proyectos que se pueden tocar, volar o conducir.
            </h2>
          </div>
          <dl className="md:col-span-6 md:col-start-7">
            {specs.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.06}
                className="flex items-baseline justify-between gap-6 border-t border-line py-5 text-right last:border-b"
              >
                <dt className="max-w-[16rem] text-left text-[0.95rem] leading-snug text-fg-3">{s.label}</dt>
                <dd className="font-display text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.1] tabular-nums">
                  {s.count ? <CountUp value={s.value} className="whitespace-nowrap" /> : s.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      {/* ── Proyectos: capítulos negros a sangre ───────────── */}
      <section aria-labelledby="proyectos" className="dark bg-bg text-fg">
        <Container className="flex flex-wrap items-end justify-between gap-6 pb-14 pt-24 md:pt-32">
          <div>
            <p className="label">Proyectos · {total}</p>
            <h2 id="proyectos" className="display mt-8 text-[clamp(2.4rem,5.6vw,4.8rem)]">
              <SplitReveal text="Del papel al taller." />
            </h2>
          </div>
          <ArrowLink href="/proyectos">Todos los proyectos</ArrowLink>
        </Container>

        <ol>
          {list.map((p, i) => {
            const n = projectNumber(p.slug);
            const count = p.awards?.length ?? 0;
            return (
              <li key={p.slug} className="border-t border-line">
                <Link href={`/proyectos/${p.slug}`} className="group block">
                  <div className="relative h-[62svh] min-h-[380px] overflow-hidden md:h-[78svh]">
                    <ProjectCover
                      project={p}
                      cover={projectMedia(p).cover}
                      number={n}
                      priority={i === 0}
                      sizes="100vw"
                      className="h-full w-full rounded-none"
                    />
                  </div>
                  <Container className="grid gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-14">
                    <div className="md:col-span-5">
                      <p className="label flex flex-wrap gap-x-4 gap-y-1">
                        <span className="text-fg">
                          {n} / {total}
                        </span>
                        <span>{categories[p.category]}</span>
                        <span>{p.dateLabel}</span>
                      </p>
                      <h3 className="display mt-5 text-[clamp(1.75rem,3.2vw,2.6rem)] leading-[1.11]">{p.title}</h3>
                    </div>
                    <div className="md:col-span-5">
                      <p className="text-[1.0625rem] leading-[1.6] text-fg-2 text-pretty">{p.summary}</p>
                      {count > 0 && <p className="label mt-5">{count} reconocimientos, en equipo</p>}
                    </div>
                    <div className="md:col-span-2 md:flex md:items-end md:justify-end">
                      <span className="inline-flex items-center gap-2 font-display text-[0.8125rem] uppercase tracking-[0.02em] text-fg-3 transition-colors group-hover:text-fg">
                        <span className="link-underline">Ver proyecto</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
                      </span>
                    </div>
                  </Container>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ── Concursos ──────────────────────────────────────── */}
      <section aria-labelledby="concursos" className="py-24 md:py-32">
        <Container>
          <SectionHeader
            id="concursos"
            eyebrow="Concursos"
            title="Electrobump, en dos escenarios."
            action={<ArrowLink href="/reconocimientos">La historia completa</ArrowLink>}
          >
            Una propuesta conceptual de badenes que aprovechan la energía del paso de los coches, presentada en equipo
            en Bilbao y en Valencia.
          </SectionHeader>

          <ol className="mt-20 border-b border-line">
            {awards.map((a, i) => (
              <Reveal as="li" key={a.id} delay={i * 0.08}>
                <Link
                  href={`/reconocimientos#${a.id}`}
                  className="group grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10"
                >
                  <p className="label md:col-span-2">
                    {a.year} · {a.place}
                  </p>
                  <div className="md:col-span-6">
                    <h3 className="display text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-2">
                      {a.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] text-fg-3">{a.organization}</p>
                  </div>
                  <div className="md:col-span-4 md:text-right">
                    <p className="text-[1.375rem] leading-[1.15] tracking-[-0.01em]">{a.recognition}</p>
                    {a.prize && <p className="label mt-4 text-fg">{a.prize}</p>}
                    {a.prizeNote && <p className="mt-2 text-[0.9rem] leading-snug text-fg-3">{a.prizeNote}</p>}
                  </div>
                </Link>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
