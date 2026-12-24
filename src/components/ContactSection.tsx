import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/portfolioData';
import { Language } from '../types/portfolio';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  return (
    <section id="contact" className="bg-[#FFFFFF] py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#142136]">
            Contact
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
                lang === 'en'
                  ? 'PFE Internship — Nour Ben Achour'
                  : 'Stage PFE — Nour Ben Achour'
              )}`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2557A7] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D468A]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Send Email' : 'Envoyer un e-mail'}</span>
            </a>

            {CONTACT_CONFIG.linkedinUrl && (
              <a
                href={CONTACT_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-medium text-[#142136] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F7F9FB]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#2557A7]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}

            {CONTACT_CONFIG.githubUrl && (
              <a
                href={CONTACT_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-medium text-[#142136] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F7F9FB]"
              >
                <Github className="h-3.5 w-3.5 text-[#2557A7]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
