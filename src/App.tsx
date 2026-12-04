import { useState, useEffect } from 'react';
import { X, FileCode2 } from 'lucide-react';
import type { Language, ScreenshotItem } from './config/appsConfig';
import { TRANSLATIONS } from './i18n/translations';
import {
  getDirectionForLanguage,
  getInitialLanguage,
  isDownloadConfigured,
  persistLanguage,
} from './utils/appLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MobileAppSection } from './components/MobileAppSection';
import { TvAppSection } from './components/TvAppSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ScreenshotsGallery } from './components/ScreenshotsGallery';
import { DownloadsCenter } from './components/DownloadsCenter';
import { WhatsNewSection } from './components/WhatsNewSection';
import { InstallationGuides, type GuidePlatformTab } from './components/InstallationGuides';
import { SupportAndFooter } from './components/SupportAndFooter';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => getInitialLanguage());
  const [lightboxItem, setLightboxItem] = useState<ScreenshotItem | null>(null);
  const [activeGuideTab, setActiveGuideTab] = useState<GuidePlatformTab>('smartphones');
  const [pendingNotice, setPendingNotice] = useState<{ label: string } | null>(null);

  const t = TRANSLATIONS[language];
  const dir = getDirectionForLanguage(language);

  // Sync HTML lang, dir (RTL for Arabic), localized page title, and local preference
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', language);
    html.setAttribute('dir', dir);
    document.title = t.meta.pageTitle;
    persistLanguage(language);
  }, [language, dir, t.meta.pageTitle]);

  useEffect(() => {
    if (!pendingNotice) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPendingNotice(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingNotice]);

  const handleTriggerDownload = (
    _appId: 'mobile' | 'tv',
    url: string | null,
    label: string
  ) => {
    if (isDownloadConfigured(url) && url) {
      window.location.assign(url);
      return;
    }
    setPendingNotice({ label });
  };

  return (
    <div dir={dir} className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar language={language} onLanguageChange={setLanguage} t={t} />

      <main id="main">
        <HeroSection language={language} t={t} />

        <MobileAppSection
          language={language}
          t={t}
          onTriggerDownload={handleTriggerDownload}
          onOpenScreenshot={setLightboxItem}
        />

        <TvAppSection
          language={language}
          t={t}
          onTriggerDownload={handleTriggerDownload}
          onOpenScreenshot={setLightboxItem}
          onSelectTvGuide={() => setActiveGuideTab('androidTv')}
        />

        <FeaturesSection language={language} t={t} />

        <ScreenshotsGallery
          language={language}
          t={t}
          activeLightboxItem={lightboxItem}
          onOpenLightbox={setLightboxItem}
          onCloseLightbox={() => setLightboxItem(null)}
        />

        <DownloadsCenter
          language={language}
          t={t}
          onTriggerDownload={handleTriggerDownload}
          onSelectGuideTab={(tab) => setActiveGuideTab(tab)}
        />

        <WhatsNewSection language={language} t={t} />

        <InstallationGuides
          t={t}
          activeTab={activeGuideTab}
          onChangeTab={setActiveGuideTab}
        />
      </main>

      <SupportAndFooter t={t} />

      {/* Pending Configurable APK Notice Modal */}
      {pendingNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.downloadsSection.pendingNoticeTitle}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPendingNotice(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#101116] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/20 bg-red-600/10 text-red-500">
                  <FileCode2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {t.downloadsSection.pendingNoticeTitle}
                  </h3>
                  <p className="text-xs text-zinc-400">{pendingNotice.label}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPendingNotice(null)}
                aria-label={`${t.downloadsSection.pendingNoticeTitle} — ${t.downloadsSection.closeModal}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-300 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {t.downloadsSection.pendingNoticeBody}
            </p>

            <p className="mt-3 rounded-lg border border-white/10 bg-[#08090C] px-3 py-2 font-mono text-xs text-zinc-300">
              {t.downloadsSection.pendingConfigHint}
            </p>

            <button
              type="button"
              onClick={() => setPendingNotice(null)}
              className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-xl bg-red-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-red-500"
            >
              {t.downloadsSection.closeModal}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
