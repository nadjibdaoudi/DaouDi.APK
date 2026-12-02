import React from 'react';
import { Play, Music, Sliders, Tv, RefreshCw, ShieldCheck } from 'lucide-react';
import type { ConfirmedFeature, Language } from '../config/appsConfig';
import { DAOUDI_CONFIG } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { pickText } from '../i18n/translations';

interface FeaturesSectionProps {
  language: Language;
  t: TranslationDictionary;
}

const FEATURE_ICONS: Record<ConfirmedFeature['iconName'], React.ComponentType<{ className?: string }>> = {
  play: Play,
  music: Music,
  sliders: Sliders,
  tv: Tv,
  refresh: RefreshCw,
  shield: ShieldCheck,
};

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({ language, t }) => {
  // Only render features marked confirmed: true so nothing unconfirmed is fabricated
  const confirmedFeatures = DAOUDI_CONFIG.features.filter((f) => f.confirmed);

  const getPlatformLabel = (platforms: ('mobile' | 'tv')[]) => {
    if (platforms.includes('mobile') && platforms.includes('tv')) {
      return t.featuresSection.platformBoth;
    }
    if (platforms.includes('tv')) {
      return t.featuresSection.platformTv;
    }
    return t.featuresSection.platformMobile;
  };

  return (
    <section
      id="features"
      className="border-b border-white/[0.06] bg-[#070709] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-red-500">
            {t.featuresSection.sectionLabel}
          </p>
          <h2
            className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {t.featuresSection.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            {t.featuresSection.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {confirmedFeatures.map((feature, index) => {
            const Icon = FEATURE_ICONS[feature.iconName];
            const spanClass = index === 0 ? 'lg:col-span-2' : '';

            return (
              <article
                key={feature.id}
                className={`flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101116] p-6 transition-colors duration-200 hover:border-white/[0.16] ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/20 bg-red-600/10 text-red-500">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-zinc-500">
                      {getPlatformLabel(feature.platforms)}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-lg font-semibold text-white">
                    {pickText(feature.title, language)}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {pickText(feature.description, language)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
