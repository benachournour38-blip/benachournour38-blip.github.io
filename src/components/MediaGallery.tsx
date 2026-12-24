import { Maximize2, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { t, tOpt } from '../data/portfolioData';
import { Language, ProjectMediaItem } from '../types/portfolio';

interface MediaGalleryProps {
  lang: Language;
  items: ProjectMediaItem[];
}

export function MediaGallery({ lang, items }: MediaGalleryProps) {
  const [lightboxItem, setLightboxItem] = useState<ProjectMediaItem | null>(null);
  const [comparePosition, setComparePosition] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {items.map((item) => {
          const splitPct = comparePosition[item.id] ?? 50;

          return (
            <figure
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F8FAFC]"
            >
              <div className="relative aspect-video w-full overflow-hidden border-b border-[#E6ECF2] bg-[#F1F5F9]">
                {item.type === 'comparison' && item.beforeSrc && item.afterSrc ? (
                  <div className="relative h-full w-full select-none">
                    <img
                      src={item.afterSrc}
                      alt={t(item.title, lang)}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-y-0 left-0 overflow-hidden"
                      style={{ width: `${splitPct}%` }}
                    >
                      <img
                        src={item.beforeSrc}
                        alt={t(item.beforeLabel ?? item.title, lang)}
                        referrerPolicy="no-referrer"
                        className="h-full w-full max-w-none object-cover"
                      />
                    </div>
                    <div
                      className="pointer-events-none absolute inset-y-0 w-px bg-[#2557A7]"
                      style={{ left: `${splitPct}%` }}
                    />
                    <div className="absolute inset-x-4 bottom-3 flex items-center gap-3 rounded-lg bg-white/90 px-3 py-1.5 backdrop-blur-sm">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-[#2557A7]" aria-hidden="true" />
                      <input
                        type="range"
                        min={5}
                        max={95}
                        value={splitPct}
                        aria-label={lang === 'en' ? 'Comparison split position' : 'Curseur de comparaison'}
                        onChange={(e) =>
                          setComparePosition((prev) => ({
                            ...prev,
                            [item.id]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#2557A7]"
                      />
                    </div>
                  </div>
                ) : item.type === 'video' && item.src ? (
                  <video
                    src={tOpt(item.src, lang)}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain bg-[#142136]"
                  >
                    {lang === 'en'
                      ? 'Your browser does not support embedded video playback.'
                      : 'Votre navigateur ne prend pas en charge la lecture vidéo intégrée.'}
                  </video>
                ) : item.src ? (
                  <>
                    <img
                      src={tOpt(item.src, lang)}
                      alt={t(item.title, lang)}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain bg-[#F1F5F9]"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={
                        lang === 'en'
                          ? `Inspect ${t(item.title, lang)} full screen`
                          : `Agrandir ${t(item.title, lang)}`
                      }
                      className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#DCE3EC] bg-white/90 text-[#142136] backdrop-blur-sm transition-colors hover:bg-[#2557A7] hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </>
                ) : null}
              </div>

              <figcaption className="flex flex-1 flex-col justify-between bg-white p-4">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#142136]">
                    {t(item.title, lang)}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5B73]">
                    {t(item.caption, lang)}
                  </p>
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {lightboxItem && lightboxItem.src && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(lightboxItem.title, lang)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#142136]/55 p-6 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E6ECF2] px-5 py-3.5">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#142136]">
                  {t(lightboxItem.title, lang)}
                </h3>
                <p className="text-xs text-[#52627A]">
                  {t(lightboxItem.caption, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={lang === 'en' ? 'Close preview' : 'Fermer'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE3EC] bg-[#F7F9FB] text-[#142136] hover:bg-[#EEF2F6]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center bg-[#F1F5F9] p-4">
              <img
                src={tOpt(lightboxItem.src, lang)}
                alt={t(lightboxItem.title, lang)}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
