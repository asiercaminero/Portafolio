import Link from "next/link";
import type { Award } from "@/content/types";

/** Concursos como filas de especificación: dato a la izquierda, premio a la derecha. */
export function AwardRows({ awards }: { awards: Award[] }) {
  if (!awards.length) return null;
  return (
    <ol className="border-b border-calibration-gray">
      {awards.map((a) => (
        <li key={a.id} className="border-t border-calibration-gray">
          <Link href={`/reconocimientos#${a.id}`} className="group grid gap-6 py-8 md:grid-cols-12 md:gap-10 md:py-10">
            <p className="t-nav text-machine-gray md:col-span-3">
              {a.year} · {a.place}
            </p>
            <div className="md:col-span-5">
              <h3 className="t-media">{a.title}</h3>
              <p className="t-body mt-3 text-machine-gray">{a.organization}</p>
              <p className="t-body-lg mt-4">{a.recognition}</p>
            </div>
            <div className="text-left md:col-span-4 md:text-right">
              {a.prize && <p className={`${a.prize.length > 12 ? "t-media" : "t-stat"} text-machine-gray md:ml-auto md:max-w-[20rem]`}>{a.prize}</p>}
              {a.prizeNote && <p className="t-body mt-2 text-machine-gray md:ml-auto md:max-w-[20rem]">{a.prizeNote}</p>}
              <p className="mt-5">
                <span className="t-button underline-control group-hover:no-underline">Leer más</span>
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
