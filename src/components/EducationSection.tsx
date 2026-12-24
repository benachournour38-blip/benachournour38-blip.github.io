import { EDUCATION_DATA, t } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface EducationSectionProps {
  lang: Language;
}

export function EducationSection({ lang }: EducationSectionProps) {
  return (
    <section id="education" className="border-b border-[#E2E8F0] bg-[#F7F9FB] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#142136]">
          {lang === 'en' ? 'Education & Internships' : 'Formation & Stages'}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-4 border-t border-[#DCE3EC] pt-5">
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-[#142136]">
                    ENIM — Monastir
                  </h3>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    2024–2027
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#42526B]">
                  {lang === 'en'
                    ? 'Electrical Engineering — Industrial Computing & Instrumentation'
                    : 'Cycle Ingénieur Génie Électrique — Informatique Industrielle et Instrumentation'}
                </p>
                <p className="mt-1.5 font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                  {lang === 'en'
                    ? 'Ranked 2nd (2nd year) · 3rd (1st year)'
                    : 'Classée 2e (2e année) · 3e (1re année)'}
                </p>
              </div>

              <div className="border-t border-[#E6ECF2] pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-[#142136]">
                    IPEIB
                  </h3>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    2022–2024
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#42526B]">
                  {lang === 'en'
                    ? 'Preparatory Cycle — Mathematics & Physics (MP)'
                    : 'Cycle Préparatoire Mathématiques-Physique (MP)'}
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#E6ECF2] border-t border-[#DCE3EC] text-sm">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-xs text-[#64748B]">
                  {lang === 'en' ? 'Languages' : 'Langues'}
                </dt>
                <dd className="text-right text-[#2C3E57]">
                  {lang === 'en'
                    ? 'Arabic (native) · French · English'
                    : 'Arabe (maternelle) · Français · Anglais'}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-xs text-[#64748B]">
                  {lang === 'en' ? 'Activity' : 'Activité'}
                </dt>
                <dd className="text-right text-[#2C3E57]">
                  {lang === 'en'
                    ? 'ENIM Aerospace Club'
                    : "Club Aérospatial de l'ENIM"}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {EDUCATION_DATA.internships.map((internship) => (
              <div
                key={internship.id}
                className="rounded-xl border border-[#DCE3EC] bg-white p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-medium text-[#2557A7]">
                    {t(internship.role, lang)}
                  </p>
                  <span className="font-mono text-xs text-[#64748B] tabular-nums">
                    {t(internship.period, lang)}
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-[#142136]">
                  {t(internship.organization, lang)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#42526B]">
                  {t(internship.summary, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
