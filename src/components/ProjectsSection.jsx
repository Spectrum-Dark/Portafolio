import { Reveal } from "./Reveal";

export function ProjectsSection({ projects }) {
  return (
    <section
      id="proyectos"
      className="mx-auto max-w-359 px-6 py-24 md:px-11.5 md:py-32"
    >
      <Reveal as="div" className="grid gap-6 border-b border-white/8 pb-10 md:grid-cols-2 md:px-8">
        <h2 className="text-[36px] leading-none font-[510] tracking-[-0.022em] md:text-[48px]">
          Proyectos
        </h2>
        <p className="text-[18px] leading-[1.35] tracking-[-0.012em] text-muted md:text-[24px]">
          Sistemas construidos con enfoque en integridad de datos, reglas de
          negocio y entrega operativa.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2 md:px-8">
        {projects.map((project, index) => (
          <Reveal
            as="article"
            key={project.id}
            delay={index * 0.035}
            className="linear-panel flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[12px] text-faint uppercase">
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>
              <h3 className="mt-3 text-[20px] leading-tight font-[510] tracking-[-0.015em] text-heading">
                {project.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-muted">
                {project.problem}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-white/8 pt-4 text-[14px] text-body">
                {project.highlights.map((item) => (
                  <li key={item}>- {item}</li>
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
          </Reveal>
        ))}
      </div>
    </section>
  );
}
