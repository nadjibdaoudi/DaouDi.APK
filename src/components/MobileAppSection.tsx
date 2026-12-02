import React from 'react';
import { Download, Github, FileText, Check, Smartphone, ChevronRight, ChevronLeft } from 'lucide-react';
import type { Language, ScreenshotItem } from '../config/appsConfig';
import { DAOUDI_CONFIG } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { pickText } from '../i18n/translations';
import { isDownloadConfigured } from '../utils/appLogic';
import { DaouDiMobileIcon } from './BrandLogos';

interface MobileAppSectionProps {
  language: Language;
  t: TranslationDictionary;
  onTriggerDownload: (appId: 'mobile' | 'tv', url: string | null, label: string) => void;
  onOpenScreenshot: (item: ScreenshotItem) => void;
}

export const MobileAppSection: React.FC<MobileAppSectionProps> = ({
  language,
  t,
  onTriggerDownload,
  onOpenScreenshot,
}) => {
  const mobile = DAOUDI_CONFIG.apps.mobile;
  const isRtl = language === 'ar';
  const DirectionalChevron = isRtl ? ChevronLeft : ChevronRight;
  const mobileScreenshots = DAOUDI_CONFIG.screenshots.filter((s) => s.platform === 'mobile');
  const githubConfigured = isDownloadConfigured(mobile.githubUrl);

  const specs = [
    {
      label: t.mobileSection.specs.version,
      value: mobile.currentVersion ?? t.mobileSection.pendingValue,
    },
    {
      label: t.mobileSection.specs.size,
      value: mobile.apkFileSize ?? t.mobileSection.pendingValue,
    },
    {
      label: t.mobileSection.specs.minAndroid,
      value: mobile.minAndroidVersion,
    },
    {
      label: t.mobileSection.specs.updated,
      value: mobile.lastUpdated ?? t.mobileSection.pendingValue,
    },
  ];

  return (
    <section
      id="mobile-app"
      className="border-b border-white/[0.06] bg-[#090A0E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: App Identity, Specs, Features & Actions */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-red-500">
              {t.mobileSection.sectionLabel}
            </p>

            <div className="mt-4 flex items-center gap-4">
              <DaouDiMobileIcon size={64} />
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {mobile.name}
                </h2>
                <p className="mt-1 text-sm text-zinc-400">
                  {pickText(mobile.tagline, language)}
                </p>
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-zinc-300">
              {pickText(mobile.shortDescription, language)}
            </p>

            {/* Clean Typographic Specs Grid */}
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-white/[0.08] py-5 sm:grid-cols-4">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-xs text-zinc-500">{spec.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-zinc-100 tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Architecture options summary */}
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5 text-zinc-500">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.mobileSection.specs.architectures}:</span>
              </span>
              {mobile.architectures.map((arch, idx) => (
                <React.Fragment key={arch.id}>
                  <span className="font-mono text-zinc-300">{arch.abi}</span>
                  {idx < mobile.architectures.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-600">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Editable Confirmed Highlights */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-white">
                {t.mobileSection.featuresHeading}
              </h3>
              <ul className="mt-4 space-y-3">
                {mobile.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-500"
                      aria-hidden="true"
                    />
                    <span>{pickText(item, language)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onTriggerDownload(
                    'mobile',
                    mobile.primaryApkUrl,
                    `${mobile.name} (Universal APK)`
                  )
                }
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.mobileSection.downloadBtn}</span>
              </button>

              {githubConfigured ? (
                <a
                  href={mobile.githubUrl ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121318] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-[#1a1c24] whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{t.mobileSection.githubBtn}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onTriggerDownload(
                      'mobile',
                      null,
                      `${mobile.name} — ${t.mobileSection.githubBtn}`
                    )
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#121318] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-[#1a1c24] whitespace-nowrap shrink-0"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{t.mobileSection.githubBtn}</span>
                </button>
              )}

              <a
                href="#whats-new"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-transparent px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                <span>{t.mobileSection.releaseNotesBtn}</span>
              </a>
            </div>
          </div>

          {/* Right: Mobile Screenshots Preview Strip */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-[#101116] p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold text-white">
                  {t.mobileSection.previewHeading}
                </h3>
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>{t.mobileSection.viewAllGallery}</span>
                  <DirectionalChevron className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {mobileScreenshots.map((shot) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => onOpenScreenshot(shot)}
                    aria-label={`${t.gallerySection.enlargeLabel}: ${pickText(shot.title, language)}`}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#08090C] text-start transition-all duration-200 hover:border-red-500/40"
                  >
                    <div className="aspect-[9/16] overflow-hidden">
                      <img
                        src={shot.imageUrl}
                        alt={pickText(shot.title, language)}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="border-t border-white/[0.06] bg-[#0D0E13] px-3 py-2.5">
                      <p className="truncate text-xs font-medium text-zinc-200">
                        {pickText(shot.title, language)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
