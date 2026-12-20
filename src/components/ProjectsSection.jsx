import { Reveal } from "./Reveal";

export function ProjectsSection({ projects }) {
  return (
    <section
      id="proyectos"
      className="mx-auto max-w-359 px-5 py-16 sm:px-6 sm:py-20 md:px-11.5 md:py-32"
    >
      <Reveal as="div" className="grid gap-4 border-b border-white/8 pb-7 sm:gap-6 sm:pb-10 md:grid-cols-2 md:px-8">
        <h2 className="text-[32px] leading-tight font-[510] tracking-[-0.022em] sm:text-[40px] md:text-[48px]">
          Proyectos
        </h2>
        <p className="text-[16px] leading-relaxed tracking-[-0.012em] text-muted sm:text-[18px] md:text-[24px] md:leading-[1.35]">
          Soluciones orientadas a mejorar procesos, organizar información y apoyar la operación.
        </p>
      </Reveal>

      <div className="mt-7 grid gap-3 sm:mt-10 sm:gap-4 md:grid-cols-2 md:px-8">
        {projects.map((project, index) => (
          <Reveal
            as="article"
            key={project.id}
            delay={index * 0.035}
            className="linear-panel flex flex-col justify-between p-5 sm:p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3 font-mono text-[10px] leading-relaxed text-faint uppercase sm:text-[12px]">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3 className="mt-3 text-[20px] leading-tight font-[510] tracking-[-0.015em] text-heading">
                {project.title}
              </h3>
              {project.subtitle && <p className="mt-1 text-[13px] text-body">{project.subtitle}</p>}
              <p className="mt-3 text-[15px] leading-[1.6] text-muted">
                {project.problem}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-white/8 pt-4 text-[14px] text-body">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/8 bg-canvas px-3 py-1 font-mono text-[12px] text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-10 w-fit items-center gap-2 rounded-full bg-button px-4 text-[13px] font-medium text-canvas transition hover:bg-white">
                Ver proyecto <span aria-hidden="true">↗</span>
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
