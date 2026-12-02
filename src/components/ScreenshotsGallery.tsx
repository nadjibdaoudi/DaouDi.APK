import React, { useState, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Language, ScreenshotItem } from '../config/appsConfig';
import { DAOUDI_CONFIG } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { pickText } from '../i18n/translations';
import { filterScreenshots, getNextGalleryIndex } from '../utils/appLogic';

interface ScreenshotsGalleryProps {
  language: Language;
  t: TranslationDictionary;
  activeLightboxItem: ScreenshotItem | null;
  onOpenLightbox: (item: ScreenshotItem) => void;
  onCloseLightbox: () => void;
}

export const ScreenshotsGallery: React.FC<ScreenshotsGalleryProps> = ({
  language,
  t,
  activeLightboxItem,
  onOpenLightbox,
  onCloseLightbox,
}) => {
  const [filter, setFilter] = useState<'all' | 'mobile' | 'tv'>('all');
  const isRtl = language === 'ar';

  const visibleItems = filterScreenshots(DAOUDI_CONFIG.screenshots, filter);
  const allScreenshots = DAOUDI_CONFIG.screenshots;

  const activeIndex = activeLightboxItem
    ? allScreenshots.findIndex((s) => s.id === activeLightboxItem.id)
    : -1;

  const handleNavigate = (dir: 'next' | 'prev') => {
    if (activeIndex < 0) return;
    const nextIdx = getNextGalleryIndex(activeIndex, allScreenshots.length, dir);
    onOpenLightbox(allScreenshots[nextIdx]);
  };

  useEffect(() => {
    if (!activeLightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseLightbox();
      if (e.key === 'ArrowRight') handleNavigate(isRtl ? 'prev' : 'next');
      if (e.key === 'ArrowLeft') handleNavigate(isRtl ? 'next' : 'prev');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const tabs: { id: 'all' | 'mobile' | 'tv'; label: string }[] = [
    { id: 'all', label: t.gallerySection.tabs.all },
    { id: 'mobile', label: t.gallerySection.tabs.mobile },
    { id: 'tv', label: t.gallerySection.tabs.tv },
  ];

  return (
    <section
      id="gallery"
      className="border-b border-white/[0.06] bg-[#090A0E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-red-500">
              {t.gallerySection.sectionLabel}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t.gallerySection.title}
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              {t.gallerySection.subtitle}
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label={t.gallerySection.title}
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-white/10 bg-[#121318] p-1"
          >
            {tabs.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'bg-red-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => {
            const isTv = item.platform === 'tv';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(item)}
                aria-label={`${t.gallerySection.enlargeLabel}: ${pickText(item.title, language)}`}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101116] text-start transition-all duration-200 hover:border-red-500/40 ${
                  isTv ? 'sm:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-black ${
                    isTv ? 'aspect-[16/9]' : 'aspect-[9/14]'
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt={pickText(item.title, language)}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/70 text-zinc-200 opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-xs font-medium text-red-400">
                      {isTv ? 'DaouDi_TV' : 'DaouDi Mobile'}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-white">
                      {pickText(item.title, language)}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                      {pickText(item.caption, language)}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-zinc-500">
          {t.gallerySection.placeholderNote}
        </p>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pickText(activeLightboxItem.title, language)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          onClick={onCloseLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101116] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-red-400">
                  {activeLightboxItem.platform === 'tv' ? 'DaouDi_TV' : 'DaouDi Mobile'}
                  <span aria-hidden="true" className="mx-2 text-zinc-600">
                    ·
                  </span>
                  <span className="tabular-nums text-zinc-400">
                    {activeIndex + 1} / {allScreenshots.length}
                  </span>
                </p>
                <h3 className="truncate text-sm font-semibold text-white">
                  {pickText(activeLightboxItem.title, language)}
                </h3>
              </div>

              <button
                type="button"
                onClick={onCloseLightbox}
                aria-label={t.gallerySection.lightbox.close}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#171922] text-zinc-200 transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Display Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#060608] p-4 sm:p-6">
              <button
                type="button"
                onClick={() => handleNavigate('prev')}
                aria-label={t.gallerySection.lightbox.previous}
                className="absolute start-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur transition-colors hover:bg-red-600"
              >
                {isRtl ? (
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                )}
              </button>

              <img
                src={activeLightboxItem.imageUrl}
                alt={pickText(activeLightboxItem.title, language)}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto rounded-lg object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={() => handleNavigate('next')}
                aria-label={t.gallerySection.lightbox.next}
                className="absolute end-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur transition-colors hover:bg-red-600"
              >
                {isRtl ? (
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Footer Caption */}
            <div className="border-t border-white/10 bg-[#0D0E13] px-5 py-3 text-xs leading-relaxed text-zinc-300">
              {pickText(activeLightboxItem.caption, language)}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
