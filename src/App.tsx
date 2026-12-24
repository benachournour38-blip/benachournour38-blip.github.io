import { useEffect, useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  INITIAL_PROJECTS,
  OFFICIAL_CV_PDF_EN_PATH,
  OFFICIAL_CV_PDF_PATH,
} from './data/portfolioData';
import { Language } from './types/portfolio';

const STORAGE_LANG_KEY = 'lang';
const SECTION_IDS = ['projects', 'skills', 'education', 'contact'];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'en' ? 'en' : 'fr';
    } catch {
      return 'fr';
    }
  });

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('projects');
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const selectedProject = useMemo(
    () => INITIAL_PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const handleDownloadCv = () => {
    const cvUrl =
      lang === 'en' ? OFFICIAL_CV_PDF_EN_PATH : OFFICIAL_CV_PDF_PATH;
    const cvFilename =
      lang === 'en' ? 'CV_Nour_Ben_Achour_EN.pdf' : 'CV_Nour_Ben_Achour_FR.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = cvFilename;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#F7F9FB] text-[#142136]">
      <Navbar
        lang={lang}
        onToggleLanguage={setLang}
        activeSection={activeSection}
      />

      <main>
        <HeroSection lang={lang} onDownloadCv={handleDownloadCv} />
        <ProjectsSection
          lang={lang}
          projects={INITIAL_PROJECTS}
          onSelectProject={setSelectedProjectId}
        />
        <SkillsSection lang={lang} />
        <EducationSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} showBackToTop={showBackToTop} />

      <ProjectCaseStudyModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProjectId(null)}
      />
    </div>
  );
}
