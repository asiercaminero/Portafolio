import Link from "next/link";
import { Glasses, Radio, Tv, Cpu } from "lucide-react";
import { getProject } from "@/content/projects";

/**
 * Comparación entre los dos drones.
 * Solo muestra datos confirmados: no hay mediciones de rendimiento.
 */
export function DroneEvolution({ current }: { current: string }) {
  const a = getProject("fpv-drone-01");
  const b = getProject("fpv-drone-02");
  if (!a || !b) return null;

  const rows: { label: string; a: string; b: string }[] = [
    { label: "Fecha", a: a.dateLabel, b: b.dateLabel },
    { label: "Color", a: "Rojo y negro", b: "Negro" },
    { label: "Tamaño", a: "5 pulgadas", b: "5 pulgadas" },
    { label: "Vídeo", a: "Analógico", b: "Analógico" },
    { label: "Firmware", a: "Betaflight", b: "Betaflight" },
    { label: "Objetivo", a: "Aprender a construir y volar FPV", b: "Más potencia y fiabilidad" },
    { label: "Punto de partida", a: "Investigación autodidacta", b: "Experiencia del primer montaje" },
  ];

  return (
    <div className="overflow-x-auto rounded-none border border-line">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <caption className="sr-only">Comparación entre el primer y el segundo dron FPV</caption>
        <thead>
          <tr className="border-b border-line bg-bg-2">
            <th scope="col" className="label w-1/4 px-5 py-4 font-normal">
              Evolución
            </th>
            {[a, b].map((p) => (
              <th key={p.slug} scope="col" className="px-5 py-4 font-medium">
                <Link href={`/proyectos/${p.slug}`} className="inline-flex items-center gap-2.5 hover:text-accent-text" aria-current={p.slug === current ? "page" : undefined}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.accent }} aria-hidden />
                  {p.title}
                  {p.slug === current && <span className="label">· esta página</span>}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-line last:border-b-0">
              <th scope="row" className="label px-5 py-3.5 font-normal">
                {r.label}
              </th>
              <td className="px-5 py-3.5 text-fg-2">{r.a}</td>
              <td className="px-5 py-3.5 text-fg">{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FpvEquipment() {
  const items = [
    { icon: Radio, name: "RadioMaster Boxer", role: "Emisora" },
    { icon: Glasses, name: "Fat Shark Dominator V3", role: "Gafas FPV" },
    { icon: Tv, name: "Vídeo analógico", role: "Sistema de vídeo" },
    { icon: Cpu, name: "Betaflight", role: "Firmware · nivel básico" },
  ];
  return (
    <ul className="grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
      {items.map(({ icon: Icon, name, role }) => (
        <li key={name} className="border-b border-r border-line p-5">
          <Icon className="h-5 w-5 text-fg" aria-hidden />
          <p className="mt-6 text-sm font-medium">{name}</p>
          <p className="label mt-1.5">{role}</p>
        </li>
      ))}
    </ul>
  );
}
