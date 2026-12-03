import Link from "next/link";
import type { Award } from "@/content/types";
import { CountUp } from "@/components/fx/Interactive";
import { Reveal } from "@/components/ui/Reveal";

/** Cifras grandes con contador. Solo valores reales. */
export function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl className="grid gap-12 sm:grid-cols-3 sm:gap-10">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.1}>
          <dd className="t-display tabular-nums text-[clamp(64px,8vw,112px)]">
            <CountUp value={s.value} />
          </dd>
          <dt className="t-small mt-4 max-w-[18rem] text-ash">{s.label}</dt>
        </Reveal>
      ))}
    </dl>
  );
}

/** Concursos: nombre y reconocimiento a la izquierda, premio en ámbar a la derecha. */
export function AwardList({ awards, headingLevel = 3 }: { awards: Award[]; headingLevel?: 2 | 3 }) {
  if (!awards.length) return null;
  const H = `h${headingLevel}` as const;
  return (
    <ol className="grid gap-20 md:gap-24">
      {awards.map((a, i) => (
        <Reveal as="li" key={a.id} delay={i * 0.05}>
          <Link href={`/reconocimientos#${a.id}`} className="group grid gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-7">
              <p className="t-label text-spark">
                {a.year} · {a.place}
              </p>
              <H className="t-heading mt-5 transition-colors group-hover:text-mist">{a.title}</H>
              <p className="t-title mt-4 text-mist">{a.recognition}</p>
              <p className="t-small mt-3 text-ash">{a.organization}</p>
            </div>
            <div className="md:col-span-5 md:text-right">
              {a.prize && (
                <p className={`${a.prize.length > 12 ? "t-subheading" : "t-heading-lg"} text-spark md:ml-auto md:max-w-[22rem]`}>{a.prize}</p>
              )}
              {a.prizeNote && <p className="t-small mt-3 text-ash md:ml-auto md:max-w-[22rem]">{a.prizeNote}</p>}
              <p className="t-nav mt-6 inline-flex items-center gap-3 text-bone">
                <span className="link-ghost">Leer más</span>
                <span aria-hidden className="text-spark transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </p>
            </div>
          </Link>
        </Reveal>
      ))}
    </ol>
  );
}
