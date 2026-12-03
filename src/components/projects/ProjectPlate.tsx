import type { CSSProperties } from "react";
import type { ProjectCategory } from "@/content/types";

/**
 * Lámina gráfica abstracta para proyectos sin fotografía de portada.
 * Es claramente una ilustración técnica, nunca una imitación de foto.
 */
export function ProjectPlate({
  category,
  accent,
  number,
  label,
  className = "",
}: {
  category: ProjectCategory;
  accent: string;
  number: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-bg-3 ${className}`}
      style={{ "--p": accent } as CSSProperties}
      role="img"
      aria-label={`Ilustración abstracta del proyecto ${label}`}
    >
      
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <g fill="none" stroke="var(--p)" strokeWidth="1.2" className="plate-motif origin-center transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] [transform-box:fill-box] group-hover:scale-[1.06]">
          {category === "innovacion" && <EnergyMotif />}
          {category === "drones" && <RotorMotif />}
          {category === "robotica" && <PathMotif />}
        </g>
      </svg>
      <span
        className="display pointer-events-none absolute -bottom-[0.1em] right-4 select-none leading-none text-transparent"
        style={{ fontSize: "clamp(5rem, 16vw, 11rem)", WebkitTextStroke: "1px var(--p)", opacity: 0.6 }}
        aria-hidden
      >
        {number}
      </span>
    </div>
  );
}

function EnergyMotif() {
  return (
    <>
      <path d="M20 220 C 120 220, 140 150, 200 150 S 280 220, 380 220" strokeWidth="1.6" />
      <path d="M20 232 L 380 232" opacity="0.4" />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 130 + i * 17.5;
        const h = 26 + Math.sin((i / 8) * Math.PI) * 46;
        return <path key={i} d={`M${x} ${140 - h} V ${140 - 6}`} opacity={0.35 + 0.65 * Math.sin((i / 8) * Math.PI)} className="plate-bar" style={{ animationDelay: `${i * 0.12}s` }} />;
      })}
      <circle cx="200" cy="150" r="7" fill="var(--bg-3)" />
      <path d="M200 60 l-10 22 h14 l-10 22" strokeWidth="1.6" />
    </>
  );
}

function RotorMotif() {
  const pts = [
    [130, 80],
    [270, 80],
    [130, 220],
    [270, 220],
  ];
  return (
    <>
      <path d="M130 80 L270 220 M270 80 L130 220" strokeWidth="1.6" />
      <rect x="180" y="125" width="40" height="50" rx="10" fill="var(--bg-3)" />
      {pts.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="46" opacity="0.45" strokeDasharray="2 5" className="plate-spin" />
          <path d={`M${x - 40} ${y} L${x + 40} ${y}`} opacity="0.5" strokeWidth="2" className="plate-spin-fast" />
          <circle cx={x} cy={y} r="12" fill="var(--bg-3)" />
          <circle cx={x} cy={y} r="3" fill="var(--p)" stroke="none" />
        </g>
      ))}
    </>
  );
}

function PathMotif() {
  return (
    <>
      <path d="M30 250 H 140 Q 170 250 170 220 V 120 Q 170 90 200 90 H 300 Q 330 90 330 60 V 30" strokeWidth="6" opacity="0.18" strokeLinecap="round" />
      <path d="M30 250 H 140 Q 170 250 170 220 V 120 Q 170 90 200 90 H 300 Q 330 90 330 60 V 30" strokeDasharray="4 6" className="plate-dash" />
      <rect x="150" y="150" width="40" height="34" rx="10" fill="var(--bg-3)" />
      <path d="M190 160 h 16 M190 174 h 16" />
      <path d="M212 152 a 30 30 0 0 1 0 30 M222 144 a 44 44 0 0 1 0 46" opacity="0.6" className="plate-ping" />
      <circle cx="300" cy="90" r="6" fill="var(--bg-3)" />
      <rect x="280" y="190" width="56" height="40" opacity="0.5" />
      <path d="M280 190 l56 40 M336 190 l-56 40" opacity="0.25" />
    </>
  );
}
