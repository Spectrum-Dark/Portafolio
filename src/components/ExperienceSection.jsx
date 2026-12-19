export function ExperienceSection({ experience }) {
  return (
    <section
      id="experiencia"
      className="mx-auto max-w-359 px-6 py-20 md:px-11.5 md:py-28"
    >
      <div className="border-t border-white/8 pt-12 md:px-8">
        <Reveal as="h2" className="text-[36px] leading-none font-(--font-weight-instrument) tracking-[-0.022em] md:text-[48px]">
          Experiencia
        </Reveal>

        <div className="mt-10 space-y-6">
          {experience.map((job) => (
            <Reveal as="article" key={job.id} className="linear-panel p-6 md:p-8">
              <div className="flex flex-col justify-between gap-2 border-b border-white/8 pb-4 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="mt-1 text-[20px] font-(--font-weight-instrument) text-heading">
                    {job.role} - {job.organization}
                  </h3>
                </div>
                <span className="font-mono text-[12px] text-muted uppercase">
                  {job.period}
                </span>
              </div>

              <ul className="mt-5 grid gap-3 text-[15px] text-body sm:grid-cols-2">
                {job.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/6 bg-canvas p-4"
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

