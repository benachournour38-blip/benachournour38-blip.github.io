import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { UI_COPY, t } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface NavbarProps {
  lang: Language;
  onToggleLanguage: (next: Language) => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'projects', label: UI_COPY.nav.projects },
  { id: 'skills', label: UI_COPY.nav.skills },
  { id: 'education', label: UI_COPY.nav.education },
  { id: 'contact', label: UI_COPY.nav.contact },
] as const;

export function Navbar({ lang, onToggleLanguage, activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="relative mx-auto flex h-14 max-w-6xl items-center justify-end gap-8 px-6 lg:px-8">
        <nav
          aria-label={lang === 'en' ? 'Primary navigation' : 'Navigation principale'}
          className="hidden md:flex items-center gap-7 md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#142136]'
                    : 'text-[#52627A] hover:text-[#142136]'
                }`}
              >
                {t(item.label, lang)}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#2557A7] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'en' ? 'Language selector' : 'Sélecteur de langue'}
            className="inline-flex items-center rounded-lg border border-[#DCE3EC] bg-[#EEF2F6] p-0.5"
          >
            <button
              type="button"
              onClick={() => onToggleLanguage('fr')}
              aria-pressed={lang === 'fr'}
              className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                lang === 'fr'
                  ? 'bg-white text-[#142136] shadow-[0_1px_2px_rgba(20,33,54,0.08)]'
                  : 'text-[#52627A] hover:text-[#142136]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[30px] rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                lang === 'en'
                  ? 'bg-white text-[#142136] shadow-[0_1px_2px_rgba(20,33,54,0.08)]'
                  : 'text-[#52627A] hover:text-[#142136]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? lang === 'en'
                  ? 'Close menu'
                  : 'Fermer le menu'
                : lang === 'en'
                  ? 'Open menu'
                  : 'Ouvrir le menu'
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE3EC] bg-white text-[#142136] hover:bg-[#EEF2F6] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'en' ? 'Mobile navigation' : 'Navigation mobile'}
          className="border-t border-[#E2E8F0] bg-white px-6 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`flex min-h-[42px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EEF4FC] text-[#2557A7]'
                        : 'text-[#42526B] hover:bg-[#F1F5F9] hover:text-[#142136]'
                    }`}
                  >
                    {t(item.label, lang)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
