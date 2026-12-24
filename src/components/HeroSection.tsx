import { ArrowDownRight, ArrowRight, Download } from 'lucide-react';
import { PORTFOLIO_PROFILE, t } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface HeroSectionProps {
  lang: Language;
  onDownloadCv: () => void;
}

export function HeroSection({ lang, onDownloadCv }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-[#E2E8F0] bg-[#FFFFFF]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-12 lg:px-8 lg:pt-20 lg:pb-16">
        <div>
          <p className="text-sm text-[#52627A]">
            {t(PORTFOLIO_PROFILE.academicField, lang)}
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.25rem,4.2vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-[#142136] text-balance">
            {PORTFOLIO_PROFILE.fullName}
          </h1>

          <p className="mt-4 text-[15px] leading-[1.68] text-[#42526B] sm:text-base">
            {t(PORTFOLIO_PROFILE.heroIntro, lang)}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2557A7] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D468A]"
            >
              <span>{lang === 'en' ? 'View Projects' : 'Voir les projets'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onDownloadCv}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#142136] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#94A3B8] hover:bg-[#F7F9FB]"
            >
              <Download className="h-4 w-4 text-[#2557A7]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Download CV (PDF)' : 'Télécharger le CV (PDF)'}</span>
            </button>

            <a
              href="#contact"
              className="inline-flex min-h-[42px] items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#4A5B73] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#142136]"
            >
              <span>{lang === 'en' ? 'Contact' : 'Contact'}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
