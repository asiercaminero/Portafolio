import type { Metadata } from "next";
import Link from "next/link";
import { timeline, timelineKinds } from "@/content/timeline";
import type { TimelineEntry } from "@/content/types";
import { Frame, PageIntro } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { Spark } from "@/components/fx/Interactive";

export const metadata: Metadata = {
  title: "Trayectoria",
  description: "Cronología de proyectos, concursos y formación de Asier Caminero desde 2024.",
  alternates: { canonical: "/trayectoria" },
};

const kindIndex: Record<TimelineEntry["kind"], number> = { proyecto: 0, reconocimiento: 1, formacion: 2, experiencia: 3, personal: 4 };

export default function TimelinePage() {
  const groups = timeline.reduce<{ year: string; items: TimelineEntry[] }[]>((acc, e) => {
    const year = e.date === "9999" ? "Hoy" : e.date.slice(0, 4);
    const last = acc[acc.length - 1];
    if (last && last.year === year) last.items.push(e);
    else acc.push({ year, items: [e] });
    return acc;
  }, []);

  return (
    <>
      <PageIntro label="Trayectoria" title="Paso a paso, desde 2024.">
        Proyectos, concursos y formación, en orden. La lista crece con cada proyecto nuevo.
      </PageIntro>

      <Frame className="pb-16 md:pb-24">
        {groups.map((g) => (
          <section key={g.year} aria-labelledby={`y-${g.year}`} className="grid gap-8 py-12 md:grid-cols-12 md:gap-10 md:py-16">
            <Reveal className="md:col-span-4">
              <h2 id={`y-${g.year}`} className="t-display text-ash/50 md:sticky md:top-28">
                {g.year}
              </h2>
            </Reveal>
            <ol className="grid gap-12 md:col-span-8 md:pt-4">
              {g.items.map((e, i) => (
                <Reveal as="li" key={`${e.date}-${e.title}`} delay={i * 0.06} className="grid grid-cols-[28px_1fr] gap-4">
                  <Spark index={kindIndex[e.kind]} className="mt-1.5 h-4 w-4" />
                  <div>
                    <p className="t-label text-spark">
                      {timelineKinds[e.kind]} · {e.dateLabel}
                    </p>
                    {e.href ? (
                      <Link href={e.href} className="t-subheading link-ghost mt-3 inline text-bone">
                        {e.title}
                      </Link>
                    ) : (
                      <p className="t-subheading mt-3">{e.title}</p>
                    )}
                    {e.description && <p className="t-body mt-3 max-w-[40rem] text-ash text-pretty">{e.description}</p>}
                  </div>
                </Reveal>
              ))}
            </ol>
          </section>
        ))}
      </Frame>
    </>
  );
}
