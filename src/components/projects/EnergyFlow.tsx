"use client";

import { useState } from "react";
import { motion } from "motion/react";

const steps = [
  { title: "Un vehículo pasa sobre el badén", text: "El tráfico rodado atraviesa el badén como lo haría con cualquier reductor de velocidad." },
  { title: "Se aplica una fuerza mecánica", text: "El peso del vehículo presiona la superficie del badén durante un instante." },
  { title: "Conversión piezoeléctrica", text: "Los elementos piezoeléctricos transforman parte de esa energía mecánica en electricidad." },
  { title: "Uso en la ciudad", text: "La energía obtenida podría acondicionarse y destinarse a aplicaciones urbanas como el alumbrado o los semáforos." },
];

/** Infografía interactiva del funcionamiento conceptual de Electrobump. */
export function EnergyFlow() {
  const [step, setStep] = useState(0);
  const carX = [40, 170, 170, 330][step];

  return (
    <div className="overflow-hidden rounded-none border border-line bg-bg-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <p className="label">Funcionamiento conceptual · esquema interactivo</p>
        <p className="label text-spark">Propuesta conceptual, no resultados medidos</p>
      </div>

      <div className="grid md:grid-cols-12">
        <div className="relative md:col-span-8 md:border-r md:border-line">
          
          <svg viewBox="0 0 560 300" className="relative w-full" role="img" aria-label={`Paso ${step + 1}: ${steps[step].title}`}>
            {/* Farola y semáforo */}
            <g stroke="var(--fg-3)" strokeWidth="2" fill="none">
              <path d="M470 230 V 70 q0 -14 -14 -14 h -26" />
              <path d="M520 230 V 120" />
              <rect x="508" y="80" width="24" height="44" rx="5" />
            </g>
            <motion.circle cx="428" cy="62" r="7" animate={{ fill: step === 3 ? "var(--p)" : "var(--bg-3)", opacity: 1 }} stroke="var(--fg-3)" strokeWidth="2" />
            <motion.circle
              cx="428"
              cy="70"
              r="44"
              fill="var(--p)"
              initial={false}
              animate={{ opacity: step === 3 ? 0.14 : 0 }}
              transition={{ duration: 0.6 }}
            />
            {[92, 102, 112].map((y, i) => (
              <motion.circle
                key={y}
                cx="520"
                cy={y}
                r="4"
                initial={false}
                animate={{ fill: step === 3 && i === 2 ? "var(--p)" : "var(--bg-3)" }}
                stroke="var(--fg-3)"
              />
            ))}

            {/* Calzada */}
            <path d="M0 230 H 560" stroke="var(--fg-3)" strokeWidth="2" />
            <path d="M0 252 H 560" stroke="var(--line-strong)" strokeDasharray="14 12" strokeWidth="2" />

            {/* Badén */}
            <path d="M150 230 Q 210 196 270 230 Z" fill="var(--bg-3)" stroke="var(--fg-2)" strokeWidth="2" />
            {/* Elementos piezoeléctricos */}
            {[186, 200, 214, 228].map((x, i) => (
              <motion.rect
                key={x}
                x={x}
                y={218}
                width="8"
                height="8"
                rx="1.5"
                initial={false}
                animate={{
                  fill: step >= 2 ? "var(--p)" : "var(--bg-2)",
                  scaleY: step === 1 || step === 2 ? 0.7 : 1,
                }}
                transition={{ delay: i * 0.05 }}
                stroke="var(--p)"
                style={{ transformOrigin: `${x + 4}px 226px` }}
              />
            ))}

            {/* Cableado hacia la infraestructura */}
            <path d="M210 230 V 272 H 470 V 230" fill="none" stroke="var(--line-strong)" strokeWidth="2" />
            <motion.path
              d="M210 230 V 272 H 470 V 230"
              fill="none"
              stroke="var(--p)"
              strokeWidth="2.5"
              initial={false}
              animate={{ pathLength: step >= 3 ? 1 : step === 2 ? 0.25 : 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Fuerza */}
            <motion.g initial={false} animate={{ opacity: step === 1 || step === 2 ? 1 : 0 }} stroke="var(--fg)" strokeWidth="2" fill="none">
              {[190, 210, 230].map((x) => (
                <path key={x} d={`M${x} 96 V 134 m -6 -8 l 6 8 l 6 -8`} />
              ))}
            </motion.g>

            {/* Chispa */}
            <motion.path
              d="M300 150 l -12 18 h 12 l -12 18"
              fill="none"
              stroke="var(--p)"
              strokeWidth="2.5"
              strokeLinejoin="round"
              initial={false}
              animate={{ opacity: step === 2 ? 1 : 0, scale: step === 2 ? 1 : 0.6 }}
            />

            {/* Vehículo */}
            <motion.g initial={false} animate={{ x: carX, y: step === 1 || step === 2 ? -10 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 18 }}>
              <path d="M0 214 q 4 -26 30 -30 l 22 -18 h 44 l 20 18 h 6 q 14 2 14 16 v 14 z" fill="var(--fg)" />
              <path d="M58 170 h 34 l 14 14 h -58 z" fill="var(--bg-3)" />
              <circle cx="30" cy="218" r="12" fill="var(--bg)" stroke="var(--fg)" strokeWidth="4" />
              <circle cx="108" cy="218" r="12" fill="var(--bg)" stroke="var(--fg)" strokeWidth="4" />
            </motion.g>
          </svg>
        </div>

        <ol className="md:col-span-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-line first:border-t-0 md:first:border-t-0">
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-pressed={step === i}
                className={`flex w-full gap-4 px-5 py-4 text-left transition-colors ${step === i ? "bg-bg-3" : "hover:bg-bg-3/60"}`}
              >
                <span className={`label mt-0.5 tabular-nums ${step === i ? "text-fg" : ""}`}>0{i + 1}</span>
                <span>
                  <span className={`block text-sm font-medium ${step === i ? "text-fg" : "text-fg-2"}`}>{s.title}</span>
                  {step === i && <span className="mt-1.5 block text-sm leading-relaxed text-fg-2">{s.text}</span>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
