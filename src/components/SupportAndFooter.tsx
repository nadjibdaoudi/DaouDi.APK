import React, { useEffect, useState } from 'react';
import { ChevronDown, Mail, Send, CheckCircle2, Github, X, ExternalLink, Copy, Check } from 'lucide-react';
import { DAOUDI_CONFIG } from '../config/appsConfig';
import type { TranslationDictionary } from '../i18n/translations';
import {
  buildGitHubIssueUrl,
  buildSupportMailtoUrl,
  isDownloadConfigured,
  isEmailConfigured,
  validateSupportForm,
  type SupportFormValues,
} from '../utils/appLogic';
import { DaouDiBrandMark } from './BrandLogos';

interface SupportAndFooterProps {
  t: TranslationDictionary;
}

export const SupportAndFooter: React.FC<SupportAndFooterProps> = ({ t }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formValues, setFormValues] = useState<SupportFormValues>({
    name: '',
    email: '',
    topic: t.supportSection.form.topics[0]?.value ?? 'install',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof SupportFormValues, 'required' | 'invalid_email' | 'too_short'>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateSupportForm(formValues);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopySupportNote = async () => {
    const text = [
      `Name: ${formValues.name.trim()}`,
      `Email: ${formValues.email.trim()}`,
      `Topic: ${formValues.topic}`,
      '',
      formValues.message.trim(),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setCopiedMessage(false);
    setFormValues({
      name: '',
      email: '',
      topic: t.supportSection.form.topics[0]?.value ?? 'install',
      message: '',
    });
  };

  const githubUrl = DAOUDI_CONFIG.brand.githubOrgUrl;
  const hasGithub = isDownloadConfigured(githubUrl);
  const supportEmail = DAOUDI_CONFIG.brand.supportEmail;
  const hasSupportEmail = isEmailConfigured(supportEmail);

  return (
    <>
      {/* Support Section */}
      <section
        id="support"
        className="border-b border-white/[0.06] bg-[#090A0E] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-red-500">
              {t.supportSection.sectionLabel}
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t.supportSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              {t.supportSection.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* FAQ Column */}
            <div className="lg:col-span-6">
              <h3 className="text-base font-semibold text-white">
                {t.supportSection.faqTitle}
              </h3>
              <div className="mt-5 space-y-3">
                {t.supportSection.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#101116]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-medium text-white transition-colors hover:bg-white/[0.02]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-red-500' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-white/[0.06] px-5 py-4 text-sm leading-relaxed text-zinc-400">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Contact / Feedback Form */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/[0.08] bg-[#101116] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/20 bg-red-600/10 text-red-500">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {t.supportSection.contactTitle}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {t.supportSection.contactSubtitle}
                    </p>
                  </div>
                </div>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0C10] p-6 text-center">
                    <CheckCircle2
                      className="mx-auto h-10 w-10 text-red-500"
                      aria-hidden="true"
                    />
                    <h4 className="mt-3 text-base font-semibold text-white">
                      {t.supportSection.form.successTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {t.supportSection.form.successBody}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                      {hasGithub && githubUrl && (
                        <a
                          href={buildGitHubIssueUrl(githubUrl, formValues)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-red-500"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.supportSection.form.openGithubIssue}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                      {hasSupportEmail && supportEmail && (
                        <a
                          href={buildSupportMailtoUrl(supportEmail, formValues)}
                          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#161820] px-4 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.supportSection.form.sendViaEmail}</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={handleCopySupportNote}
                        className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-[#161820] px-4 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                      >
                        {copiedMessage ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                            <span>{t.supportSection.form.copiedMessage}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.supportSection.form.copyMessage}</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-white/10 px-4 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {t.supportSection.form.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="support-name"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          {t.supportSection.form.nameLabel}
                        </label>
                        <input
                          id="support-name"
                          type="text"
                          value={formValues.name}
                          onChange={(e) =>
                            setFormValues((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder={t.supportSection.form.namePlaceholder}
                          className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#090A0E] px-3.5 text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-400">
                            {t.supportSection.form.errors[errors.name]}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="support-email"
                          className="block text-xs font-medium text-zinc-300"
                        >
                          {t.supportSection.form.emailLabel}
                        </label>
                        <input
                          id="support-email"
                          type="email"
                          value={formValues.email}
                          onChange={(e) =>
                            setFormValues((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder={t.supportSection.form.emailPlaceholder}
                          className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#090A0E] px-3.5 text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-400">
                            {t.supportSection.form.errors[errors.email]}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="support-topic"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        {t.supportSection.form.topicLabel}
                      </label>
                      <select
                        id="support-topic"
                        value={formValues.topic}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-[#090A0E] px-3.5 text-sm text-white focus:border-red-500 focus:outline-none"
                      >
                        {t.supportSection.form.topics.map((topic) => (
                          <option key={topic.value} value={topic.value}>
                            {topic.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="support-message"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        {t.supportSection.form.messageLabel}
                      </label>
                      <textarea
                        id="support-message"
                        rows={4}
                        value={formValues.message}
                        onChange={(e) =>
                          setFormValues((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder={t.supportSection.form.messagePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#090A0E] p-3.5 text-sm text-white placeholder-zinc-600 focus:border-red-500 focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-400">
                          {t.supportSection.form.errors[errors.message]}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-500"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{t.supportSection.form.submit}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#050507] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <a
                href="#home"
                className="inline-flex items-center gap-2.5 text-lg font-semibold text-white"
              >
                <DaouDiBrandMark size={28} />
                <span className="font-display">DaouDi</span>
              </a>
              <h3 className="mt-5 text-xs font-semibold text-zinc-300">
                {t.footer.aboutHeading}
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
                {t.footer.aboutBody}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-zinc-300">
                {t.footer.linksHeading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <a href="#downloads" className="transition-colors hover:text-white">
                    {t.footer.downloadsLink}
                  </a>
                </li>
                <li>
                  <a href="#support" className="transition-colors hover:text-white">
                    {t.footer.supportLink}
                  </a>
                </li>
                <li>
                  {hasGithub ? (
                    <a
                      href={githubUrl ?? '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.footer.githubLink}</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-zinc-500">
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.footer.githubPending}</span>
                    </span>
                  )}
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-zinc-300">
                {t.footer.legalHeading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="transition-colors hover:text-white"
                  >
                    {t.footer.privacyLink}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('terms')}
                    className="transition-colors hover:text-white"
                  >
                    {t.footer.termsLink}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/[0.06] pt-6 text-xs text-zinc-500">
            {t.footer.copyright}
          </div>
        </div>
      </footer>

      {/* Privacy Policy / Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            legalModal === 'privacy'
              ? t.footer.legalModals.privacyTitle
              : t.footer.legalModals.termsTitle
          }
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#101116] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <h3 className="font-display text-lg font-semibold text-white">
                {legalModal === 'privacy'
                  ? t.footer.legalModals.privacyTitle
                  : t.footer.legalModals.termsTitle}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={t.downloadsSection.closeModal}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-300 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
              {(legalModal === 'privacy'
                ? t.footer.legalModals.privacyBody
                : t.footer.legalModals.termsBody
              ).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
