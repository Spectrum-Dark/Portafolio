import { scrollToSection } from "../utils/scrollToSection";

export function Footer({ name }) {
  return (
    <footer className="border-t border-rule bg-canvas">
      <div className="mx-auto flex max-w-359 flex-col items-center gap-5 px-5 py-8 text-center text-[12px] text-muted sm:px-6 sm:py-10 sm:text-[13px] md:flex-row md:justify-between md:px-11.5 md:text-left">
        <p className="leading-relaxed">
          © {new Date().getFullYear()} {name}
        </p>
        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap justify-center gap-x-5 gap-y-3 sm:gap-x-7 md:justify-end">
          <a href="#hero" onClick={scrollToSection} className="min-h-8 inline-flex items-center transition-colors hover:text-heading">
            Inicio
          </a>
          <a href="#proyectos" onClick={scrollToSection} className="min-h-8 inline-flex items-center transition-colors hover:text-heading">
            Proyectos
          </a>
          <a href="#contacto" onClick={scrollToSection} className="min-h-8 inline-flex items-center transition-colors hover:text-heading">
            Contacto
          </a>
        </nav>
      </div>
    </footer>
  );
}
