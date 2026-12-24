import { ArrowUp } from 'lucide-react';
import { Language } from '../types/portfolio';

interface FooterProps {
  lang: Language;
  showBackToTop: boolean;
}

export function Footer({ lang, showBackToTop }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!showBackToTop) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={lang === 'en' ? 'Back to top' : 'Retour en haut'}
      className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white/95 text-[#142136] shadow-sm backdrop-blur-sm transition-colors duration-150 hover:border-[#2557A7] hover:text-[#2557A7]"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
