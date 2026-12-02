import React from 'react';
import { Download, Tv, ArrowRight, ArrowLeft } from 'lucide-react';
import type { Language } from '../config/appsConfig';
import { DAOUDI_CONFIG } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { DaouDiMobileIcon, DaouDiTvIcon } from './BrandLogos';

interface HeroSectionProps {
  language: Language;
  t: TranslationDictionary;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ language, t }) => {
  const isRtl = language === 'ar';
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const tvScreenshot = DAOUDI_CONFIG.screenshots.find((s) => s.id === 'tv-player') ?? DAOUDI_CONFIG.screenshots[4];
  const mobileScreenshot = DAOUDI_CONFIG.screenshots.find((s) => s.id === 'mob-player') ?? DAOUDI_CONFIG.screenshots[1];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#070709] pt-14 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Subtle atmospheric crimson glow */}
      <div className="daoudi-glow-top pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy & Actions Column */}
          <div className="animate-fade-up lg:col-span-5">
            <div className="mb-5 flex items-center gap-3 text-xs font-medium tracking-wide text-zinc-400">
              <span>{t.hero.kicker}</span>
            </div>

            <h1
              className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {t.hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {t.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#downloads"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-950/40 transition-all duration-150 hover:bg-red-500 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <a
                href="#tv-app"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-[#121318] px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:border-white/25 hover:bg-[#191b22] whitespace-nowrap shrink-0"
              >
                <Tv className="h-4 w-4 text-red-500" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
                <DirectionalArrow className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-zinc-500">
              {t.hero.platformsLine}
            </p>
          </div>

          {/* Dual Hardware Mockups: Android TV + Smartphone */}
          <div className="animate-fade-up relative lg:col-span-7">
            <div className="daoudi-tv-glow pointer-events-none absolute -inset-6 rounded-3xl" aria-hidden="true" />

            <div className="relative mx-auto max-w-2xl pb-10 sm:pb-12 lg:mx-0 lg:max-w-none">
              {/* Android TV Hardware Bezel */}
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0C0D12] p-2 shadow-2xl shadow-black/80 sm:p-2.5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-[#090A0D]">
                  <img
                    src={tvScreenshot.imageUrl}
                    alt={t.hero.tvMockupLabel}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Hardware chin with subtle DaouDi_TV emblem */}
                <div className="mt-2 flex items-center justify-center gap-1.5 text-[10px] font-medium tracking-wider text-zinc-400">
                  <DaouDiTvIcon size={16} />
                  <span className="font-display">DaouDi_TV</span>
                </div>

                {/* Minimalist TV Stand Neck */}
                <div className="mx-auto mt-1.5 flex flex-col items-center" aria-hidden="true">
                  <div className="h-2.5 w-16 bg-gradient-to-b from-zinc-700 to-zinc-800" />
                  <div className="h-1 w-44 rounded-full bg-zinc-700/80" />
                </div>
              </div>

              {/* Layered Smartphone Hardware Mockup */}
              <div
                className={`mt-6 mx-auto w-[210px] sm:absolute sm:bottom-0 sm:mt-0 sm:w-[205px] md:w-[220px] ${
                  isRtl ? 'sm:left-4 lg:left-2' : 'sm:right-4 lg:right-2'
                }`}
              >
                <div className="rounded-[28px] border-[3px] border-zinc-700/80 bg-[#0A0B0E] p-1.5 shadow-2xl shadow-black">
                  {/* Top speaker notch */}
                  <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-zinc-800" aria-hidden="true" />
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-[#0B0B0E]">
                    <img
                      src={mobileScreenshot.imageUrl}
                      alt={t.hero.mobileMockupLabel}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[10px] font-medium text-zinc-400">
                    <DaouDiMobileIcon size={14} />
                    <span className="font-display">DaouDi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
