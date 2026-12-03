import { Reveal } from "@/components/ui/Reveal";

/**
 * Bloques técnicos de algunos proyectos. Sin bordes ni tablas con reglas:
 * la estructura la dan el espacio, los números ámbar y la escala del texto.
 */

export function Steps({ items }: { items: { title: string; text?: string }[] }) {
  return (
    <ol className="grid gap-10">
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 0.06} y={20} className="grid grid-cols-[56px_1fr] gap-4 sm:grid-cols-[80px_1fr]">
          <span className="t-subheading tabular-nums text-spark">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <p className="t-title">{s.title}</p>
            {s.text && <p className="t-body mt-2 max-w-[36rem] text-ash text-pretty">{s.text}</p>}
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="t-small mt-8 text-ash">{children}</p>;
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
      <Note>Esquema conceptual de la propuesta. No describe un prototipo funcional validado.</Note>
    </>
  );
}

/** Robot: entradas, procesamiento y salida en cada modo. */
export function RobotModes() {
  const modes = [
    { mode: "Seguidor de líneas", input: "Sensor de línea QTR-8RC", process: "ESP32", output: "L298N y motores DC: sigue la línea" },
    { mode: "Modo autónomo", input: "Sensor de distancia HC-SR04", process: "ESP32", output: "L298N y motores DC: detecta y esquiva obstáculos" },
    { mode: "Modo manual", input: "Órdenes desde una interfaz web", process: "ESP32", output: "L298N y motores DC: ejecuta las instrucciones de movimiento" },
  ];
  return (
    <>
      {/* Tabla compacta: cabecera una sola vez, un modo por fila. */}
      <div className="hidden grid-cols-[11rem_1fr_7rem_1.3fr] gap-x-6 pb-3 sm:grid">
        <span />
        {["Entrada", "Procesamiento", "Salida"].map((k, j) => (
          <span key={k} className="t-label text-spark">
            {String(j + 1).padStart(2, "0")} · {k}
          </span>
        ))}
      </div>
      <ol className="border-t border-white/12">
        {modes.map((m, i) => (
          <Reveal
            as="li"
            key={m.mode}
            delay={i * 0.06}
            y={10}
            className="grid gap-x-6 gap-y-2 border-b border-white/12 py-5 sm:grid-cols-[11rem_1fr_7rem_1.3fr] sm:items-baseline"
          >
            <p className="t-title">{m.mode}</p>
            {[
              { k: "Entrada", v: m.input },
              { k: "Procesamiento", v: m.process },
              { k: "Salida", v: m.output },
            ].map((s) => (
              <p key={s.k} className="t-small text-mist">
                <span className="t-label mr-2 text-spark sm:hidden">{s.k}</span>
                {s.v}
              </p>
            ))}
          </Reveal>
        ))}
      </ol>
      <Note>Esquema conceptual. No representa el circuito eléctrico real.</Note>
    </>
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
    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      {items.map((it) => (
        <div key={it.name}>
          <dt className="t-label text-ash">{it.role}</dt>
          <dd className="t-title mt-3">{it.name}</dd>
        </div>
      ))}
    </dl>
  );
}
