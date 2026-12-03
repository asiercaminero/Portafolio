import type { Metadata } from "next";
import Link from "next/link";
import { timeline, timelineKinds } from "@/content/timeline";
import type { TimelineEntry } from "@/content/types";
import { Frame, PageIntro } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Trayectoria",
  description: "Cronología de proyectos, concursos y formación de Asier Caminero desde 2024.",
  alternates: { canonical: "/trayectoria" },
};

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
      <PageIntro label="Trayectoria" title="Trayectoria">
        Proyectos, concursos y formación, en orden. La lista crece con cada proyecto nuevo.
      </PageIntro>

      <Frame className="py-16 md:py-20">
        {groups.map((g) => (
          <section key={g.year} aria-labelledby={`y-${g.year}`} className="grid gap-6 border-t border-calibration-gray py-10 md:grid-cols-12 md:gap-10">
            <h2 id={`y-${g.year}`} className="t-stat text-machine-gray md:col-span-3">
              {g.year}
            </h2>
            <ol className="border-b border-calibration-gray md:col-span-9">
              {g.items.map((e) => (
                <li key={`${e.date}-${e.title}`} className="grid gap-2 border-t border-calibration-gray py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <p className="t-nav text-machine-gray">
                    {timelineKinds[e.kind]}
                    <span className="mt-2 block">{e.dateLabel}</span>
                  </p>
                  <div>
                    {e.href ? (
                      <Link href={e.href} className="t-heading underline-control">
                        {e.title}
                      </Link>
                    ) : (
                      <p className="t-heading">{e.title}</p>
                    )}
                    {e.description && <p className="t-body mt-3 max-w-[40rem] text-machine-gray">{e.description}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </Frame>
    </>
  );
}
