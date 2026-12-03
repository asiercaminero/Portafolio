"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Cpu, Gauge, Globe, Move, Radar, Route } from "lucide-react";

type Mode = "autonomo" | "manual";

const nodes = {
  line: { x: 4, y: 8, w: 28, label: "Seguimiento de línea", sub: "Entrada · sensores", icon: Route, modes: ["autonomo"] },
  sonar: { x: 4, y: 40, w: 28, label: "HC-SR04", sub: "Entrada · ultrasonidos", icon: Radar, modes: ["autonomo"] },
  web: { x: 4, y: 72, w: 28, label: "Interfaz web", sub: "Entrada · órdenes manuales", icon: Globe, modes: ["manual"] },
  esp: { x: 40, y: 34, w: 22, label: "ESP32", sub: "Procesamiento", icon: Cpu, modes: ["autonomo", "manual"] },
  logic: { x: 40, y: 72, w: 22, label: "Modo de control", sub: "Autónomo o manual", icon: Gauge, modes: ["autonomo", "manual"] },
  motion: { x: 70, y: 34, w: 26, label: "Sistema de movimiento", sub: "Salida · motores", icon: Move, modes: ["autonomo", "manual"] },
} as const;

type NodeKey = keyof typeof nodes;
const links: [NodeKey, NodeKey, Mode[]][] = [
  ["line", "esp", ["autonomo"]],
  ["sonar", "esp", ["autonomo"]],
  ["web", "esp", ["manual"]],
  ["esp", "logic", ["autonomo", "manual"]],
  ["esp", "motion", ["autonomo", "manual"]],
];

const description: Record<Mode, string> = {
  autonomo:
    "El robot lee sus sensores para seguir la línea y, con el HC-SR04, detecta obstáculos y los esquiva. El ESP32 decide el movimiento.",
  manual:
    "El robot recibe instrucciones de movimiento desde una interfaz web y el ESP32 las traduce en movimiento.",
};

/** Esquema conceptual del robot. No representa el circuito eléctrico real. */
export function RobotDiagram() {
  const [mode, setMode] = useState<Mode>("autonomo");

  return (
    <div className="overflow-hidden rounded-none border border-line bg-bg-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <p className="label">Esquema conceptual de funcionamiento</p>
        <div role="radiogroup" aria-label="Modo de conducción" className="inline-flex rounded-full border border-line p-1">
          {(["autonomo", "manual"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className={`relative rounded-full px-4 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.08em] transition-colors ${
                mode === m ? "text-[#0f1418]" : "text-fg-2 hover:text-fg"
              }`}
            >
              {mode === m && (
                <motion.span layoutId="robot-mode" className="absolute inset-0 -z-0 rounded-full bg-[var(--p)]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{m === "autonomo" ? "Autónomo" : "Manual"}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        
        <div className="relative hidden aspect-[16/8] md:block">
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            {links.map(([a, b, modes]) => {
              const A = nodes[a];
              const B = nodes[b];
              const on = modes.includes(mode);
              const x1 = A.x + A.w;
              const y1 = (A.y + 8) / 2;
              const x2 = b === "logic" ? B.x + B.w / 2 : B.x;
              const y2 = b === "logic" ? B.y / 2 : (B.y + 8) / 2;
              const x1b = a === "esp" && b === "logic" ? A.x + A.w / 2 : x1;
              const y1b = a === "esp" && b === "logic" ? (A.y + 16) / 2 : y1;
              const d = a === "esp" && b === "logic" ? `M${x1b} ${y1b} V ${y2}` : `M${x1b} ${y1b} C ${x1b + 4} ${y1b}, ${x2 - 4} ${y2}, ${x2} ${y2}`;
              return (
                <g key={`${a}-${b}`}>
                  <path d={d} fill="none" stroke="var(--line-strong)" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="var(--p)"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    initial={false}
                    animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                </g>
              );
            })}
          </svg>
          {(Object.keys(nodes) as NodeKey[]).map((k) => (
            <DiagramNode key={k} k={k} mode={mode} absolute />
          ))}
        </div>

        {/* Versión móvil: flujo vertical */}
        <div className="relative grid gap-2 p-5 md:hidden">
          {(["line", "sonar", "web", "esp", "logic", "motion"] as NodeKey[]).map((k) => (
            <DiagramNode key={k} k={k} mode={mode} />
          ))}
        </div>
      </div>

      <div className="grid gap-2 border-t border-line px-5 py-4 md:grid-cols-12">
        <p className="text-sm leading-relaxed text-fg md:col-span-8" aria-live="polite">
          {description[mode]}
        </p>
        <p className="label normal-case tracking-normal md:col-span-4 md:text-right">
          Representa el funcionamiento general, no el circuito eléctrico real.
        </p>
      </div>
    </div>
  );
}

function DiagramNode({ k, mode, absolute }: { k: NodeKey; mode: Mode; absolute?: boolean }) {
  const n = nodes[k];
  const on = (n.modes as readonly Mode[]).includes(mode);
  const Icon = n.icon;
  return (
    <motion.div
      initial={false}
      animate={{ opacity: on ? 1 : 0.38 }}
      className={`flex items-center gap-3 rounded-none border bg-bg-3 px-3 py-2.5 ${on ? "border-[var(--p)]" : "border-line"} ${absolute ? "absolute" : ""}`}
      style={absolute ? { left: `${n.x}%`, top: `${n.y}%`, width: `${n.w}%`, height: "16%" } : undefined}
    >
      <Icon className={`h-4 w-4 shrink-0 ${on ? "text-[var(--p)]" : "text-fg-3"}`} aria-hidden />
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium">{n.label}</span>
        <span className="label block truncate normal-case tracking-normal">{n.sub}</span>
      </span>
    </motion.div>
  );
}
