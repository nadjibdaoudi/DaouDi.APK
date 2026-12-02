import React, { useState } from 'react';
import { Download, BookOpen, Code2, Tv, Check, Monitor } from 'lucide-react';
import type { Language, ScreenshotItem } from '../config/appsConfig';
import { DAOUDI_CONFIG } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { pickText } from '../i18n/translations';
import { isDownloadConfigured } from '../utils/appLogic';
import { DaouDiTvIcon } from './BrandLogos';

interface TvAppSectionProps {
  language: Language;
  t: TranslationDictionary;
  onTriggerDownload: (appId: 'mobile' | 'tv', url: string | null, label: string) => void;
  onOpenScreenshot: (item: ScreenshotItem) => void;
  onSelectTvGuide: () => void;
}

export const TvAppSection: React.FC<TvAppSectionProps> = ({
  language,
  t,
  onTriggerDownload,
  onOpenScreenshot,
  onSelectTvGuide,
}) => {
  const tv = DAOUDI_CONFIG.apps.tv;
  const tvScreenshots = DAOUDI_CONFIG.screenshots.filter((s) => s.platform === 'tv');
  const [activeTvIndex, setActiveTvIndex] = useState(0);
  const activeShot = tvScreenshots[activeTvIndex] ?? tvScreenshots[0];
  const githubConfigured = isDownloadConfigured(tv.githubUrl);

  return (
    <section
      id="tv-app"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#050507] py-20 sm:py-28"
    >
      <div className="daoudi-tv-glow pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/[0.08] bg-gradient-to-b from-[#121319] to-[#0B0C10] p-6 sm:p-10 lg:p-12">
          {/* Header Row */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-red-500">
                {t.tvSection.sectionLabel}
              </p>

              <div className="mt-4 flex items-center gap-4">
                <DaouDiTvIcon size={64} />
                <div>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {tv.name}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400">
                    {pickText(tv.tagline, language)}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-zinc-300">
                {pickText(tv.shortDescription, language)}
              </p>

              {/* Supported Devices inline text */}
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <Tv className="h-4 w-4 text-red-500 shrink-0" aria-hidden="true" />
                <span className="text-zinc-500">{t.tvSection.specs.devices}:</span>
                {tv.supportedDevices.map((device, index) => (
                  <React.Fragment key={index}>
                    <span className="font-medium text-zinc-200">
                      {pickText(device, language)}
                    </span>
                    {index < tv.supportedDevices.length - 1 && (
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Specs Grid */}
              <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-4">
                <div>
                  <dt className="text-xs text-zinc-500">{t.tvSection.specs.version}</dt>
                  <dd className="mt-1 text-sm font-medium text-zinc-100 tabular-nums">
                    {tv.currentVersion ?? t.mobileSection.pendingValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">{t.tvSection.specs.size}</dt>
                  <dd className="mt-1 text-sm font-medium text-zinc-100 tabular-nums">
                    {tv.apkFileSize ?? t.mobileSection.pendingValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">{t.tvSection.specs.minAndroid}</dt>
                  <dd className="mt-1 text-sm font-medium text-zinc-100 tabular-nums">
                    {tv.minAndroidVersion}
                  </dd>
                </div>
              </dl>

              {/* Highlights */}
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-white">
                  {t.tvSection.highlightsHeading}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {tv.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                      <span>{pickText(item, language)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* TV Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onTriggerDownload('tv', tv.primaryApkUrl, `${tv.name} (Universal TV APK)`)
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.tvSection.downloadBtn}</span>
                </button>

                <a
                  href="#guides"
                  onClick={onSelectTvGuide}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#161821] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-[#1e202b] whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                  <span>{t.tvSection.installGuideBtn}</span>
                </a>

                {githubConfigured ? (
                  <a
                    href={tv.githubUrl ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Code2 className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span>{t.tvSection.sourceCodeBtn}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onTriggerDownload('tv', null, `${tv.name} — ${t.tvSection.sourceCodeBtn}`)
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Code2 className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span>{t.tvSection.sourceCodeBtn}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right: Widescreen Android TV Interface Mockup & Switcher */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/15 bg-[#07080B] p-3 shadow-2xl">
                <button
                  type="button"
                  onClick={() => activeShot && onOpenScreenshot(activeShot)}
                  aria-label={`${t.gallerySection.enlargeLabel}: ${
                    activeShot ? pickText(activeShot.title, language) : t.tvSection.tvShowcaseLabel
                  }`}
                  className="group relative block w-full overflow-hidden rounded-xl bg-black text-start"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    {activeShot && (
                      <img
                        src={activeShot.imageUrl}
                        alt={pickText(activeShot.title, language)}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {activeShot ? pickText(activeShot.title, language) : ''}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-300">
                          {activeShot ? pickText(activeShot.caption, language) : ''}
                        </p>
                      </div>
                      <Monitor className="h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
                    </div>
                  </div>
                </button>
              </div>

              {/* Thumbnail selector for TV screens */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                {tvScreenshots.map((shot, idx) => {
                  const isActive = idx === activeTvIndex;
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => setActiveTvIndex(idx)}
                      className={`flex items-center gap-3 rounded-xl border p-2.5 text-start transition-colors ${
                        isActive
                          ? 'border-red-500/60 bg-red-600/10 text-white'
                          : 'border-white/10 bg-[#0D0E13] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                      }`}
                    >
                      <img
                        src={shot.imageUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-12 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <span className="truncate text-xs font-medium">
                        {pickText(shot.title, language)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
