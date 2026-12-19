import { scrollToSection } from "../utils/scrollToSection";

export function Footer({ name }) {
  return (
    <footer className="border-t border-rule bg-canvas">
      <div className="mx-auto flex max-w-359 flex-col justify-between gap-4 px-6 py-10 text-[13px] text-muted md:flex-row md:px-11.5">
        <p>
          © {new Date().getFullYear()} {name}
        </p>
        <div className="flex gap-6">
          <a href="#hero" onClick={scrollToSection} className="hover:text-heading">
            Inicio
          </a>
          <a href="#proyectos" onClick={scrollToSection} className="hover:text-heading">
            Proyectos
          </a>
          <a href="#contacto" onClick={scrollToSection} className="hover:text-heading">
            Contacto
          </a>
        </div>
      </div>
    </footer>
  );
}
