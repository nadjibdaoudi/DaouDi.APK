import React from 'react';
import { Smartphone, Tv, Cast, HardDrive, Info } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';

export type GuidePlatformTab = 'smartphones' | 'androidTv' | 'googleTv' | 'tvBoxes';

interface InstallationGuidesProps {
  t: TranslationDictionary;
  activeTab: GuidePlatformTab;
  onChangeTab: (tab: GuidePlatformTab) => void;
}

const GuideIllustration: React.FC<{ tab: GuidePlatformTab }> = ({ tab }) => {
  if (tab === 'smartphones') {
    return (
      <svg viewBox="0 0 280 180" fill="none" className="h-40 w-full" aria-hidden="true">
        <rect x="95" y="14" width="90" height="152" rx="16" fill="#0B0C10" stroke="#27272A" strokeWidth="2" />
        <rect x="103" y="26" width="74" height="128" rx="10" fill="#12131A" />
        <rect x="128" y="19" width="24" height="3" rx="1.5" fill="#27272A" />
        <circle cx="140" cy="74" r="18" fill="#DC2626" fillOpacity="0.16" stroke="#DC2626" strokeWidth="1.5" />
        <path d="M140 66V80M140 80L134 74M140 80L146 74" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="115" y="106" width="50" height="7" rx="3.5" fill="#27272A" />
        <rect x="121" y="122" width="38" height="14" rx="5" fill="#DC2626" />
      </svg>
    );
  }

  if (tab === 'androidTv' || tab === 'googleTv') {
    return (
      <svg viewBox="0 0 280 180" fill="none" className="h-40 w-full" aria-hidden="true">
        <rect x="28" y="18" width="224" height="126" rx="12" fill="#0B0C10" stroke="#27272A" strokeWidth="2" />
        <rect x="38" y="28" width="204" height="106" rx="6" fill="#12131A" />
        <rect x="50" y="42" width="38" height="78" rx="6" fill="#181A22" />
        <rect x="56" y="54" width="26" height="8" rx="4" fill="#DC2626" />
        <rect x="56" y="70" width="26" height="6" rx="3" fill="#27272A" />
        <rect x="56" y="84" width="26" height="6" rx="3" fill="#27272A" />
        <rect x="98" y="42" width="132" height="46" rx="6" fill="#1A1C24" stroke={tab === 'googleTv' ? '#DC2626' : '#27272A'} strokeWidth="1.5" />
        <rect x="98" y="96" width="62" height="24" rx="5" fill="#181A22" />
        <rect x="168" y="96" width="62" height="24" rx="5" fill="#181A22" />
        <path d="M120 144H160M140 144V156M105 158H175" stroke="#3F3F46" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 180" fill="none" className="h-40 w-full" aria-hidden="true">
      <rect x="56" y="64" width="168" height="44" rx="10" fill="#12131A" stroke="#27272A" strokeWidth="2" />
      <rect x="74" y="82" width="24" height="8" rx="2" fill="#181A22" stroke="#3F3F46" />
      <rect x="110" y="82" width="24" height="8" rx="2" fill="#181A22" stroke="#3F3F46" />
      <circle cx="198" cy="86" r="4" fill="#DC2626" />
      <rect x="24" y="75" width="22" height="22" rx="4" fill="#181A22" stroke="#DC2626" strokeWidth="1.5" />
      <path d="M46 86H56" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />
      <path d="M84 126H196" stroke="#27272A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const InstallationGuides: React.FC<InstallationGuidesProps> = ({
  t,
  activeTab,
  onChangeTab,
}) => {
  const tabs: {
    id: GuidePlatformTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'smartphones', label: t.guidesSection.tabs.smartphones, icon: Smartphone },
    { id: 'androidTv', label: t.guidesSection.tabs.androidTv, icon: Tv },
    { id: 'googleTv', label: t.guidesSection.tabs.googleTv, icon: Cast },
    { id: 'tvBoxes', label: t.guidesSection.tabs.tvBoxes, icon: HardDrive },
  ];

  const currentGuide = t.guidesSection.guides[activeTab];

  return (
    <section
      id="guides"
      className="border-b border-white/[0.06] bg-[#070709] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-red-500">
            {t.guidesSection.sectionLabel}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {t.guidesSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            {t.guidesSection.subtitle}
          </p>
        </div>

        {/* Device Category Tabs */}
        <div
          role="tablist"
          aria-label={t.guidesSection.title}
          className="mt-8 grid grid-cols-2 gap-2 sm:inline-flex sm:flex-wrap sm:gap-2 rounded-2xl border border-white/10 bg-[#101116] p-1.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  selected
                    ? 'bg-red-600 text-white'
                    : 'text-zinc-400 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Guide Panel */}
        <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.08] bg-[#101116] p-6 sm:p-8 lg:grid-cols-12">
          {/* Diagram + Intro */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.06] bg-[#0A0B0E] p-6 lg:col-span-4">
            <div>
              <GuideIllustration tab={activeTab} />
              <h3 className="font-display mt-5 text-lg font-semibold text-white">
                {currentGuide.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {currentGuide.intro}
              </p>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-red-500/20 bg-red-600/5 p-3.5 text-xs leading-relaxed text-zinc-300">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden="true" />
              <span>{currentGuide.tip}</span>
            </div>
          </div>

          {/* Numbered Steps */}
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {currentGuide.steps.map((step, index) => (
              <li
                key={index}
                className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0B0C10] p-5"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-red-500 tabular-nums">
                    0{index + 1}
                  </span>
                  <h4 className="mt-2 text-base font-semibold text-white">
                    {step.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
