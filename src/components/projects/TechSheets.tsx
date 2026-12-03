import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { getProject } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";
import { Frame, Label } from "@/components/ui/primitives";
import { SplitReveal } from "@/components/fx/Interactive";

/**
 * Fichas técnicas con aspecto de hoja de ingeniería: líneas finas, etiquetas,
 * datos en monoespaciada y los valores clave en ámbar.
 * Solo componentes reales, tal y como los facilitó Asier. Sin mediciones inventadas.
 */

const rule = "border-t border-white/12";

/** Marca en ámbar los valores clave dentro de un texto. */
function Hl({ text, keys = [] }: { text: string; keys?: string[] }) {
  if (!keys.length) return <>{text}</>;
  const re = new RegExp(`(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return (
    <>
      {text.split(re).map((part, i) =>
        keys.includes(part) ? (
          <span key={i} className="text-spark">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function SheetHead({
  id,
  label,
  title,
  subtitle,
  children,
  level,
}: {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  level: 2 | 3;
}) {
  const H = `h${level}` as const;
  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-6">
        <Reveal y={12}>
          <Label>{label}</Label>
        </Reveal>
        <H id={id} className="t-heading-lg mt-6 text-balance">
          <SplitReveal text={title} />
        </H>
        {subtitle && (
          <Reveal delay={0.1} y={16}>
            <p className="t-title mt-5 text-mist">{subtitle}</p>
          </Reveal>
        )}
      </div>
      <Reveal delay={0.15} y={16} className="md:col-span-5 md:col-start-8 md:self-end">
        <p className="t-body text-mist text-pretty">{children}</p>
      </Reveal>
    </div>
  );
}

/* ───────────────────────── Drones ───────────────────────── */

type Cell = { v: string; keys?: string[] };
const DRONES = { v1: "fpv-drone-01", v2: "fpv-drone-02" } as const;

const droneRows: { label: string; v1: Cell; v2: Cell }[] = [
  { label: "Tipo", v1: { v: "FPV 5″" }, v2: { v: "FPV 5″" } },
  { label: "Peso", v1: { v: "645 g con GoPro" }, v2: { v: "569 g" } },
  { label: "Motores", v1: { v: "AxisFlying AE2207 V2" }, v2: { v: "iFlight XING-E Pro 2306" } },
  { label: "KV", v1: { v: "1960 KV", keys: ["1960 KV"] }, v2: { v: "2450 KV", keys: ["2450 KV"] } },
  { label: "Controlador de vuelo", v1: { v: "AxisFlying Argus F405" }, v2: { v: "SpeedyBee F405 V4" } },
  { label: "ESC", v1: { v: "Argus 60 A", keys: ["60 A"] }, v2: { v: "BLS 55 A · 4 en 1", keys: ["55 A"] } },
  { label: "Batería", v1: { v: "LiPo 6S · 1550 mAh", keys: ["6S"] }, v2: { v: "LiPo 4S · 1500 mAh", keys: ["4S"] } },
  { label: "Protocolo de radio", v1: { v: "ExpressLRS 2,4 GHz" }, v2: { v: "ExpressLRS 2,4 GHz" } },
  { label: "Sistema de radio", v1: { v: "RadioMaster" }, v2: { v: "RadioMaster" } },
  { label: "Sistema de vídeo", v1: { v: "Analógico 5,8 GHz" }, v2: { v: "Analógico 5,8 GHz" } },
  { label: "VTX", v1: { v: "Rush Tank Solo · 1,6 W" }, v2: { v: "SpeedyBee TX800 · 48CH" } },
  { label: "Antena FPV", v1: { v: "Rush Cherry 5,8 GHz" }, v2: { v: "SpeedyBee 5,8 GHz" } },
];

/** Las cuatro diferencias que definen cada configuración. */
const droneKeys: { label: string; v1: [string, string]; v2: [string, string] }[] = [
  { label: "Alimentación", v1: ["6S", "LiPo · 1550 mAh"], v2: ["4S", "LiPo · 1500 mAh"] },
  { label: "Motorización", v1: ["1960 KV", "AE2207 V2"], v2: ["2450 KV", "XING-E Pro 2306"] },
  { label: "ESC", v1: ["60 A", "Argus"], v2: ["55 A", "BLS · 4 en 1"] },
  { label: "Transmisión de vídeo", v1: ["1,6 W", "Rush Tank Solo"], v2: ["48CH", "SpeedyBee TX800"] },
];

export function DroneSpecSheet({ current, headingLevel = 2 }: { current?: string; headingLevel?: 2 | 3 }) {
  const a = getProject(DRONES.v1);
  const b = getProject(DRONES.v2);
  if (!a || !b) return null;
  const cols = [
    { key: "v1" as const, tag: "V1", p: a },
    { key: "v2" as const, tag: "V2", p: b },
  ];
  const name = (c: (typeof cols)[number]) =>
    c.p.slug === current ? (
      <span aria-current="page" className="text-bone">
        {c.p.title}
      </span>
    ) : (
      <Link href={`/proyectos/${c.p.slug}`} className="link-ghost text-bone hover:text-mist">
        {c.p.title}
      </Link>
    );
  const same = (r: (typeof droneRows)[number]) => r.v1.v === r.v2.v;

  return (
    <section id="cara-a-cara" aria-labelledby="cara-a-cara-t" className="scroll-mt-24 py-20 md:py-28">
      <Frame>
        <SheetHead id="cara-a-cara-t" label="Cara a cara" title="Dos drones, dos configuraciones." level={headingLevel}>
          Dos plataformas FPV de 5 pulgadas, construidas y soldadas por mí, con diferentes configuraciones de motorización,
          alimentación y electrónica.
        </SheetHead>

        {/* Diferencias clave */}
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {droneKeys.map((k, i) => (
            <Reveal key={k.label} delay={i * 0.07} y={20} className={`${rule} pt-5`}>
              <p className="t-label text-ash">{k.label}</p>
              <div className="mt-5 grid grid-cols-2 gap-4 font-mono">
                {cols.map((c) => (
                  <div key={c.key}>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-ash">
                      {c.tag} · {c.p.title}
                    </p>
                    <p className="mt-2 whitespace-nowrap text-[clamp(22px,1.9vw,28px)] leading-none tracking-[-0.04em] text-spark">{k[c.key][0]}</p>
                    <p className="mt-2 text-[12px] leading-snug text-mist">{k[c.key][1]}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Ficha completa · escritorio */}
        <Reveal delay={0.1} y={24} className="mt-20 hidden md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Especificaciones de los drones IGNIS-5 y ONYX</caption>
            <thead>
              <tr className="align-bottom">
                <th scope="col" className="t-label w-[28%] pb-5 pr-6 font-semibold text-ash">
                  Especificación
                </th>
                {cols.map((c) => (
                  <th key={c.key} scope="col" className="w-[36%] pb-5 pr-6 font-normal">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-spark">
                      {c.tag} · {c.p.dateLabel}
                    </span>
                    <span className="t-subheading mt-2 block">{name(c)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {droneRows.map((r, i) => (
                <Reveal as="tr" key={r.label} delay={0.15 + i * 0.03} y={8} className={`${rule} align-baseline`}>
                  <th scope="row" className="t-label py-4 pr-6 font-semibold text-ash">
                    <span className="inline-flex items-center gap-2">
                      {r.label}
                      {!same(r) && (
                        <span aria-hidden className="font-mono text-spark">
                          ≠
                        </span>
                      )}
                    </span>
                  </th>
                  {cols.map((c) => (
                    <td key={c.key} className={`py-4 pr-6 font-mono text-[15px] ${same(r) ? "text-ash" : "text-bone"}`}>
                      <Hl text={r[c.key].v} keys={r[c.key].keys} />
                    </td>
                  ))}
                </Reveal>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Ficha completa · móvil: cada especificación con los dos valores debajo */}
        <div className="mt-16 md:hidden">
          <div className="grid grid-cols-2 gap-4 pb-4">
            {cols.map((c) => (
              <p key={c.key}>
                <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-spark">{c.tag}</span>
                <span className="t-title mt-1 block">{name(c)}</span>
              </p>
            ))}
          </div>
          <dl>
            {droneRows.map((r) => (
              <div key={r.label} className={`${rule} py-4`}>
                <dt className="t-label flex items-center gap-2 text-ash">
                  {r.label}
                  {!same(r) && (
                    <span aria-hidden className="font-mono text-spark">
                      ≠
                    </span>
                  )}
                </dt>
                <dd className={`mt-2 grid grid-cols-2 gap-4 font-mono text-[14px] ${same(r) ? "text-ash" : "text-bone"}`}>
                  {cols.map((c) => (
                    <span key={c.key}>
                      <span className="sr-only">{c.p.title}: </span>
                      <Hl text={r[c.key].v} keys={r[c.key].keys} />
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <p className={`${rule} t-small pt-5 text-ash md:mt-0`}>
          <span className="font-mono text-spark">≠</span> Configuración distinta en cada dron. En gris, lo que comparten.
        </p>
      </Frame>
    </section>
  );
}

/* ───────────────────────── Robot ───────────────────────── */

const robotRows: { label: string; v: string; key?: boolean }[] = [
  { label: "Microcontrolador", v: "ESP32", key: true },
  { label: "Entorno de programación", v: "Arduino IDE" },
  { label: "Sensor de distancia", v: "HC-SR04" },
  { label: "Sensor de seguimiento de líneas", v: "QTR-8RC" },
  { label: "Alimentación", v: "Baterías Li-ion" },
  { label: "Controlador de motores", v: "L298N" },
  { label: "Chasis", v: "4WD" },
  { label: "Motorización", v: "Motores DC" },
  { label: "Servomotor", v: "MG90" },
  { label: "Conectividad del microcontrolador", v: "Wi-Fi / Bluetooth" },
  { label: "Modos de funcionamiento", v: "Manual, autónomo y seguidor de líneas" },
];

const robotGroups: { title: string; items: string[] }[] = [
  { title: "Control y procesamiento", items: ["ESP32", "Arduino IDE"] },
  { title: "Sensórica", items: ["HC-SR04", "QTR-8RC"] },
  { title: "Actuación y movimiento", items: ["L298N", "Motores DC", "Servomotor MG90", "Chasis 4WD"] },
  { title: "Alimentación", items: ["Baterías Li-ion"] },
];

export function RobotSpecSheet({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  return (
    <section id="ficha-axiom" aria-labelledby="ficha-axiom-t" className="scroll-mt-24 py-20 md:py-28">
      <Frame>
        <SheetHead
          id="ficha-axiom-t"
          label="Robótica y sistemas embebidos"
          title="AXIOM-R1"
          subtitle="Plataforma robótica móvil multifuncional."
          level={headingLevel}
        >
          Robot móvil basado en ESP32, programado mediante Arduino IDE, con diferentes modos de funcionamiento: seguimiento
          de líneas, conducción autónoma y control manual. Integra sensores, actuadores y electrónica de control en una
          plataforma de cuatro ruedas motrices.
        </SheetHead>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <Reveal y={24} className="lg:col-span-7">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Especificaciones del robot AXIOM-R1</caption>
              <thead>
                <tr>
                  <th scope="col" className="t-label w-[48%] pb-5 pr-6 font-semibold text-ash">
                    Especificación
                  </th>
                  <th scope="col" className="t-label pb-5 font-semibold text-ash">
                    Componente
                  </th>
                </tr>
              </thead>
              <tbody>
                {robotRows.map((r, i) => (
                  <Reveal as="tr" key={r.label} delay={0.1 + i * 0.03} y={8} className={`${rule} align-baseline`}>
                    <th scope="row" className="t-small py-4 pr-6 font-normal text-ash">
                      {r.label}
                    </th>
                    <td className={`py-4 font-mono text-[14px] md:text-[15px] ${r.key ? "text-spark" : "text-bone"}`}>{r.v}</td>
                  </Reveal>
                ))}
              </tbody>
            </table>
          </Reveal>

          <div className="lg:col-span-4 lg:col-start-9">
            <Label tone="ash">Arquitectura · cuatro bloques</Label>
            <ol className="mt-5 grid gap-10 sm:grid-cols-2 lg:grid-cols-1 lg:gap-8">
              {robotGroups.map((g, i) => (
                <Reveal as="li" key={g.title} delay={0.1 + i * 0.07} y={16} className={`${rule} pt-5`}>
                  <p className="flex items-baseline gap-4">
                    <span className="font-mono text-[13px] text-spark">{String(i + 1).padStart(2, "0")}</span>
                    <span className="t-title">{g.title}</span>
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 pl-9 font-mono text-[14px] text-mist">
                    {g.items.map((it) => (
                      <li key={it} className={it === "ESP32" ? "text-spark" : undefined}>
                        {it}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Frame>
    </section>
  );
}
