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
      className="mx-auto max-w-359 px-6 py-24 text-center md:px-11.5 md:py-36"
    >
      <div className="mx-auto max-w-180.5">
        <Reveal as="h2" className="text-[38px] leading-[1.04] font-[510] tracking-[-0.022em] text-heading sm:text-[52px] md:text-[72px] md:leading-none">
          Hablemos de tu próximo proyecto.
        </Reveal>
        <p className="mt-5 text-[14px] text-muted sm:text-[15px]">
          Encuéntrame en mis redes o escríbeme directamente.
        </p>
        <Reveal as="ul" className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4" delay={0.08}>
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
