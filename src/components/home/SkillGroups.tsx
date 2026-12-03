import { skillGroups, skillLevels, softSkills } from "@/content/skills";
import type { Skill, SkillLevel } from "@/content/types";
import { getProject } from "@/content/projects";
import { Reveal } from "@/components/ui/Reveal";

const levelDot: Record<SkillLevel, string> = {
  practica: "bg-spark",
  basico: "bg-mist",
  formacion: "bg-ash/50",
};

const levelText: Record<SkillLevel, string> = {
  practica: "text-bone",
  basico: "text-mist",
  formacion: "text-ash",
};

/** Una competencia: punto de color según el nivel y, al pasar el ratón, dónde se aplicó. */
function SkillItem({ skill }: { skill: Skill }) {
  const where = (skill.projects ?? []).map((s) => getProject(s)?.title).filter(Boolean).join(", ");
  const level = skill.level ? skillLevels[skill.level].label : undefined;
  return (
    <li
      title={[level, where && `En ${where}`].filter(Boolean).join(" · ") || undefined}
      className={`t-body inline-flex items-center gap-2.5 ${skill.level ? levelText[skill.level] : "text-mist"}`}
    >
      {skill.level && <span aria-hidden className={`h-1.5 w-1.5 shrink-0 rounded-full ${levelDot[skill.level]}`} />}
      {skill.name}
      {level && <span className="sr-only">({level})</span>}
    </li>
  );
}

/** Fila de la tabla: área a la izquierda, competencias a la derecha, línea fina debajo. */
function Row({ id, title, note, children }: { id: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <Reveal as="div" y={12} aria-labelledby={id} className="grid gap-4 border-b border-white/12 py-7 md:grid-cols-12 md:gap-10 md:py-8">
      <div className="md:col-span-4">
        <h3 id={id} className="t-title text-balance">
          {title}
        </h3>
        {note && <p className="t-small mt-2 max-w-[22rem] text-ash">{note}</p>}
      </div>
      <ul className="flex flex-wrap content-start gap-x-7 gap-y-2.5 md:col-span-8 md:pt-1">{children}</ul>
    </Reveal>
  );
}

/** Competencias en filas, como una hoja técnica: área y lista, con la leyenda de niveles. */
export function SkillGroups() {
  return (
    <>
      <ul className="flex flex-wrap gap-x-8 gap-y-3">
        {(Object.keys(skillLevels) as SkillLevel[]).map((k) => (
          <li key={k} className="t-label inline-flex items-center gap-2.5 text-mist">
            <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${levelDot[k]}`} />
            {skillLevels[k].label}
          </li>
        ))}
      </ul>

      <div className="mt-10 border-t border-white/12">
        {skillGroups.map((g) => (
          <Row key={g.id} id={`g-${g.id}`} title={g.title} note={g.note}>
            {g.skills.map((s) => (
              <SkillItem key={s.name} skill={s} />
            ))}
          </Row>
        ))}
        <Row id="transversales" title="Competencias transversales" note="Puestas en práctica en los proyectos.">
          {softSkills.map((s) => (
            <SkillItem key={s.name} skill={{ name: s.name, projects: s.projects }} />
          ))}
        </Row>
      </div>
    </>
  );
}
