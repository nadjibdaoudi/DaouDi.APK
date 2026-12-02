import type { Language, ScreenshotItem } from '../config/appsConfig';

export interface SupportFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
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
