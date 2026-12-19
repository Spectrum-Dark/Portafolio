import { Mail } from "lucide-react";
import { siGithub, siTiktok, siWhatsapp } from "simple-icons";
import { Reveal } from "./Reveal";

const iconLinkClass =
  "inline-flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-body transition hover:border-white/25 hover:bg-soft-wash hover:text-heading active:scale-95";

export function ContactSection({ profile }) {
  const links = [
    { label: "GitHub", href: profile.links.github, icon: siGithub },
    { label: "TikTok", href: profile.links.tiktok, icon: siTiktok },
    { label: "Correo electrónico", href: `mailto:${profile.email}`, Icon: Mail },
    { label: "WhatsApp", href: profile.links.whatsapp, icon: siWhatsapp },
  ];

  return (
    <section
      id="contacto"
      className="mx-auto max-w-359 px-5 py-16 text-center sm:px-6 sm:py-24 md:px-11.5 md:py-36"
    >
      <div className="mx-auto max-w-180.5">
        <Reveal as="h2" className="text-[32px] leading-[1.06] font-[510] tracking-[-0.03em] text-heading sm:text-[48px] md:text-[72px] md:leading-none md:tracking-[-0.022em]">
          Hablemos de tu próximo proyecto.
        </Reveal>
        <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-muted sm:mt-5 sm:text-[15px]">
          Encuéntrame en mis redes o escríbeme directamente.
        </p>
        <Reveal as="ul" className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4" delay={0.08}>
          {links.map(({ label, href, icon, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                title={label}
                target={label === "GitHub" || label === "TikTok" || label === "WhatsApp" ? "_blank" : undefined}
                rel={label === "GitHub" || label === "TikTok" || label === "WhatsApp" ? "noreferrer" : undefined}
                className={iconLinkClass}
              >
                {Icon ? (
                  <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
                    <path d={icon.path} />
                  </svg>
                )}
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
