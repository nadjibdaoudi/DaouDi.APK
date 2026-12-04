import type {
  ApkArchitectureOption,
  AppConfig,
  Language,
  ScreenshotItem,
} from '../config/appsConfig.ts';

export interface SupportFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export const LANGUAGE_STORAGE_KEY = 'daoudi_language';

export function isSupportedLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'ar' || value === 'fr';
}

/**
 * Resolves the initial UI language from localStorage or browser preferences,
 * safely falling back to English outside browser environments.
 */
export function getInitialLanguage(): Language {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (isSupportedLanguage(saved)) return saved;
    }
    if (typeof navigator !== 'undefined' && typeof navigator.language === 'string') {
      const prefix = navigator.language.slice(0, 2).toLowerCase();
      if (isSupportedLanguage(prefix)) return prefix;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return 'en';
}

/** Persists the user's selected language locally in browser storage. */
export function persistLanguage(lang: Language): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    }
  } catch {
    // Ignore storage quota or privacy restrictions
  }
}

export function getDirectionForLanguage(lang: Language): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function isDownloadConfigured(url: string | null | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed === 'PENDING') return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  );
}

/** Resolves the SHA-256 digest for an architecture, falling back to primarySha256 for universal builds. */
export function resolveArchSha256(
  app: Pick<AppConfig, 'primarySha256'>,
  arch: Pick<ApkArchitectureOption, 'abi' | 'sha256'>
): string | null {
  if (arch.sha256 && arch.sha256.trim()) {
    return arch.sha256.trim();
  }
  if (arch.abi === 'universal' && app.primarySha256 && app.primarySha256.trim()) {
    return app.primarySha256.trim();
  }
  return null;
}

export function isEmailConfigured(email: string | null | undefined): boolean {
  if (!email) return false;
  const trimmed = email.trim();
  if (!trimmed || trimmed.endsWith('.example')) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/** Builds a pre-filled GitHub new-issue URL for support submissions on static hosting. */
export function buildGitHubIssueUrl(
  repoUrl: string,
  values: SupportFormValues
): string {
  const base = repoUrl.replace(/\/+$/, '');
  const title = `[Support:${values.topic}] ${values.name.trim()}`;
  const body = [
    `**Sender:** ${values.name.trim()}`,
    `**Contact Email:** ${values.email.trim()}`,
    `**Topic:** ${values.topic}`,
    '',
    values.message.trim(),
  ].join('\n');
  const params = new URLSearchParams({ title, body });
  return `${base}/issues/new?${params.toString()}`;
}

/** Builds a mailto URL when a support email address is configured. */
export function buildSupportMailtoUrl(
  email: string,
  values: SupportFormValues
): string {
  const subject = `[DaouDi Support - ${values.topic}] ${values.name.trim()}`;
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Topic: ${values.topic}`,
    '',
    values.message.trim(),
  ].join('\n');
  const params = new URLSearchParams({ subject, body });
  return `mailto:${email.trim()}?${params.toString()}`;
}

export function filterScreenshots(
  items: ScreenshotItem[],
  platform: 'all' | 'mobile' | 'tv'
): ScreenshotItem[] {
  if (platform === 'all') return items;
  return items.filter((item) => item.platform === platform);
}

export function getNextGalleryIndex(
  current: number,
  total: number,
  direction: 'next' | 'prev'
): number {
  if (total <= 0) return 0;
  if (direction === 'next') {
    return (current + 1) % total;
  }
  return (current - 1 + total) % total;
}

export function formatSha256Preview(hash: string | null | undefined): string {
  if (!hash || !hash.trim()) return 'Pending configuration';
  const cleaned = hash.trim();
  if (cleaned.length <= 20) return cleaned;
  return `${cleaned.slice(0, 12)}...${cleaned.slice(-12)}`;
}

export function validateSupportForm(
  values: SupportFormValues
): Partial<Record<keyof SupportFormValues, 'required' | 'invalid_email' | 'too_short'>> {
  const errors: Partial<
    Record<keyof SupportFormValues, 'required' | 'invalid_email' | 'too_short'>
  > = {};

  if (!values.name.trim()) {
    errors.name = 'required';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'invalid_email';
  }

  if (!values.message.trim()) {
    errors.message = 'required';
  } else if (values.message.trim().length < 10) {
    errors.message = 'too_short';
  }

  return errors;
}
