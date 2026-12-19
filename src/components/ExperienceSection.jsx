export function ExperienceSection({ experience }) {
  return (
    <section
      id="experiencia"
      className="mx-auto max-w-359 px-5 py-16 sm:px-6 sm:py-20 md:px-11.5 md:py-28"
    >
      <div className="border-t border-white/8 pt-10 sm:pt-12 md:px-8">
        <Reveal as="h2" className="text-[32px] leading-tight font-(--font-weight-instrument) tracking-[-0.022em] sm:text-[40px] md:text-[48px]">
          Experiencia
        </Reveal>

        <div className="mt-7 space-y-4 sm:mt-10 sm:space-y-6">
          {experience.map((job) => (
            <Reveal as="article" key={job.id} className="linear-panel p-5 sm:p-6 md:p-8">
              <div className="flex flex-col justify-between gap-2 border-b border-white/8 pb-4 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="mt-1 text-[17px] leading-snug font-(--font-weight-instrument) text-heading sm:text-[20px]">
                    {job.role} - {job.organization}
                  </h3>
                </div>
                <span className="font-mono text-[12px] text-muted uppercase">
                  {job.period}
                </span>
              </div>

              <ul className="mt-4 grid gap-2.5 text-[14px] leading-relaxed text-body sm:mt-5 sm:grid-cols-2 sm:gap-3 sm:text-[15px]">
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

