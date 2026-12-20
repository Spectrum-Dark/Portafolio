const GROUPS = [
  { key: "languages", code: "FIG 01", label: "Lenguajes" },
  { key: "frameworks", code: "FIG 02", label: "Web & Frameworks" },
  { key: "mobile", code: "FIG 03", label: "Móvil" },
  { key: "databases", code: "FIG 04", label: "Bases de datos" },
  { key: "toolingAndApis", code: "FIG 05", label: "APIs & Control" },
  { key: "infrastructure", code: "FIG 06", label: "Redes & Soporte" },
  { key: "automationAndAi", code: "FIG 07", label: "Automatización & IA" },
  { key: "deployment", code: "FIG 08", label: "Despliegue & plataformas" },
  { key: "languagesAndCommunication", code: "FIG 09", label: "Idiomas" },
];

export function SkillsSection({ skills }) {
  return (
    <section
      id="competencias"
      className="mx-auto max-w-359 px-5 py-16 sm:px-6 sm:py-20 md:px-11.5 md:py-28"
    >
      <div className="border-t border-white/8 pt-10 sm:pt-12 md:px-8">
        <Reveal as="h2" className="max-w-3xl text-[30px] leading-[1.08] font-(--font-weight-instrument) tracking-[-0.022em] sm:text-[38px] md:text-[48px]">
          Competencias técnicas.
          <span className="text-muted">
            {" "}
            Conocimientos aplicados a desarrollo y operación.
          </span>
        </Reveal>

        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-white/8 bg-white/8 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map(({ key, code, label }, index) => (
            <Reveal as="div" key={key} delay={index * 0.02} className="bg-canvas p-5 sm:p-6">
              <p className="font-mono text-[10px] text-faint uppercase sm:text-[12px]">
                {code} · {label}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {(skills[key] || []).map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/8 bg-panel px-3 py-1 text-[13px] text-body"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
import { Reveal } from "./Reveal";

