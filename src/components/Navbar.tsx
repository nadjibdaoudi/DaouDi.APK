import React, { useState, useRef, useEffect } from 'react';
import { Globe, Download, Menu, X, ChevronDown, Check } from 'lucide-react';
import type { Language } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { DaouDiBrandMark } from './BrandLogos';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationDictionary;
}

const LANGUAGES: { code: Language; native: string }[] = [
  { code: 'en', native: 'English' },
  { code: 'ar', native: 'العربية' },
  { code: 'fr', native: 'Français' },
];

export const Navbar: React.FC<NavbarProps> = ({ language, onLanguageChange, t }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#mobile-app', label: t.nav.mobile },
    { href: '#tv-app', label: t.nav.tv },
    { href: '#whats-new', label: t.nav.whatsNew },
    { href: '#support', label: t.nav.support },
  ];

  const currentLangLabel = LANGUAGES.find((l) => l.code === language)?.native ?? 'English';

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#070709]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <DaouDiBrandMark size={30} />
          <span className="font-display">DaouDi</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:scale-x-0 after:bg-red-500 after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Download CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label={t.meta.languageLabel}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#121318] px-3 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-[#191b22] whitespace-nowrap shrink-0"
            >
              <Globe className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              <span>{currentLangLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={t.meta.languageLabel}
                className="absolute end-0 mt-2 w-40 overflow-hidden rounded-xl border border-white/10 bg-[#121318] p-1 shadow-2xl"
              >
                {LANGUAGES.map((item) => {
                  const selected = item.code === language;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onLanguageChange(item.code);
                        setLangMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-xs font-medium transition-colors ${
                        selected
                          ? 'bg-red-600/15 text-white'
                          : 'text-zinc-300 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      <span>{item.native}</span>
                      {selected && <Check className="h-3.5 w-3.5 text-red-500" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="#downloads"
            className="hidden sm:inline-flex h-10 items-center gap-2 rounded-lg bg-red-600 px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-red-500 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.download}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121318] text-zinc-200 transition-colors hover:bg-[#191b22] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0C10] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#downloads"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-red-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-red-500"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.download}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
