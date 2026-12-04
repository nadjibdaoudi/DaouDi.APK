import React, { useState } from 'react';
import {
  Download,
  ChevronDown,
  Copy,
  Check,
  ShieldCheck,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import type { AppConfig, Language } from '../config/appsConfig';
import { DAOUDI_CONFIG } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { pickText } from '../i18n/translations';
import { formatSha256Preview, isDownloadConfigured, resolveArchSha256 } from '../utils/appLogic';
import { DaouDiMobileIcon, DaouDiTvIcon } from './BrandLogos';

interface DownloadsCenterProps {
  language: Language;
  t: TranslationDictionary;
  onTriggerDownload: (appId: 'mobile' | 'tv', url: string | null, label: string) => void;
  onSelectGuideTab: (tab: 'smartphones' | 'androidTv') => void;
}

export const DownloadsCenter: React.FC<DownloadsCenterProps> = ({
  language,
  t,
  onTriggerDownload,
  onSelectGuideTab,
}) => {
  const [openSha, setOpenSha] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleSha = (id: string) => {
    setOpenSha((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopySha = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const renderAppCard = (
    app: AppConfig,
    cardTitle: string,
    guideTarget: 'smartphones' | 'androidTv'
  ) => {
    const isTv = app.id === 'tv';
    const primaryConfigured = isDownloadConfigured(app.primaryApkUrl);
    const shaExpanded = Boolean(openSha[app.id]);

    return (
      <article
        key={app.id}
        className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101116] p-6 sm:p-8"
      >
        <div>
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              {isTv ? <DaouDiTvIcon size={52} /> : <DaouDiMobileIcon size={52} />}
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {cardTitle}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  {pickText(app.tagline, language)}
                </p>
              </div>
            </div>
          </div>

          {/* Release Metadata Grid */}
          <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-white/[0.08] py-4">
            <div>
              <dt className="text-xs text-zinc-500">{t.downloadsSection.latestVersion}</dt>
              <dd className="mt-1 text-sm font-medium text-zinc-100 tabular-nums">
                {app.currentVersion ?? t.mobileSection.pendingValue}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">{t.downloadsSection.releaseDate}</dt>
              <dd className="mt-1 text-sm font-medium text-zinc-100 tabular-nums">
                {app.lastUpdated ?? t.mobileSection.pendingValue}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500">{t.downloadsSection.fileSize}</dt>
              <dd className="mt-1 text-sm font-medium text-zinc-100 tabular-nums">
                {app.apkFileSize ?? t.mobileSection.pendingValue}
              </dd>
            </div>
          </dl>

          {/* Primary APK Download Action */}
          <div className="mt-6">
            {primaryConfigured ? (
              <a
                href={app.primaryApkUrl ?? '#'}
                download
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.downloadsSection.downloadApk}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onTriggerDownload(app.id, app.primaryApkUrl, `${app.name} — Universal APK`)
                }
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-500"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.downloadsSection.downloadApk}</span>
              </button>
            )}
          </div>

          {/* Architecture Variants */}
          <div className="mt-6">
            <h4 className="text-xs font-semibold text-zinc-400">
              {t.downloadsSection.architectureTitle}
            </h4>
            <ul className="mt-3 divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-[#0B0C10]">
              {app.architectures.map((arch) => {
                const archReady = isDownloadConfigured(arch.downloadUrl);
                return (
                  <li
                    key={arch.id}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-zinc-200">
                        {pickText(arch.label, language)}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                        {arch.abi}
                        <span aria-hidden="true" className="mx-1.5">
                          {' · '}
                        </span>
                        <span className="tabular-nums">
                          {arch.fileSize ?? t.downloadsSection.pendingLabel}
                        </span>
                      </p>
                    </div>

                    {archReady ? (
                      <a
                        href={arch.downloadUrl ?? '#'}
                        download
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-[#151720] px-3 text-xs font-medium text-white transition-colors hover:border-red-500/50 hover:bg-red-600/20 whitespace-nowrap shrink-0"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>APK</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onTriggerDownload(
                            app.id,
                            arch.downloadUrl,
                            `${app.name} (${arch.abi})`
                          )
                        }
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/10 bg-[#151720] px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>APK</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Alternative Links */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-zinc-500">{t.downloadsSection.alternativesTitle}:</span>
              {app.alternativeLinks.map((alt) =>
                isDownloadConfigured(alt.url) ? (
                  <a
                    key={alt.id}
                    href={alt.url ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-300 underline decoration-white/20 underline-offset-4 hover:text-white"
                  >
                    <span>{pickText(alt.label, language)}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    key={alt.id}
                    type="button"
                    onClick={() =>
                      onTriggerDownload(
                        app.id,
                        null,
                        `${app.name} — ${pickText(alt.label, language)}`
                      )
                    }
                    className="inline-flex items-center gap-1 font-medium text-zinc-400 underline decoration-white/15 underline-offset-4 hover:text-white"
                  >
                    <span>{pickText(alt.label, language)}</span>
                  </button>
                )
              )}
            </div>

            <a
              href="#guides"
              onClick={() => onSelectGuideTab(guideTarget)}
              className="inline-flex items-center gap-1.5 font-medium text-red-400 transition-colors hover:text-red-300"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.downloadsSection.installGuideLink}</span>
            </a>
          </div>
        </div>

        {/* Collapsible SHA-256 Verification */}
        <div className="mt-6 border-t border-white/[0.08] pt-4">
          <button
            type="button"
            onClick={() => toggleSha(app.id)}
            aria-expanded={shaExpanded}
            className="flex w-full items-center justify-between gap-2 text-start text-xs font-medium text-zinc-300 transition-colors hover:text-white"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-red-500" aria-hidden="true" />
              <span>{t.downloadsSection.shaTitle}</span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-zinc-400 transition-transform duration-150 ${
                shaExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {shaExpanded && (
            <div className="mt-3 space-y-2 rounded-xl border border-white/[0.06] bg-[#090A0E] p-3.5">
              {app.architectures.map((arch) => {
                const hash = resolveArchSha256(app, arch);
                const copyKey = `${app.id}-${arch.id}`;
                return (
                  <div
                    key={arch.id}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] text-zinc-400">{arch.abi}: </span>
                      <span className="font-mono text-[11px] text-zinc-200 break-all">
                        {hash ? formatSha256Preview(hash) : t.mobileSection.pendingValue}
                      </span>
                    </div>
                    {hash && (
                      <button
                        type="button"
                        onClick={() => handleCopySha(copyKey, hash)}
                        className="inline-flex h-7 items-center gap-1 rounded-md border border-white/10 px-2 text-[11px] text-zinc-300 hover:bg-white/10 whitespace-nowrap shrink-0"
                      >
                        {copiedId === copyKey ? (
                          <>
                            <Check className="h-3 w-3 text-red-400" aria-hidden="true" />
                            <span>{t.downloadsSection.copiedSha}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>{t.downloadsSection.copySha}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </article>
    );
  };

  return (
    <section
      id="downloads"
      className="border-b border-white/[0.06] bg-[#070709] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-red-500">
            {t.downloadsSection.sectionLabel}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t.downloadsSection.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            {t.downloadsSection.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {renderAppCard(
            DAOUDI_CONFIG.apps.mobile,
            t.downloadsSection.mobileCardTitle,
            'smartphones'
          )}
          {renderAppCard(
            DAOUDI_CONFIG.apps.tv,
            t.downloadsSection.tvCardTitle,
            'androidTv'
          )}
        </div>

        {/* Integrity Notice */}
        <div className="mt-8 flex flex-col gap-2 rounded-2xl border border-white/[0.08] bg-[#0D0E13] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-red-500" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-white">
                {t.downloadsSection.safetyTitle}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                {t.downloadsSection.safetyBody}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
