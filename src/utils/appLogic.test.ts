import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getDirectionForLanguage,
  isDownloadConfigured,
  filterScreenshots,
  getNextGalleryIndex,
  formatSha256Preview,
  validateSupportForm,
} from './appLogic';
import { DAOUDI_CONFIG } from '../config/appsConfig';

test('getDirectionForLanguage returns rtl only for Arabic', () => {
  assert.equal(getDirectionForLanguage('en'), 'ltr');
  assert.equal(getDirectionForLanguage('fr'), 'ltr');
  assert.equal(getDirectionForLanguage('ar'), 'rtl');
});

test('isDownloadConfigured rejects placeholders and accepts real URLs', () => {
  assert.equal(isDownloadConfigured(null), false);
  assert.equal(isDownloadConfigured(''), false);
  assert.equal(isDownloadConfigured('#'), false);
  assert.equal(isDownloadConfigured('PENDING'), false);
  assert.equal(
    isDownloadConfigured('https://github.com/daoudi/releases/download/v1.0.0/DaouDi.apk'),
    true
  );
  assert.equal(isDownloadConfigured('/downloads/DaouDi.apk'), true);
});

test('filterScreenshots separates mobile and tv items accurately', () => {
  const all = DAOUDI_CONFIG.screenshots;
  const mobile = filterScreenshots(all, 'mobile');
  const tv = filterScreenshots(all, 'tv');
  assert.equal(all.length, mobile.length + tv.length);
  assert.ok(mobile.every((s) => s.platform === 'mobile'));
  assert.ok(tv.every((s) => s.platform === 'tv'));
});

test('getNextGalleryIndex wraps safely forward and backward', () => {
  assert.equal(getNextGalleryIndex(0, 4, 'prev'), 3);
  assert.equal(getNextGalleryIndex(3, 4, 'next'), 0);
  assert.equal(getNextGalleryIndex(1, 4, 'next'), 2);
  assert.equal(getNextGalleryIndex(0, 0, 'next'), 0);
});

test('formatSha256Preview handles null and long hex digests', () => {
  assert.equal(formatSha256Preview(null), 'Pending configuration');
  const sample = 'a'.repeat(64);
  assert.equal(formatSha256Preview(sample), `${'a'.repeat(12)}...${'a'.repeat(12)}`);
});

test('validateSupportForm validates empty, bad email, and short messages', () => {
  const invalid = validateSupportForm({
    name: '',
    email: 'not-an-email',
    topic: 'bug',
    message: 'hi',
  });
  assert.equal(invalid.name, 'required');
  assert.equal(invalid.email, 'invalid_email');
  assert.equal(invalid.message, 'too_short');

  const valid = validateSupportForm({
    name: 'Nadjib',
    email: 'nadjib@example.com',
    topic: 'feedback',
    message: 'Loving the clean dark interface on Android TV.',
  });
  assert.deepEqual(valid, {});
});
