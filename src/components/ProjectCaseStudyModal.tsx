import { ExternalLink, FileText, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import { t, tOpt } from '../data/portfolioData';
import { Language, ProjectCaseStudy } from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { MediaGallery } from './MediaGallery';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  lang,
  onClose,
}: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLessons = Boolean(
    project.lessonsAndFutureWork && project.lessonsAndFutureWork.length > 0
  );
  const hasLinks = Boolean(
    project.links.githubUrl ||
      project.links.demoUrl ||
      project.links.documentationUrl
  );

  let step = 0;
  const nextNum = () => String(++step).padStart(2, '0');

  const overviewNum = nextNum();
  const architectureNum = nextNum();
  const mediaNum = project.mediaGallery.length > 0 ? nextNum() : null;
  const resultsNum = project.evaluationMetrics.length > 0 ? nextNum() : null;
  const lessonsNum = hasLessons ? nextNum() : null;
  const docsNum = hasLinks ? nextNum() : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#142136]/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="mx-auto min-h-screen max-w-4xl px-4 py-6 sm:px-6 lg:py-10">
        <article
          className="overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white/95 px-6 py-4 backdrop-blur-md">
            <div className="min-w-0">
              <p className="truncate text-xs text-[#64748B]">
                <span className="font-mono font-medium text-[#2557A7] tabular-nums">
                  {project.indexLabel}
                </span>
                <span aria-hidden="true" className="mx-2 text-[#CBD5E1]">
                  ·
                </span>
                <span>
                  {project.category.map((c) => t(c, lang)).join(' / ')}
                </span>
              </p>
              <h2
                id="case-study-title"
                className="mt-0.5 truncate font-display text-lg font-semibold text-[#142136]"
              >
                {t(project.title, lang)}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close' : 'Fermer'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] text-[#142136] shrink-0 transition-colors hover:bg-[#EEF2F6]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-9 px-6 py-7 sm:px-8 sm:py-8">
            <figure className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F8FAFC]">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F1F5F9]">
                {project.coverVideo ? (
                  <video
                    src={project.coverVideo}
                    poster={project.coverImage}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain bg-[#142136]"
                  />
                ) : (
                  <img
                    src={project.coverImage}
                    alt={t(project.title, lang)}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain bg-[#F1F5F9]"
                  />
                )}
              </div>
              <figcaption className="border-t border-[#E6ECF2] px-4 py-2.5 text-xs text-[#52627A]">
                {t(project.coverCaption, lang)}
              </figcaption>
            </figure>

            <section className="space-y-3">
              <h3 className="font-display text-base font-semibold text-[#142136]">
                {overviewNum}. {lang === 'en' ? 'Overview' : 'Vue d’ensemble'}
              </h3>
              <div className="space-y-2 text-sm leading-[1.7] text-[#42526B]">
                {t(project.overview, lang)
                  .split(/\n\s*\n/)
                  .map((paragraph, idx) => (
                    <p key={idx} className="whitespace-pre-line">
                      {paragraph}
                    </p>
                  ))}
              </div>
              {project.tools.length > 0 && (
                <p className="pt-1 font-mono text-xs text-[#52627A]">
                  {project.tools.map((tool) => tOpt(tool, lang)).join(' · ')}
                </p>
              )}
            </section>

            <section className="space-y-4 border-t border-[#E6ECF2] pt-8">
              <h3 className="font-display text-base font-semibold text-[#142136]">
                {architectureNum}. {lang === 'en' ? 'Architecture' : 'Architecture'}
              </h3>
              {t(project.architectureSummary, lang).trim() && (
                <div className="space-y-1.5 text-sm leading-relaxed text-[#42526B]">
                  {t(project.architectureSummary, lang)
                    .split(/\n\s*\n/)
                    .map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                </div>
              )}

              {project.architectureImage ? (
                <figure className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-white p-3 sm:p-4">
                  <img
                    src={tOpt(project.architectureImage, lang)}
                    alt={
                      lang === 'en'
                        ? `System architecture diagram — ${t(project.title, lang)}`
                        : `Schéma d'architecture — ${t(project.title, lang)}`
                    }
                    referrerPolicy="no-referrer"
                    className="h-auto w-full object-contain"
                  />
                </figure>
              ) : (
                project.diagramType && (
                  <ArchitectureDiagram type={project.diagramType} lang={lang} />
                )
              )}

              {project.architectureModules.length > 0 && (
                <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
                  {project.architectureModules.map((mod, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] p-4"
                    >
                      <h4 className="font-display text-sm font-semibold text-[#142136]">
                        {t(mod.name, lang)}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4A5B73]">
                        {t(mod.detail, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {mediaNum && (
              <section className="space-y-4 border-t border-[#E6ECF2] pt-8">
                <h3 className="font-display text-base font-semibold text-[#142136]">
                  {mediaNum}. {lang === 'en' ? 'Visuals' : 'Visuels'}
                </h3>
                <MediaGallery lang={lang} items={project.mediaGallery} />
              </section>
            )}

            {resultsNum && (
              <section className="space-y-4 border-t border-[#E6ECF2] pt-8">
                <h3 className="font-display text-base font-semibold text-[#142136]">
                  {resultsNum}.{' '}
                  {project.evaluationNotes
                    ? lang === 'en'
                      ? 'Results'
                      : 'Résultats'
                    : lang === 'en'
                      ? 'Key Specifications'
                      : 'Caractéristiques clés'}
                </h3>
                {project.evaluationNotes && (
                  <p className="text-sm leading-relaxed text-[#42526B]">
                    {t(project.evaluationNotes, lang)}
                  </p>
                )}
                <div className="overflow-x-auto rounded-lg border border-[#DCE3EC]">
                  <table className="w-full min-w-[460px] text-left text-xs sm:text-sm">
                    <tbody className="divide-y divide-[#E6ECF2] bg-white">
                      {project.evaluationMetrics.map((row) => (
                        <tr key={row.id}>
                          <td className="px-4 py-3 font-medium text-[#142136] whitespace-nowrap">
                            {tOpt(row.metric, lang)}
                          </td>
                          <td className="px-4 py-3 text-[#4A5B73]">
                            {t(row.definition, lang)}
                          </td>
                          <td className="px-4 py-3 text-right font-mono text-xs font-medium text-[#2557A7] tabular-nums whitespace-nowrap">
                            {t(row.statusValue, lang)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {lessonsNum && project.lessonsAndFutureWork && (
              <section className="space-y-3 border-t border-[#E6ECF2] pt-8">
                <h3 className="font-display text-base font-semibold text-[#142136]">
                  {lessonsNum}.{' '}
                  {project.lessonsHeading
                    ? t(project.lessonsHeading, lang)
                    : lang === 'en'
                      ? 'Limits & Next Steps'
                      : 'Limites & Suite'}
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed text-[#42526B]">
                  {project.lessonsAndFutureWork.map((item, idx) => (
                    <li key={idx}>— {t(item, lang)}</li>
                  ))}
                </ul>
              </section>
            )}

            {docsNum && (
              <section className="space-y-3 border-t border-[#E6ECF2] pt-8">
                <h3 className="font-display text-base font-semibold text-[#142136]">
                  {docsNum}. {lang === 'en' ? 'Documentation' : 'Documentation'}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  {project.links.documentationUrl && (
                    <a
                      href={project.links.documentationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#142136] whitespace-nowrap shrink-0 hover:border-[#2557A7] hover:text-[#2557A7] hover:bg-[#F0F5FC]"
                    >
                      <FileText className="h-4 w-4 text-[#2557A7]" aria-hidden="true" />
                      <span>
                        {lang === 'en' ? 'Open Technical Report (PDF)' : 'Ouvrir le rapport technique (PDF)'}
                      </span>
                    </a>
                  )}
                  {project.links.githubUrl && (
                    <a
                      href={project.links.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2557A7] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#1D468A]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.links.demoUrl && (
                    <a
                      href={project.links.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#142136] whitespace-nowrap shrink-0 hover:bg-[#F1F5F9]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Demo' : 'Démo'}</span>
                    </a>
                  )}
                </div>
              </section>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
