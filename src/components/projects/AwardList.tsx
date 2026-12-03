import { CountUp } from "@/components/fx/Interactive";
import { Reveal } from "@/components/ui/Reveal";

/** Cifras grandes con contador. Solo valores reales. */
export function StatRow({ stats, size = "lg" }: { stats: { value: string; label: string }[]; size?: "lg" | "md" }) {
  return (
    <dl className="grid gap-12 sm:grid-cols-3 sm:gap-10">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.1}>
          <dd className={`t-display whitespace-nowrap tabular-nums ${size === "lg" ? "text-[clamp(56px,7vw,112px)]" : "text-[clamp(44px,4.4vw,68px)]"}`}>
            <CountUp value={s.value} />
          </dd>
          <dt className="t-small mt-4 max-w-[18rem] text-ash">{s.label}</dt>
        </Reveal>
      ))}
    </dl>
  );
}
