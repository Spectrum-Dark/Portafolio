import portrait from "../assets/img/BryanMQ.png";
import { Reveal } from "./Reveal";
import { scrollToSection } from "../utils/scrollToSection";

export function Hero({ profile }) {
  return (
    <section
      id="hero"
      className="relative mx-auto max-w-359 overflow-hidden px-5 pt-28 pb-14 sm:px-6 sm:pt-32 sm:pb-16 md:px-11.5 md:pt-40 md:pb-20"
    >
      <div className="pointer-events-none absolute inset-x-0 top-20 z-0 hidden justify-end md:top-10 md:right-[-1.5rem] md:flex">
        <Reveal
          as="img"
          src={portrait}
          alt="Retrato de Bryan Muñoz"
          className="hero-portrait h-[390px] w-[55%] object-contain object-top sm:h-[500px] md:h-[610px] md:w-[42%]"
          fetchPriority="high"
          delay={0.15}
        />
      </div>

      <div className="relative z-10 md:px-8">
        <Reveal as="h1" className="max-w-4xl text-[32px] leading-[1.06] font-[510] tracking-[-0.03em] text-heading sm:text-[38px] md:max-w-[68%] md:text-[64px] md:leading-none md:tracking-[-0.022em]">
          Desarrollo de software para empresas.
          <span className="mt-2 block text-[22px] leading-tight font-normal tracking-[-0.015em] text-muted sm:text-[26px] md:mt-3 md:text-[32px] md:leading-[1.15]">Procesos más eficientes. Soluciones confiables.</span>
        </Reveal>

        <Reveal as="div" className="mt-6 flex max-w-2xl flex-col items-start gap-3 border-t border-white/8 pt-4 sm:mt-8 sm:gap-4 sm:pt-5" delay={0.12}>
          <p className="max-w-2xl text-[14px] leading-relaxed tracking-[-0.011em] text-muted sm:text-[15px] sm:leading-[1.6]">
            {profile.summary}
          </p>
          <a href="#proyectos" onClick={scrollToSection} className="text-[13px] text-body transition hover:text-white">
            Explorar casos →
          </a>
        </Reveal>
      </div>

      <div className="linear-casing relative z-10 mt-9 overflow-hidden p-3 sm:mt-14 sm:p-4 md:p-8">
        <div className="linear-light-field pointer-events-none absolute -top-24 left-1/2 h-100 w-100 -translate-x-1/2 rounded-full" />

        <div className="relative grid gap-4 lg:grid-cols-12">
          <div className="linear-panel min-w-0 p-4 sm:p-5 lg:col-span-8">
            <div className="flex flex-col items-start gap-2 border-b border-white/8 pb-3 font-mono text-[11px] leading-relaxed text-muted uppercase sm:flex-row sm:items-center sm:justify-between sm:text-[12px]">
              <span className="break-words">FIG 0.1 - INVENTARIO &amp; FACTURACIÓN</span>
              <span className="text-faint">REACT - LARAVEL 13 - MYSQL</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-white/8 bg-canvas p-3.5">
                <p className="font-mono text-[12px] text-faint">ESQUEMA</p>
                <p className="mt-1 text-[15px] font-[510]">
                  18 tablas en 3FN
                </p>
              </div>
              <div className="rounded-lg border border-white/8 bg-canvas p-3.5">
                <p className="font-mono text-[12px] text-faint">CONTROL</p>
                <p className="mt-1 text-[15px] font-[510]">
                  Kardex - RBAC - SQL
                </p>
              </div>
              <div className="rounded-lg border border-white/8 bg-canvas p-3.5">
                <p className="font-mono text-[12px] text-faint">SALIDAS</p>
                <p className="mt-1 text-[15px] font-[510]">
                  Carta - 58/80mm - XLSX
                </p>
              </div>
            </div>
          </div>

          <div className="linear-panel min-w-0 flex flex-col justify-between p-4 sm:p-5 lg:col-span-4">
            <div>
              <p className="font-mono text-[12px] text-muted uppercase">
            PERFIL PROFESIONAL
              </p>
              <p className="mt-2 break-words text-[14px] leading-relaxed text-body sm:text-[15px] sm:leading-[1.55]">
                {profile.role} - {profile.location}
              </p>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-canvas to-transparent" />
      </div>
    </section>
  );
}
