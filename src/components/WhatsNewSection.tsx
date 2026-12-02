import React, { useState } from 'react';
import { Sparkles, Wrench, Bug, Calendar } from 'lucide-react';
import type { Language } from '../config/appsConfig';
import { DAOUDI_CONFIG } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { pickText } from '../i18n/translations';

interface WhatsNewSectionProps {
  language: Language;
  t: TranslationDictionary;
}

export const WhatsNewSection: React.FC<WhatsNewSectionProps> = ({ language, t }) => {
  const [activeApp, setActiveApp] = useState<'mobile' | 'tv'>('mobile');

  const entries =
    activeApp === 'mobile'
      ? DAOUDI_CONFIG.apps.mobile.releaseNotes
      : DAOUDI_CONFIG.apps.tv.releaseNotes;

  return (
    <section
      id="whats-new"
      className="border-b border-white/[0.06] bg-[#090A0E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-red-500">
              {t.whatsNewSection.sectionLabel}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t.whatsNewSection.title}
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              {t.whatsNewSection.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.whatsNewSection.title}
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-white/10 bg-[#121318] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeApp === 'mobile'}
              onClick={() => setActiveApp('mobile')}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeApp === 'mobile'
                  ? 'bg-red-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {t.whatsNewSection.tabMobile}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeApp === 'tv'}
              onClick={() => setActiveApp('tv')}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeApp === 'tv'
                  ? 'bg-red-600 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {t.whatsNewSection.tabTv}
            </button>
          </div>
        </div>

        <div className="mt-10 space-y-6">
          {entries.map((entry, idx) => (
            <article
              key={`${activeApp}-${entry.version}-${idx}`}
              className="rounded-2xl border border-white/[0.08] bg-[#101116] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {entry.version}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-400">
                    {pickText(entry.summary, language)}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 text-xs text-zinc-400 tabular-nums">
                  <Calendar className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  <span>{t.whatsNewSection.releaseDateLabel}:</span>
                  <span className="font-medium text-zinc-200">
                    {entry.releaseDate ?? t.mobileSection.pendingValue}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {/* New Features */}
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Sparkles className="h-4 w-4 text-red-500" aria-hidden="true" />
                    <span>{t.whatsNewSection.badges.added}</span>
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
                    {entry.changes.added.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {pickText(item, language)}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Improvements */}
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Wrench className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                    <span>{t.whatsNewSection.badges.improved}</span>
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
                    {entry.changes.improved.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {pickText(item, language)}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bug Fixes */}
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold text-white">
                    <Bug className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    <span>{t.whatsNewSection.badges.fixed}</span>
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
                    {entry.changes.fixed.map((item, i) => (
                      <li key={i} className="leading-relaxed">
                        {pickText(item, language)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
