import Link from "next/link";
import { getProject } from "@/content/projects";

/**
 * Bloques técnicos de algunos proyectos, presentados como documentación:
 * filas numeradas y tablas con reglas de 1 px. Sin ilustraciones.
 */

function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="border-b border-calibration-gray">
      {items.map((s, i) => (
        <li key={s.title} className="grid gap-2 border-t border-calibration-gray py-5 sm:grid-cols-[64px_1fr] sm:gap-6">
          <span className="t-nav tabular-nums text-machine-gray">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <p className="t-heading">{s.title}</p>
            <p className="t-body mt-2 text-machine-gray">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Electrobump: funcionamiento conceptual, paso a paso. */
export function EnergySteps() {
  return (
    <>
      <Steps
        items={[
          { title: "Un vehículo pasa sobre el badén", text: "El tráfico rodado atraviesa el badén como lo haría con cualquier reductor de velocidad." },
          { title: "Se aplica una fuerza mecánica", text: "El peso del vehículo presiona la superficie del badén durante un instante." },
          { title: "Conversión piezoeléctrica", text: "Los elementos piezoeléctricos transforman parte de esa energía mecánica en electricidad." },
          { title: "Uso en la ciudad", text: "La energía obtenida podría acondicionarse y destinarse a aplicaciones urbanas como el alumbrado o los semáforos." },
        ]}
      />
      <p className="t-body mt-4 text-machine-gray">Esquema conceptual de la propuesta. No describe un prototipo funcional validado.</p>
    </>
  );
}

/** Robot ESP32: entradas, procesamiento y salida en cada modo. */
export function RobotModes() {
  const rows = [
    { mode: "Autónomo", input: "Sensores de línea y ultrasonidos HC-SR04", process: "ESP32", output: "Motores: sigue la línea y esquiva obstáculos" },
    { mode: "Manual", input: "Órdenes desde una interfaz web", process: "ESP32", output: "Motores: ejecuta las instrucciones de movimiento" },
  ];
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <caption className="sr-only">Esquema de funcionamiento del robot en cada modo</caption>
          <thead>
            <tr className="border-y border-calibration-gray">
              {["Modo", "Entrada", "Procesamiento", "Salida"].map((h) => (
                <th key={h} scope="col" className="t-nav py-4 pr-6 font-normal text-machine-gray">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.mode} className="border-b border-calibration-gray align-top">
                <th scope="row" className="t-nav py-5 pr-6 font-normal">
                  {r.mode}
                </th>
                <td className="t-body py-5 pr-6">{r.input}</td>
                <td className="t-body py-5 pr-6">{r.process}</td>
                <td className="t-body py-5">{r.output}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="t-body mt-4 text-machine-gray">Esquema conceptual. No representa el circuito eléctrico real.</p>
    </>
  );
}

/** Comparación entre los dos drones. Solo datos confirmados: no hay mediciones de rendimiento. */
export function DroneComparison({ current }: { current: string }) {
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
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-left">
        <caption className="sr-only">Comparación entre el primer y el segundo dron FPV</caption>
        <thead>
          <tr className="border-y border-calibration-gray">
            <th scope="col" className="t-nav w-1/4 py-4 pr-6 font-normal text-machine-gray">
              Dato
            </th>
            {[a, b].map((p) => (
              <th key={p.slug} scope="col" className="t-nav py-4 pr-6 font-normal">
                {p.slug === current ? (
                  <span aria-current="page">{p.title}</span>
                ) : (
                  <Link href={`/proyectos/${p.slug}`} className="underline-control">
                    {p.title}
                  </Link>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-calibration-gray align-top">
              <th scope="row" className="t-nav py-4 pr-6 font-normal text-machine-gray">
                {r.label}
              </th>
              <td className="t-body py-4 pr-6">{r.a}</td>
              <td className="t-body py-4">{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Equipo de vuelo FPV. */
export function FpvEquipment() {
  const items = [
    { name: "RadioMaster Boxer", role: "Emisora" },
    { name: "Fat Shark Dominator V3", role: "Gafas FPV" },
    { name: "Vídeo analógico", role: "Sistema de vídeo" },
    { name: "Betaflight", role: "Firmware · nivel básico" },
  ];
  return (
    <dl className="border-b border-calibration-gray">
      {items.map((it) => (
        <div key={it.name} className="flex items-baseline justify-between gap-6 border-t border-calibration-gray py-4">
          <dt className="t-nav text-machine-gray">{it.role}</dt>
          <dd className="t-body text-right">{it.name}</dd>
        </div>
      ))}
    </dl>
  );
}
