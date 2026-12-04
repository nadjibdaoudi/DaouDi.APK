import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildGitHubIssueUrl,
  buildSupportMailtoUrl,
  filterScreenshots,
  formatSha256Preview,
  getDirectionForLanguage,
  getInitialLanguage,
  getNextGalleryIndex,
  isDownloadConfigured,
  isEmailConfigured,
  resolveArchSha256,
  validateSupportForm,
} from './appLogic.ts';
import { DAOUDI_CONFIG } from '../config/appsConfig.ts';

test('getDirectionForLanguage returns rtl only for Arabic', () => {
  assert.equal(getDirectionForLanguage('en'), 'ltr');
  assert.equal(getDirectionForLanguage('fr'), 'ltr');
  assert.equal(getDirectionForLanguage('ar'), 'rtl');
});

test('getInitialLanguage safely falls back to English outside browser storage', () => {
  assert.equal(getInitialLanguage(), 'en');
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

test('resolveArchSha256 falls back to primarySha256 only for universal ABI', () => {
  assert.equal(
    resolveArchSha256({ primarySha256: 'abc123' }, { abi: 'universal', sha256: null }),
    'abc123'
  );
  assert.equal(
    resolveArchSha256({ primarySha256: 'abc123' }, { abi: 'arm64-v8a', sha256: null }),
    null
  );
  assert.equal(
    resolveArchSha256({ primarySha256: 'abc123' }, { abi: 'universal', sha256: 'override' }),
    'override'
  );
});

test('filterScreenshots separates mobile and tv items accurately and assets exist', () => {
  const all = DAOUDI_CONFIG.screenshots;
  const mobile = filterScreenshots(all, 'mobile');
  const tv = filterScreenshots(all, 'tv');
  assert.equal(all.length, mobile.length + tv.length);
  assert.ok(mobile.every((s) => s.platform === 'mobile'));
  assert.ok(tv.every((s) => s.platform === 'tv'));

  const publicRoot = path.resolve(import.meta.dirname, '../../public');
  for (const shot of all) {
    assert.ok(shot.imageUrl.startsWith('./images/'), `Expected relative ./images/ path: ${shot.imageUrl}`);
    const fullPath = path.join(publicRoot, shot.imageUrl.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(fullPath), `Missing screenshot file on disk: ${fullPath}`);
  }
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

test('isEmailConfigured rejects placeholders and builds valid support links', () => {
  assert.equal(isEmailConfigured(null), false);
  assert.equal(isEmailConfigured('support@daoudi-apps.example'), false);
  assert.equal(isEmailConfigured('contact@daoudi.app'), true);

  const sample = {
    name: 'Nadjib',
    email: 'nadjib@example.com',
    topic: 'bug',
    message: 'Testing issue URL generation cleanly.',
  };

  const issueUrl = buildGitHubIssueUrl('https://github.com/nadjibdaoudi/DaouDi.APK/', sample);
  assert.ok(issueUrl.startsWith('https://github.com/nadjibdaoudi/DaouDi.APK/issues/new?'));
  assert.ok(issueUrl.includes('Nadjib'));

  const mailtoUrl = buildSupportMailtoUrl('contact@daoudi.app', sample);
  assert.ok(mailtoUrl.startsWith('mailto:contact@daoudi.app?'));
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
