import { ArrowUpRight, Play } from 'lucide-react';
import { DEFAULT_COVER_PATH, t, tOpt } from '../data/portfolioData';
import { Language, ProjectCaseStudy } from '../types/portfolio';

interface ProjectsSectionProps {
  lang: Language;
  projects: ProjectCaseStudy[];
  onSelectProject: (projectId: string) => void;
}

export function ProjectsSection({
  lang,
  projects,
  onSelectProject,
}: ProjectsSectionProps) {
  return (
    <section id="projects" className="border-b border-[#E2E8F0] bg-[#F7F9FB] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-[#142136]">
          {lang === 'en' ? 'Projects' : 'Projets'}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE3EC] bg-white transition-colors duration-150 hover:border-[#93B4E0]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project.id)}
                aria-label={t(project.title, lang)}
                className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[#E6ECF2] bg-[#F1F5F9] text-left focus-visible:outline-none"
              >
                {project.coverVideo ? (
                  <>
                    <video
                      src={project.coverImage ? project.coverVideo : `${project.coverVideo}#t=25`}
                      poster={project.coverImage}
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#142136]/75 text-white backdrop-blur-sm transition-colors group-hover:bg-[#2557A7]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  </>
                ) : (
                  <img
                    src={project.coverImage ?? DEFAULT_COVER_PATH}
                    alt={t(project.title, lang)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain bg-[#F1F5F9] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                )}
              </button>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                    <span className="font-mono font-medium text-[#2557A7] tabular-nums">
                      {project.indexLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                    <span>
                      {project.category.map((c) => t(c, lang)).join(' / ')}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#142136]">
                    {t(project.title, lang)}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#4A5B73]">
                    {t(project.shortDescription, lang)}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#E6ECF2] pt-4">
                  <p className="truncate font-mono text-[11px] text-[#52627A]">
                    {project.tools.map((tool) => tOpt(tool, lang)).join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#2557A7] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EEF4FC]"
                  >
                    <span>{lang === 'en' ? 'Details' : 'Voir la fiche'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
