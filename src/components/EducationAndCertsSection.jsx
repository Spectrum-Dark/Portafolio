export function EducationAndCertsSection({ education, certifications }) {
  return (
    <section
      id="formacion"
      className="mx-auto max-w-359 px-6 py-16 md:px-11.5 md:py-24"
    >
      <div className="border-t border-white/8 pt-10 sm:pt-12 md:px-8">
        <Reveal as="h2" className="text-[34px] leading-tight font-[510] tracking-[-0.022em] text-heading sm:text-[42px] md:text-[48px]">
          Formación y certificados
        </Reveal>

        <Reveal as="article" className="linear-panel mt-8 p-5 sm:mt-10 sm:p-7" delay={0.08}>
          <div className="grid gap-8 md:grid-cols-2 md:gap-0">
            <div className="min-w-0 md:pr-8">
              <h3 className="font-mono text-[12px] text-muted uppercase">
                Formación académica
              </h3>
              <ul className="mt-4 divide-y divide-white/8">
                {education.map((item) => (
                  <li key={item.degree} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-[15px] font-[510] leading-snug text-heading">
                      {item.degree}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">
                      {item.institution} - {item.status}
                      {item.period && ` (${item.period})`}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 border-t border-white/8 pt-7 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <h3 className="font-mono text-[12px] text-muted uppercase">
                Certificados
              </h3>
              {certifications.length > 0 ? (
                <ul className="mt-4 divide-y divide-white/8">
                  {certifications.map((cert) => (
                    <li key={cert.title} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="text-[15px] font-[510] leading-snug text-heading">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted">
                        {cert.issuer}{cert.date && ` - ${cert.date}`}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-[14px] leading-relaxed text-muted">Consulta los documentos originales.</p>
              )}
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/8 pt-4">
                <a href="/Certificados%20Adquiridos.pdf" target="_blank" rel="noreferrer" className="text-[13px] text-body underline decoration-white/20 underline-offset-4 transition hover:text-heading">
                  Certificados adquiridos
                </a>
                <a href="/Titulos%20Otorgados.pdf" target="_blank" rel="noreferrer" className="text-[13px] text-body underline decoration-white/20 underline-offset-4 transition hover:text-heading">
                  Títulos otorgados
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
import { Reveal } from "./Reveal";

