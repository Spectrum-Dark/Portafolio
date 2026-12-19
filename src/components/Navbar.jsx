import { useState } from "react";
import { animated, useReducedMotion, useTransition } from "@react-spring/web";
import {
  BriefcaseBusiness,
  CodeXml,
  Download,
  FileText,
  FolderKanban,
  GraduationCap,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { scrollToSection } from "../utils/scrollToSection";

const navItems = [
  { href: "#proyectos", label: "Proyectos", Icon: FolderKanban },
  { href: "#experiencia", label: "Experiencia", Icon: BriefcaseBusiness },
  { href: "#competencias", label: "Competencias", Icon: CodeXml },
  { href: "#formacion", label: "Formación", Icon: GraduationCap },
  { href: "#contacto", label: "Contacto", Icon: Mail },
];

export function Navbar({ cvUrl }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const menuTransitions = useTransition(menuOpen, {
    from: { opacity: 0, transform: "translate3d(0,-10px,0) scale(0.98)" },
    enter: { opacity: 1, transform: "translate3d(0,0,0) scale(1)" },
    leave: { opacity: 0, transform: "translate3d(0,-8px,0) scale(0.985)" },
    config: { tension: 280, friction: 24 },
    immediate: prefersReducedMotion,
  });

  function handleNavigation(event) {
    scrollToSection(event);
    setMenuOpen(false);
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/8 bg-canvas/85 backdrop-blur-xl">
      <nav
        aria-label="Navegación principal"
        className="relative mx-auto flex min-h-18 max-w-359 items-center justify-between gap-3 px-5 py-3 sm:px-6 md:px-11.5"
      >
        <a
          href="#hero"
          onClick={handleNavigation}
          className="group inline-flex min-w-0 items-center gap-2.5 text-[14px] font-[510] text-heading sm:text-[15px]"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-body transition group-hover:border-white/20 group-hover:text-heading">
            <BriefcaseBusiness size={17} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate">Bryan Muñoz</span>
        </a>

        {menuTransitions((style, item) =>
          item ? (
            <animated.ul
              id="portfolio-navigation"
              style={style}
              className="linear-panel absolute inset-x-4 top-[calc(100%+0.5rem)] flex flex-col gap-1 p-2 shadow-2xl md:hidden"
            >
              {navItems.map(({ href, label, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={handleNavigation}
                    className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-[13px] text-muted transition-colors hover:bg-white/5 hover:text-heading"
                  >
                    <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </animated.ul>
          ) : null,
        )}

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                onClick={handleNavigation}
                className="flex min-h-10 items-center gap-2 rounded-lg px-2.5 text-[13px] text-muted transition-colors hover:bg-white/5 hover:text-heading lg:px-3"
              >
                <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <a
            href={cvUrl}
            download
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-button px-3.5 text-[13px] font-medium text-canvas transition hover:bg-white active:scale-97 sm:px-4"
          >
            <FileText size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>CV</span>
            <Download className="hidden sm:block" size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="portfolio-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-heading transition hover:bg-white/10 md:hidden"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
