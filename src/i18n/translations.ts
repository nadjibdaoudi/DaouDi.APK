import type { Language, LocalizedText } from '../config/appsConfig';

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
    languageLabel: string;
    languages: Record<Language, string>;
  };
  nav: {
    home: string;
    mobile: string;
    tv: string;
    whatsNew: string;
    support: string;
    download: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    platformsLine: string;
    mobileMockupLabel: string;
    tvMockupLabel: string;
  };
  mobileSection: {
    sectionLabel: string;
    specs: {
      version: string;
      size: string;
      minAndroid: string;
      updated: string;
      architectures: string;
    };
    pendingValue: string;
    featuresHeading: string;
    downloadBtn: string;
    githubBtn: string;
    releaseNotesBtn: string;
    previewHeading: string;
    viewAllGallery: string;
  };
  tvSection: {
    sectionLabel: string;
    title: string;
    specs: {
      version: string;
      size: string;
      minAndroid: string;
      devices: string;
    };
    highlightsHeading: string;
    downloadBtn: string;
    installGuideBtn: string;
    sourceCodeBtn: string;
    tvShowcaseLabel: string;
  };
  featuresSection: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    platformMobile: string;
    platformTv: string;
    platformBoth: string;
  };
  gallerySection: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      mobile: string;
      tv: string;
    };
    placeholderNote: string;
    enlargeLabel: string;
    lightbox: {
      close: string;
      previous: string;
      next: string;
    };
  };
  downloadsSection: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    mobileCardTitle: string;
    tvCardTitle: string;
    latestVersion: string;
    releaseDate: string;
    fileSize: string;
    downloadApk: string;
    architectureTitle: string;
    alternativesTitle: string;
    shaTitle: string;
    copySha: string;
    copiedSha: string;
    installGuideLink: string;
    pendingLabel: string;
    pendingNoticeTitle: string;
    pendingNoticeBody: string;
    pendingConfigHint: string;
    closeModal: string;
    safetyTitle: string;
    safetyBody: string;
  };
  whatsNewSection: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    tabMobile: string;
    tabTv: string;
    releaseDateLabel: string;
    badges: {
      added: string;
      improved: string;
      fixed: string;
    };
  };
  guidesSection: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    tabs: {
      smartphones: string;
      androidTv: string;
      googleTv: string;
      tvBoxes: string;
    };
    guides: Record<
      'smartphones' | 'androidTv' | 'googleTv' | 'tvBoxes',
      {
        heading: string;
        intro: string;
        steps: { title: string; detail: string }[];
        tip: string;
      }
    >;
  };
  supportSection: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    faqTitle: string;
    faqs: { question: string; answer: string }[];
    contactTitle: string;
    contactSubtitle: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      topics: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      errors: {
        required: string;
        invalid_email: string;
        too_short: string;
      };
      successTitle: string;
      successBody: string;
      openGithubIssue: string;
      sendViaEmail: string;
      copyMessage: string;
      copiedMessage: string;
      sendAnother: string;
    };
  };
  footer: {
    aboutHeading: string;
    aboutBody: string;
    linksHeading: string;
    legalHeading: string;
    githubLink: string;
    githubPending: string;
    downloadsLink: string;
    supportLink: string;
    privacyLink: string;
    termsLink: string;
    copyright: string;
    legalModals: {
      privacyTitle: string;
      privacyBody: string[];
      termsTitle: string;
      termsBody: string[];
    };
  };
}

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang] || text.en;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      pageTitle: 'DaouDi — Official Android & Android TV Applications',
      languageLabel: 'Language',
      languages: {
        en: 'English',
        ar: 'العربية',
        fr: 'Français',
      },
    },
    nav: {
      home: 'Home',
      mobile: 'DaouDi Mobile',
      tv: 'DaouDi TV',
      whatsNew: "What's New",
      support: 'Support',
      download: 'Download',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'DaouDi Mobile & DaouDi_TV',
      title: 'Discover the DaouDi Experience',
      subtitle:
        'Your entertainment, your way. Discover a better way to enjoy video and music on Android.',
      primaryCta: 'Download DaouDi',
      secondaryCta: 'Explore DaouDi TV',
      platformsLine: 'Built natively for Android Smartphones, Tablets, Android TV, Google TV & TV Boxes',
      mobileMockupLabel: 'DaouDi Mobile Preview',
      tvMockupLabel: 'DaouDi_TV Leanback Preview',
    },
    mobileSection: {
      sectionLabel: 'Mobile & Tablet Application',
      specs: {
        version: 'Current Version',
        size: 'APK File Size',
        minAndroid: 'Minimum Android',
        updated: 'Last Updated',
        architectures: 'Architectures',
      },
      pendingValue: 'To be announced',
      featuresHeading: 'Core Mobile Capabilities',
      downloadBtn: 'Download APK',
      githubBtn: 'GitHub Source Code',
      releaseNotesBtn: 'Release Notes',
      previewHeading: 'Mobile Interface Preview',
      viewAllGallery: 'Open full gallery',
    },
    tvSection: {
      sectionLabel: 'Television & Living Room Edition',
      title: 'DaouDi_TV for the Big Screen',
      specs: {
        version: 'Version',
        size: 'APK Size',
        minAndroid: 'Minimum OS',
        devices: 'Supported Devices',
      },
      highlightsHeading: 'Engineered for Remote Control',
      downloadBtn: 'Download TV APK',
      installGuideBtn: 'Installation Guide',
      sourceCodeBtn: 'Source Code',
      tvShowcaseLabel: 'Android TV & Google TV Interface',
    },
    featuresSection: {
      sectionLabel: 'Confirmed Capabilities',
      title: 'Crafted around playback clarity',
      subtitle:
        'Every feature listed below reflects confirmed capabilities of the DaouDi platform, configurable directly as builds evolve.',
      platformMobile: 'DaouDi Mobile',
      platformTv: 'DaouDi_TV',
      platformBoth: 'Mobile & TV',
    },
    gallerySection: {
      sectionLabel: 'Visual Showcase',
      title: 'Screenshots Gallery',
      subtitle:
        'Explore the dark-first interface across smartphones and televisions. Click any screen to enlarge.',
      tabs: {
        all: 'All Screens',
        mobile: 'DaouDi Mobile',
        tv: 'DaouDi_TV',
      },
      placeholderNote: 'Preview renders displayed until official app captures are added.',
      enlargeLabel: 'Enlarge screenshot',
      lightbox: {
        close: 'Close lightbox',
        previous: 'Previous screenshot',
        next: 'Next screenshot',
      },
    },
    downloadsSection: {
      sectionLabel: 'Official Releases',
      title: 'Downloads Center',
      subtitle:
        'Select your target platform below. APK URLs, file sizes, and SHA-256 digests appear automatically once configured in the release manifest.',
      mobileCardTitle: 'DaouDi for Phones & Tablets',
      tvCardTitle: 'DaouDi_TV for Android TV',
      latestVersion: 'Latest Version',
      releaseDate: 'Release Date',
      fileSize: 'File Size',
      downloadApk: 'Download APK',
      architectureTitle: 'Architecture Builds',
      alternativesTitle: 'Alternative Links',
      shaTitle: 'SHA-256 Checksum Verification',
      copySha: 'Copy digest',
      copiedSha: 'Copied',
      installGuideLink: 'Read installation instructions',
      pendingLabel: 'Configurable Placeholder',
      pendingNoticeTitle: 'APK Release Link Pending Configuration',
      pendingNoticeBody:
        'No fake APK URL is attached to this button. Once your signed release build is ready, add the real download link, version number, size, and SHA-256 digest inside the centralized configuration file.',
      pendingConfigHint: 'File to update: src/config/appsConfig.ts',
      closeModal: 'Close',
      safetyTitle: 'Checksum & Build Integrity',
      safetyBody:
        'Before sideloading any APK on Android or Android TV, compare the downloaded file’s SHA-256 checksum against the official digest published here.',
    },
    whatsNewSection: {
      sectionLabel: 'Changelog & History',
      title: "What's New",
      subtitle: 'Track new features, playback refinements, and bug fixes across Mobile and TV builds.',
      tabMobile: 'DaouDi Mobile',
      tabTv: 'DaouDi_TV',
      releaseDateLabel: 'Release Date',
      badges: {
        added: 'New Features',
        improved: 'Improvements',
        fixed: 'Bug Fixes',
      },
    },
    guidesSection: {
      sectionLabel: 'Step-by-Step Setup',
      title: 'Installation Guides',
      subtitle:
        'Follow the quick setup instructions tailored to your Android smartphone, Android TV, Google TV, or streaming TV box.',
      tabs: {
        smartphones: 'Android Smartphones',
        androidTv: 'Android TV',
        googleTv: 'Google TV',
        tvBoxes: 'TV Boxes',
      },
      guides: {
        smartphones: {
          heading: 'Install DaouDi on Android Phones & Tablets',
          intro: 'Install directly via your mobile browser in under two minutes.',
          steps: [
            {
              title: 'Download the APK package',
              detail:
                'Tap Download APK in the Downloads Center to save the Universal or arm64-v8a package to your device.',
            },
            {
              title: 'Open the downloaded file',
              detail:
                'Open your browser downloads or Android Files app and tap the DaouDi APK file.',
            },
            {
              title: 'Allow installation permission',
              detail:
                'When Android prompts, go to Settings and enable "Allow from this source" for your browser or file manager.',
            },
            {
              title: 'Confirm & launch DaouDi',
              detail:
                'Tap Install, wait a few seconds for verification, and open DaouDi from your app drawer.',
            },
          ],
          tip: 'Unsure which architecture to pick? Choose the Universal APK—it supports both 64-bit and 32-bit Android devices.',
        },
        androidTv: {
          heading: 'Install DaouDi_TV on Android TV',
          intro: 'Sideload cleanly onto Sony, Philips, TCL, Nvidia Shield, or Mi Box Android TV devices.',
          steps: [
            {
              title: 'Prepare a transfer tool',
              detail:
                'Install a TV-friendly utility like "Downloader" or "Send Files to TV" from the TV Play Store.',
            },
            {
              title: 'Enable Unknown Apps permission',
              detail:
                'Go to Settings → Security & Restrictions → Unknown Sources and permit your downloader or file manager app.',
            },
            {
              title: 'Transfer or download DaouDi_TV APK',
              detail:
                'Fetch the Universal TV APK URL directly in Downloader or send the APK from your phone over local Wi-Fi.',
            },
            {
              title: 'Install & open with your remote',
              detail:
                'Select the APK, choose Install, and launch DaouDi_TV from your Android TV Apps row.',
            },
          ],
          tip: 'Most living-room televisions run 32-bit Android TV (armeabi-v7a) even on 64-bit chips; the Universal APK works across all models.',
        },
        googleTv: {
          heading: 'Install DaouDi_TV on Google TV',
          intro: 'Step-by-step setup for Chromecast with Google TV and Google TV smart displays.',
          steps: [
            {
              title: 'Turn on Developer Options',
              detail:
                'Navigate to Settings → System → About and click "Android TV OS build" 7 times until Developer mode is enabled.',
            },
            {
              title: 'Grant Install Unknown Apps',
              detail:
                'Open Settings → Apps → Security & Restrictions → Unknown Sources and enable your file manager or Downloader app.',
            },
            {
              title: 'Download the DaouDi_TV APK',
              detail:
                'Use Downloader or local Wi-Fi transfer to place the DaouDi_TV APK onto your Google TV storage.',
            },
            {
              title: 'Complete installation',
              detail:
                'Click Install with your Google TV remote and pin DaouDi_TV to your favorite apps.',
            },
          ],
          tip: 'On Google TV, you can reorder your home screen apps row by long-pressing the OK button on the DaouDi_TV icon.',
        },
        tvBoxes: {
          heading: 'Install DaouDi_TV on Android TV Boxes',
          intro: 'Works via USB flash drive, microSD, or local network on generic and certified TV boxes.',
          steps: [
            {
              title: 'Copy APK to USB or local storage',
              detail:
                'Download the DaouDi_TV APK onto a USB drive (or directly via the TV box browser) and plug it into your box.',
            },
            {
              title: 'Open the Box File Browser',
              detail:
                'Launch the built-in File Manager on your TV box and browse to your USB drive or Downloads folder.',
            },
            {
              title: 'Approve package installer',
              detail:
                'If prompted, allow the file manager to install packages under Device Preferences → Security.',
            },
            {
              title: 'Install & verify remote focus',
              detail:
                'Confirm installation and launch DaouDi_TV. Use your remote D-pad arrows and OK button to navigate.',
            },
          ],
          tip: 'For newer 64-bit streaming boxes (Amlogic S905X4 / Shield Pro), you can also use the smaller arm64-v8a build once published.',
        },
      },
    },
    supportSection: {
      sectionLabel: 'Help & Community',
      title: 'Support',
      subtitle:
        'Need help installing on a specific device or want to report a playback issue? Review common questions or send a direct message.',
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          question: 'Which APK should I choose for my device?',
          answer:
            'If you are unsure about your processor architecture, always pick the Universal APK. Once architecture-specific builds are published, 64-bit phones use arm64-v8a while many televisions use armeabi-v7a.',
        },
        {
          question: 'Why does Android ask for permission before installing an APK?',
          answer:
            'Because DaouDi is distributed directly outside the Play Store, Android requires a one-time confirmation allowing your browser or file manager to install packages.',
        },
        {
          question: 'Can I use DaouDi_TV with a standard TV remote?',
          answer:
            'Yes. DaouDi_TV is built specifically for 10-foot screens with clear D-pad focus rings and remote-friendly playback controls.',
        },
      ],
      contactTitle: 'Send Feedback or Support Request',
      contactSubtitle: 'Have a device-specific question or bug report? Reach out directly.',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Enter your name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        topicLabel: 'Topic',
        topics: [
          { value: 'install', label: 'Installation Help' },
          { value: 'bug', label: 'Bug Report' },
          { value: 'tv', label: 'DaouDi_TV Compatibility' },
          { value: 'feedback', label: 'General Feedback' },
        ],
        messageLabel: 'Message',
        messagePlaceholder: 'Describe your device model, Android version, or question...',
        submit: 'Send Message',
        errors: {
          required: 'This field is required.',
          invalid_email: 'Please enter a valid email address.',
          too_short: 'Please enter at least 10 characters.',
        },
        successTitle: 'Message Prepared',
        successBody:
          'Your support note has been validated. Submit it directly via GitHub Issues or copy it below.',
        openGithubIssue: 'Submit via GitHub Issues',
        sendViaEmail: 'Open Email Draft',
        copyMessage: 'Copy Message',
        copiedMessage: 'Copied',
        sendAnother: 'Send another message',
      },
    },
    footer: {
      aboutHeading: 'About DaouDi',
      aboutBody:
        'Independent Android video and music applications built with a focus on clarity, dark-mode ergonomics, and living-room TV comfort.',
      linksHeading: 'Resources',
      legalHeading: 'Legal',
      githubLink: 'GitHub',
      githubPending: 'GitHub Repository (Configurable)',
      downloadsLink: 'Downloads',
      supportLink: 'Support',
      privacyLink: 'Privacy Policy',
      termsLink: 'Terms of Use',
      copyright: 'Copyright © 2026 DaouDi.',
      legalModals: {
        privacyTitle: 'Privacy Policy',
        privacyBody: [
          'This official portal operates purely as a static showcase and release directory for DaouDi and DaouDi_TV. It does not run third-party advertising trackers or sell visitor data.',
          'Language preferences selected on this website remain locally in your browser session. Support messages submitted via the contact form are validated locally and never shared with external brokers.',
          'For application-specific data practices, review the release notes and source repository once published.',
        ],
        termsTitle: 'Terms of Use',
        termsBody: [
          'DaouDi and DaouDi_TV APK builds are provided for personal, non-commercial use on compatible Android smartphones, tablets, Android TV, Google TV, and TV box hardware.',
          'Always verify SHA-256 checksums provided in the Downloads Center before installing any software package manually.',
          'All trademarks and brand assets belonging to DaouDi remain the property of their respective creator.',
        ],
      },
    },
  },

  ar: {
    meta: {
      pageTitle: 'DaouDi — الموقع الرسمي لتطبيقات أندرويد وأندرويد تي في',
      languageLabel: 'اللغة',
      languages: {
        en: 'English',
        ar: 'العربية',
        fr: 'Français',
      },
    },
    nav: {
      home: 'الرئيسية',
      mobile: 'DaouDi للهاتف',
      tv: 'DaouDi للتلفاز',
      whatsNew: 'ما الجديد',
      support: 'الدعم',
      download: 'تحميل',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      kicker: 'تطبيقات DaouDi و DaouDi_TV',
      title: 'اكتشف تجربة DaouDi',
      subtitle: 'ترفيهك بطريقتك. اكتشف طريقة أفضل للاستمتاع بالفيديو والموسيقى على أندرويد.',
      primaryCta: 'تحميل DaouDi',
      secondaryCta: 'استكشاف DaouDi TV',
      platformsLine: 'مصمم خصيصاً لهواتف وأجهزة أندرويد اللوحية و Android TV و Google TV وصناديق التلفاز',
      mobileMockupLabel: 'معاينة تطبيق الهاتف',
      tvMockupLabel: 'معاينة تطبيق التلفاز',
    },
    mobileSection: {
      sectionLabel: 'تطبيق الهواتف والأجهزة اللوحية',
      specs: {
        version: 'الإصدار الحالي',
        size: 'حجم ملف APK',
        minAndroid: 'الحد الأدنى لأندرويد',
        updated: 'آخر تحديث',
        architectures: 'المعماريات المدعومة',
      },
      pendingValue: 'سيُعلن لاحقاً',
      featuresHeading: 'المزايا الرئيسية للهاتف',
      downloadBtn: 'تحميل APK',
      githubBtn: 'الكود المصدري GitHub',
      releaseNotesBtn: 'ملاحظات الإصدار',
      previewHeading: 'معاينة واجهة الهاتف',
      viewAllGallery: 'عرض كل الصور',
    },
    tvSection: {
      sectionLabel: 'إصدار التلفاز وغرفة المعيشة',
      title: 'DaouDi_TV للشاشات الكبيرة',
      specs: {
        version: 'الإصدار',
        size: 'حجم APK',
        minAndroid: 'الحد الأدنى للنظام',
        devices: 'الأجهزة المدعومة',
      },
      highlightsHeading: 'مصمم للتحكم بالريموت',
      downloadBtn: 'تحميل نسخة التلفاز APK',
      installGuideBtn: 'دليل التثبيت',
      sourceCodeBtn: 'الكود المصدري',
      tvShowcaseLabel: 'واجهة Android TV و Google TV',
    },
    featuresSection: {
      sectionLabel: 'الإمكانيات المؤكدة',
      title: 'مصمم لوضوح التشغيل وسلاستها',
      subtitle:
        'تعكس كل ميزة معروضة هنا القدرات المؤكدة لمنصة DaouDi ويمكن تعديلها مباشرة مع تطور الإصدارات.',
      platformMobile: 'DaouDi للهاتف',
      platformTv: 'DaouDi_TV',
      platformBoth: 'الهاتف والتلفاز',
    },
    gallerySection: {
      sectionLabel: 'المعرض المرئي',
      title: 'معرض لقطات الشاشة',
      subtitle:
        'استكشف الواجهة الداكنة الأنيقة على الهواتف وشاشات التلفاز. اضغط على أي صورة للتكبير.',
      tabs: {
        all: 'جميع الشاشات',
        mobile: 'تطبيق الهاتف',
        tv: 'تطبيق التلفاز',
      },
      placeholderNote: 'صور معاينة مؤقتة حتى إضافة اللقطات الفعلية للتطبيق.',
      enlargeLabel: 'تكبير لقطة الشاشة',
      lightbox: {
        close: 'إغلاق العارض',
        previous: 'الصورة السابقة',
        next: 'الصورة التالية',
      },
    },
    downloadsSection: {
      sectionLabel: 'الإصدارات الرسمية',
      title: 'مركز التحميل',
      subtitle:
        'اختر المنصة المناسبة لجهازك. ستظهر روابط APK والأحجام وبصمات SHA-256 فور ضبطها في ملف الإعدادات.',
      mobileCardTitle: 'DaouDi للهواتف والأجهزة اللوحية',
      tvCardTitle: 'DaouDi_TV لأجهزة Android TV',
      latestVersion: 'أحدث إصدار',
      releaseDate: 'تاريخ الإصدار',
      fileSize: 'حجم الملف',
      downloadApk: 'تحميل APK',
      architectureTitle: 'نسخ المعماريات',
      alternativesTitle: 'روابط بديلة',
      shaTitle: 'التحقق من بصمة SHA-256',
      copySha: 'نسخ البصمة',
      copiedSha: 'تم النسخ',
      installGuideLink: 'قراءة تعليمات التثبيت',
      pendingLabel: 'قيد الإعداد',
      pendingNoticeTitle: 'رابط التحميل بانتظار الإعداد',
      pendingNoticeBody:
        'لا توجد روابط وهمية مرفقة بهذا الزر. بمجرد جاهزية ملف APK الموقع، أضف الرابط الحقيقي ورقم الإصدار والحجم وبصمة SHA-256 في ملف الإعدادات المركزي.',
      pendingConfigHint: 'الملف المطلوب تحديثه: src/config/appsConfig.ts',
      closeModal: 'إغلاق',
      safetyTitle: 'التحقق من سلامة الملف',
      safetyBody:
        'قبل تثبيت أي ملف APK يدوياً على أندرويد أو التلفاز، قارن بصمة SHA-256 للملف الذي قمت بتحميله مع البصمة الرسمية المنشورة هنا.',
    },
    whatsNewSection: {
      sectionLabel: 'سجل التغييرات',
      title: 'ما الجديد',
      subtitle: 'تابع المزايا الجديدة والتحسينات وإصلاحات الأخطاء لإصدارات الهاتف والتلفاز.',
      tabMobile: 'DaouDi للهاتف',
      tabTv: 'DaouDi_TV',
      releaseDateLabel: 'تاريخ الإصدار',
      badges: {
        added: 'مزايا جديدة',
        improved: 'تحسينات',
        fixed: 'إصلاحات',
      },
    },
    guidesSection: {
      sectionLabel: 'خطوة بخطوة',
      title: 'أدلة التثبيت',
      subtitle:
        'اتبع خطوات الإعداد البسيطة المخصصة لهواتف أندرويد وأجهزة Android TV و Google TV وصناديق TV Box.',
      tabs: {
        smartphones: 'هواتف أندرويد',
        androidTv: 'Android TV',
        googleTv: 'Google TV',
        tvBoxes: 'صناديق TV Box',
      },
      guides: {
        smartphones: {
          heading: 'تثبيت DaouDi على الهواتف والأجهزة اللوحية',
          intro: 'تثبيت مباشر عبر متصفح الهاتف في أقل من دقيقتين.',
          steps: [
            {
              title: 'تنزيل ملف APK',
              detail:
                'اضغط على تحميل APK في مركز التحميل لحفظ النسخة الشاملة أو نسخة arm64-v8a على جهازك.',
            },
            {
              title: 'فتح الملف المحمّل',
              detail: 'افتح قائمة التنزيلات في المتصفح أو تطبيق الملفات واضغط على ملف DaouDi.',
            },
            {
              title: 'منح إذن التثبيت',
              detail:
                'عند طلب النظام، انتقل إلى الإعدادات وفعّل خيار "السماح من هذا المصدر" للمتصفح أو مدير الملفات.',
            },
            {
              title: 'تأكيد التثبيت والتشغيل',
              detail: 'اضغط على تثبيت وانتظر بضع ثوانٍ ثم افتح تطبيق DaouDi من قائمة التطبيقات.',
            },
          ],
          tip: 'إذا لم تكن متأكداً من معمارية هاتفك، اختر دائماً النسخة الشاملة Universal APK.',
        },
        androidTv: {
          heading: 'تثبيت DaouDi_TV على Android TV',
          intro: 'تثبيت سلس على أجهزة Sony و Philips و TCL و Nvidia Shield و Mi Box.',
          steps: [
            {
              title: 'تجهيز أداة النقل أو التحميل',
              detail: 'ثبّت تطبيق Downloader أو Send Files to TV من متجر Google Play على التلفاز.',
            },
            {
              title: 'تفعيل التثبيت من مصادر غير معروفة',
              detail:
                'اذهب إلى الإعدادات ← الأمان والقيود ← مصادر غير معروفة وفعّل الإذن لتطبيق Downloader.',
            },
            {
              title: 'نقل أو تنزيل ملف DaouDi_TV',
              detail:
                'أدخل رابط التحميل في Downloader أو أرسل ملف APK من هاتفك عبر شبكة Wi-Fi المحلية.',
            },
            {
              title: 'التثبيت والفتح عبر الريموت',
              detail: 'اختر الملف واضغط تثبيت، ثم شغّل DaouDi_TV من شريط التطبيقات.',
            },
          ],
          tip: 'تعمل معظم أجهزة التلفاز بنظام 32 بت (armeabi-v7a)، كما تعمل النسخة الشاملة على جميع الأجهزة.',
        },
        googleTv: {
          heading: 'تثبيت DaouDi_TV على Google TV',
          intro: 'خطوات التثبيت لأجهزة Chromecast with Google TV وشاشات Google TV الذكية.',
          steps: [
            {
              title: 'تفعيل خيارات المطور',
              detail:
                'انتقل إلى الإعدادات ← النظام ← حول واضغط على "إصدار نظام Android TV" 7 مرات متتالية.',
            },
            {
              title: 'السماح بتثبيت التطبيقات غير المعروفة',
              detail:
                'افتح الإعدادات ← التطبيقات ← الأمان والقيود ← مصادر غير معروفة وفعّل الإذن لمدير الملفات أو Downloader.',
            },
            {
              title: 'تنزيل ملف DaouDi_TV APK',
              detail: 'استخدم تطبيق Downloader أو النقل اللاسلكي لحفظ ملف APK على ذاكرة الجهاز.',
            },
            {
              title: 'إتمام التثبيت',
              detail: 'اضغط تثبيت بواسطة جهاز التحكم ثم ثبّت أيقونة DaouDi_TV في صف تطبيقاتك المفضلة.',
            },
          ],
          tip: 'يمكنك ترتيب أيقونة DaouDi_TV في الشاشة الرئيسية بالضغط المطوّل على زر OK.',
        },
        tvBoxes: {
          heading: 'تثبيت DaouDi_TV على صناديق TV Box',
          intro: 'تثبيت مرن عبر فلاش USB أو بطاقة الذاكرة أو متصفح الصندوق مباشرة.',
          steps: [
            {
              title: 'نسخ ملف APK إلى USB أو التنزيلات',
              detail:
                'انسخ ملف DaouDi_TV APK إلى وحدة USB وقم بتوصيلها بصندوق التلفاز أو نزّله عبر المتصفح.',
            },
            {
              title: 'فتح مدير الملفات',
              detail: 'شغّل تطبيق مدير الملفات المدمج في الصندوق وانتقل إلى وحدة USB أو مجلد التنزيلات.',
            },
            {
              title: 'الموافقة على أذونات التثبيت',
              detail: 'عند ظهور التنبيه، اسمح لمدير الملفات بتثبيت الحزم من إعدادات الأمان.',
            },
            {
              title: 'التثبيت والتنقل بالريموت',
              detail:
                'أكد التثبيت وشغّل DaouDi_TV واستخدم أزرار الاتجاهات وزر الموافق للتحكم الكامل.',
            },
          ],
          tip: 'لصناديق 64 بت الحديثة، يمكنك استخدام نسخة arm64-v8a الأخف حجماً بمجرد نشرها.',
        },
      },
    },
    supportSection: {
      sectionLabel: 'المساعدة والمجتمع',
      title: 'الدعم الفني',
      subtitle:
        'هل تحتاج إلى مساعدة في التثبيت على جهاز محدد أو ترغب في الإبلاغ عن مشكلة؟ تصفح الأسئلة الشائعة أو راسلنا مباشرة.',
      faqTitle: 'الأسئلة الشائعة',
      faqs: [
        {
          question: 'أي نسخة APK أختار لجهازي؟',
          answer:
            'إذا لم تكن متأكداً من معمارية المعالج، اختر دائماً النسخة الشاملة Universal APK. أما عند نشر النسخ المخصصة، فتستخدم الهواتف الحديثة arm64-v8a وتستخدم أغلب الشاشات armeabi-v7a.',
        },
        {
          question: 'لماذا يطلب أندرويد إذناً قبل تثبيت ملف APK؟',
          answer:
            'لأن التطبيق يُوزع مباشرة خارج متجر Play، يطلب أندرويد تأكيداً لمرة واحدة للسماح للمتصفح أو مدير الملفات بتثبيت الحزم.',
        },
        {
          question: 'هل يعمل DaouDi_TV بشكل كامل مع ريموت التلفاز العادي؟',
          answer:
            'نعم، صُممت واجهة DaouDi_TV خصيصاً للشاشات البعيدة مع إطارات تركيز واضحة وأزرار متوافقة تماماً مع أسهم الريموت.',
        },
      ],
      contactTitle: 'إرسال ملاحظة أو طلب دعم',
      contactSubtitle: 'هل لديك استفسار حول جهاز معين أو اقتراح؟ تواصل معنا مباشرة.',
      form: {
        nameLabel: 'الاسم',
        namePlaceholder: 'أدخل اسمك',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        topicLabel: 'الموضوع',
        topics: [
          { value: 'install', label: 'مساعدة في التثبيت' },
          { value: 'bug', label: 'الإبلاغ عن خطأ' },
          { value: 'tv', label: 'توافق DaouDi_TV' },
          { value: 'feedback', label: 'اقتراح عام' },
        ],
        messageLabel: 'الرسالة',
        messagePlaceholder: 'اذكر نوع جهازك وإصدار أندرويد أو تفاصيل استفسارك...',
        submit: 'إرسال الرسالة',
        errors: {
          required: 'هذا الحقل مطلوب.',
          invalid_email: 'يرجى إدخال بريد إلكتروني صحيح.',
          too_short: 'يرجى كتابة 10 أحرف على الأقل.',
        },
        successTitle: 'تم تجهيز رسالتك بنجاح',
        successBody:
          'تم التحقق من بيانات الطلب بنجاح. يمكنك إرساله مباشرة عبر GitHub Issues أو نسخه من الأسفل.',
        openGithubIssue: 'إرسال عبر GitHub Issues',
        sendViaEmail: 'فتح مسودة بريد',
        copyMessage: 'نسخ الرسالة',
        copiedMessage: 'تم النسخ',
        sendAnother: 'إرسال رسالة أخرى',
      },
    },
    footer: {
      aboutHeading: 'حول DaouDi',
      aboutBody:
        'تطبيقات مستقلة للفيديو والموسيقى على أندرويد، مصممة بتركيز على الوضوح والوضع الداكن وراحة المشاهدة على الهاتف والتلفاز.',
      linksHeading: 'روابط سريعة',
      legalHeading: 'معلومات قانونية',
      githubLink: 'GitHub',
      githubPending: 'مستودع GitHub (قابل للإعداد)',
      downloadsLink: 'التحميلات',
      supportLink: 'الدعم',
      privacyLink: 'سياسة الخصوصية',
      termsLink: 'شروط الاستخدام',
      copyright: 'جميع الحقوق محفوظة © 2026 DaouDi.',
      legalModals: {
        privacyTitle: 'سياسة الخصوصية',
        privacyBody: [
          'يعمل هذا الموقع الرسمي كدليل عرض وتنزيل ثابت لتطبيقات DaouDi و DaouDi_TV، ولا يستخدم متتبعات إعلانية خارجية أو يبيع بيانات الزوار.',
          'تُحفظ تفضيلات اللغة المختارة محلياً في جلسة متصفحك فقط، ويتم التحقق من رسائل الدعم محلياً دون مشاركتها مع أطراف ثالثة.',
          'لمعرفة تفاصيل الخصوصية الخاصة بالتطبيق، يرجى مراجعة ملاحظات الإصدار ومستودع المشروع عند نشره.',
        ],
        termsTitle: 'شروط الاستخدام',
        termsBody: [
          'تُوفّر حزم DaouDi و DaouDi_TV للاستخدام الشخصي غير التجاري على هواتف أندرويد والأجهزة اللوحية و Android TV و Google TV وصناديق التلفاز المتوافقة.',
          'يُنصح دائماً بالتحقق من بصمة SHA-256 المنشورة في مركز التحميل قبل تثبيت أي حزمة يدوياً.',
          'تظل كافة العلامات التجارية والشعارات الخاصة بـ DaouDi ملكاً لمطورها.',
        ],
      },
    },
  },

  fr: {
    meta: {
      pageTitle: 'DaouDi — Applications Officielles Android & Android TV',
      languageLabel: 'Langue',
      languages: {
        en: 'English',
        ar: 'العربية',
        fr: 'Français',
      },
    },
    nav: {
      home: 'Accueil',
      mobile: 'DaouDi Mobile',
      tv: 'DaouDi TV',
      whatsNew: 'Nouveautés',
      support: 'Support',
      download: 'Télécharger',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
    },
    hero: {
      kicker: 'DaouDi Mobile & DaouDi_TV',
      title: "Découvrez l'expérience DaouDi",
      subtitle:
        'Votre divertissement, à votre façon. Découvrez une meilleure manière de profiter de la vidéo et de la musique sur Android.',
      primaryCta: 'Télécharger DaouDi',
      secondaryCta: 'Explorer DaouDi TV',
      platformsLine: 'Conçu pour Smartphones, Tablettes Android, Android TV, Google TV & Boîtiers TV',
      mobileMockupLabel: 'Aperçu DaouDi Mobile',
      tvMockupLabel: 'Aperçu DaouDi_TV',
    },
    mobileSection: {
      sectionLabel: 'Application Mobile & Tablette',
      specs: {
        version: 'Version actuelle',
        size: 'Taille APK',
        minAndroid: 'Android minimum',
        updated: 'Dernière mise à jour',
        architectures: 'Architectures',
      },
      pendingValue: 'À annoncer',
      featuresHeading: 'Capacités principales',
      downloadBtn: 'Télécharger APK',
      githubBtn: 'Code source GitHub',
      releaseNotesBtn: 'Notes de version',
      previewHeading: "Aperçu de l'interface mobile",
      viewAllGallery: 'Voir toute la galerie',
    },
    tvSection: {
      sectionLabel: 'Édition Télévision & Salon',
      title: 'DaouDi_TV pour le grand écran',
      specs: {
        version: 'Version',
        size: 'Taille APK',
        minAndroid: 'OS minimum',
        devices: 'Appareils pris en charge',
      },
      highlightsHeading: 'Pensé pour la télécommande',
      downloadBtn: 'Télécharger APK TV',
      installGuideBtn: "Guide d'installation",
      sourceCodeBtn: 'Code source',
      tvShowcaseLabel: 'Interface Android TV & Google TV',
    },
    featuresSection: {
      sectionLabel: 'Fonctionnalités confirmées',
      title: 'Conçu autour de la fluidité de lecture',
      subtitle:
        'Chaque fonctionnalité ci-dessous reflète les capacités confirmées de la plateforme DaouDi et reste configurable au fil des versions.',
      platformMobile: 'DaouDi Mobile',
      platformTv: 'DaouDi_TV',
      platformBoth: 'Mobile & TV',
    },
    gallerySection: {
      sectionLabel: 'Aperçu visuel',
      title: "Galerie de captures d'écran",
      subtitle:
        "Parcourez l'interface sombre sur smartphone et téléviseur. Cliquez sur une image pour l'agrandir.",
      tabs: {
        all: 'Tous les écrans',
        mobile: 'DaouDi Mobile',
        tv: 'DaouDi_TV',
      },
      placeholderNote: "Rendus de prévisualisation affichés en attendant les captures officielles.",
      enlargeLabel: "Agrandir la capture d'écran",
      lightbox: {
        close: 'Fermer la visionneuse',
        previous: 'Capture précédente',
        next: 'Capture suivante',
      },
    },
    downloadsSection: {
      sectionLabel: 'Versions officielles',
      title: 'Centre de téléchargement',
      subtitle:
        'Choisissez votre plateforme cible ci-dessous. Les liens APK, tailles et empreintes SHA-256 apparaissent dès leur configuration.',
      mobileCardTitle: 'DaouDi pour Smartphones & Tablettes',
      tvCardTitle: 'DaouDi_TV pour Android TV',
      latestVersion: 'Dernière version',
      releaseDate: 'Date de sortie',
      fileSize: 'Taille du fichier',
      downloadApk: 'Télécharger APK',
      architectureTitle: 'Builds par architecture',
      alternativesTitle: 'Liens alternatifs',
      shaTitle: 'Vérification SHA-256',
      copySha: "Copier l'empreinte",
      copiedSha: 'Copié',
      installGuideLink: "Lire les instructions d'installation",
      pendingLabel: 'Configurable',
      pendingNoticeTitle: 'Lien APK en attente de configuration',
      pendingNoticeBody:
        "Aucun faux lien APK n'est associé à ce bouton. Dès que votre build signé est prêt, renseignez l'URL, la version, la taille et l'empreinte SHA-256 dans le fichier de configuration centralisé.",
      pendingConfigHint: 'Fichier à éditer : src/config/appsConfig.ts',
      closeModal: 'Fermer',
      safetyTitle: 'Vérification et intégrité',
      safetyBody:
        "Avant d'installer un APK manuellement sur Android ou Android TV, comparez l'empreinte SHA-256 du fichier téléchargé avec celle publiée ici.",
    },
    whatsNewSection: {
      sectionLabel: 'Historique des versions',
      title: 'Nouveautés',
      subtitle:
        'Suivez les nouvelles fonctionnalités, améliorations et corrections pour Mobile et TV.',
      tabMobile: 'DaouDi Mobile',
      tabTv: 'DaouDi_TV',
      releaseDateLabel: 'Date de sortie',
      badges: {
        added: 'Nouveautés',
        improved: 'Améliorations',
        fixed: 'Corrections',
      },
    },
    guidesSection: {
      sectionLabel: 'Installation étape par étape',
      title: "Guides d'installation",
      subtitle:
        'Suivez les étapes simples adaptées à votre smartphone Android, Android TV, Google TV ou boîtier TV.',
      tabs: {
        smartphones: 'Smartphones Android',
        androidTv: 'Android TV',
        googleTv: 'Google TV',
        tvBoxes: 'Boîtiers TV',
      },
      guides: {
        smartphones: {
          heading: 'Installer DaouDi sur Smartphone & Tablette Android',
          intro: "Installation directe depuis votre navigateur mobile en moins de deux minutes.",
          steps: [
            {
              title: 'Télécharger le fichier APK',
              detail:
                "Appuyez sur Télécharger APK dans le Centre de téléchargement pour enregistrer la version Universelle ou arm64-v8a.",
            },
            {
              title: 'Ouvrir le fichier téléchargé',
              detail:
                'Accédez aux téléchargements de votre navigateur ou à l’application Fichiers et touchez le paquet DaouDi.',
            },
            {
              title: "Autoriser l'installation",
              detail:
                'Lorsque Android le demande, ouvrez les Paramètres et activez « Autoriser cette source » pour votre navigateur.',
            },
            {
              title: 'Confirmer et lancer DaouDi',
              detail:
                "Touchez Installer, patientez quelques secondes puis ouvrez DaouDi depuis votre tiroir d'applications.",
            },
          ],
          tip: 'En cas de doute sur l’architecture, choisissez toujours l’APK Universel.',
        },
        androidTv: {
          heading: 'Installer DaouDi_TV sur Android TV',
          intro: 'Installation fluide sur Sony, Philips, TCL, Nvidia Shield ou Mi Box.',
          steps: [
            {
              title: 'Préparer un outil de transfert',
              detail:
                'Installez « Downloader » ou « Send Files to TV » depuis le Play Store de votre téléviseur.',
            },
            {
              title: 'Autoriser les sources inconnues',
              detail:
                'Allez dans Paramètres → Sécurité et restrictions → Sources inconnues et autorisez votre outil de téléchargement.',
            },
            {
              title: 'Récupérer le fichier DaouDi_TV',
              detail:
                "Saisissez le lien dans Downloader ou envoyez l'APK depuis votre smartphone en Wi-Fi local.",
            },
            {
              title: 'Installer et ouvrir à la télécommande',
              detail:
                "Sélectionnez Installer puis lancez DaouDi_TV depuis la ligne d'applications Android TV.",
            },
          ],
          tip: 'La majorité des téléviseurs utilisent une base 32-bit (armeabi-v7a) ; la version Universelle fonctionne sur tous.',
        },
        googleTv: {
          heading: 'Installer DaouDi_TV sur Google TV',
          intro: 'Configuration guidée pour Chromecast avec Google TV et téléviseurs Google TV.',
          steps: [
            {
              title: 'Activer les options développeur',
              detail:
                'Allez dans Paramètres → Système → À propos et cliquez 7 fois sur « Build du système Android TV ».',
            },
            {
              title: 'Autoriser les applications inconnues',
              detail:
                'Dans Paramètres → Applications → Sécurité et restrictions, activez l’autorisation pour Downloader ou votre gestionnaire de fichiers.',
            },
            {
              title: 'Télécharger DaouDi_TV APK',
              detail:
                "Transférez l'APK sur le stockage de votre Google TV via Downloader ou en Wi-Fi local.",
            },
            {
              title: 'Terminer la mise en place',
              detail:
                'Validez Installer avec la télécommande Google TV et épinglez DaouDi_TV à vos favoris.',
            },
          ],
          tip: "Maintenez le bouton OK enfoncé sur l'icône DaouDi_TV pour la déplacer en tête d'écran.",
        },
        tvBoxes: {
          heading: 'Installer DaouDi_TV sur Boîtier TV Android',
          intro: 'Compatible par clé USB, carte microSD ou navigateur intégré.',
          steps: [
            {
              title: "Copier l'APK sur USB ou stockage interne",
              detail:
                "Copiez le fichier DaouDi_TV APK sur une clé USB et branchez-la sur votre boîtier TV.",
            },
            {
              title: 'Ouvrir le gestionnaire de fichiers',
              detail:
                'Lancez le gestionnaire de fichiers du boîtier et naviguez vers votre clé USB ou le dossier Téléchargements.',
            },
            {
              title: 'Autoriser le paquet',
              detail:
                'Si nécessaire, autorisez le gestionnaire de fichiers dans Préférences de l’appareil → Sécurité.',
            },
            {
              title: 'Installer et tester la télécommande',
              detail:
                'Confirmez l’installation, ouvrez DaouDi_TV et naviguez avec les flèches directionnelles et OK.',
            },
          ],
          tip: 'Les boîtiers récents 64-bit peuvent utiliser la variante arm64-v8a plus légère dès sa publication.',
        },
      },
    },
    supportSection: {
      sectionLabel: 'Aide & Communauté',
      title: 'Support',
      subtitle:
        "Besoin d'aide pour l'installation sur un appareil spécifique ou envie de signaler un souci ? Consultez la FAQ ou contactez-nous.",
      faqTitle: 'Questions fréquentes',
      faqs: [
        {
          question: 'Quel fichier APK choisir pour mon appareil ?',
          answer:
            'Si vous ne connaissez pas l’architecture de votre processeur, choisissez toujours l’APK Universel. Les smartphones récents utilisent arm64-v8a et la plupart des TV utilisent armeabi-v7a.',
        },
        {
          question: "Pourquoi Android demande-t-il une autorisation avant d'installer ?",
          answer:
            'Comme DaouDi est distribué directement en dehors du Play Store, Android demande une autorisation unique pour votre navigateur ou gestionnaire de fichiers.',
        },
        {
          question: 'DaouDi_TV est-il entièrement utilisable avec une télécommande standard ?',
          answer:
            "Oui. L'interface DaouDi_TV est conçue pour la navigation directionnelle (D-pad) avec des repères de focus nets.",
        },
      ],
      contactTitle: 'Envoyer un retour ou une demande',
      contactSubtitle: 'Une question liée à un modèle précis ? Écrivez-nous directement.',
      form: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'Entrez votre nom',
        emailLabel: 'Adresse e-mail',
        emailPlaceholder: 'vous@exemple.com',
        topicLabel: 'Sujet',
        topics: [
          { value: 'install', label: "Aide à l'installation" },
          { value: 'bug', label: 'Signaler un bug' },
          { value: 'tv', label: 'Compatibilité DaouDi_TV' },
          { value: 'feedback', label: 'Retour général' },
        ],
        messageLabel: 'Message',
        messagePlaceholder: "Précisez votre modèle d'appareil, version Android ou question...",
        submit: 'Envoyer le message',
        errors: {
          required: 'Ce champ est requis.',
          invalid_email: 'Veuillez saisir une adresse e-mail valide.',
          too_short: 'Veuillez saisir au moins 10 caractères.',
        },
        successTitle: 'Message préparé',
        successBody:
          'Votre demande a été validée. Soumettez-la directement via GitHub Issues ou copiez le message ci-dessous.',
        openGithubIssue: 'Envoyer via GitHub Issues',
        sendViaEmail: 'Ouvrir un e-mail',
        copyMessage: 'Copier le message',
        copiedMessage: 'Copié',
        sendAnother: 'Envoyer un autre message',
      },
    },
    footer: {
      aboutHeading: 'À propos de DaouDi',
      aboutBody:
        'Applications Android indépendantes pour la vidéo et la musique, pensées pour la clarté, le mode sombre et le confort sur mobile comme sur TV.',
      linksHeading: 'Ressources',
      legalHeading: 'Mentions légales',
      githubLink: 'GitHub',
      githubPending: 'Dépôt GitHub (Configurable)',
      downloadsLink: 'Téléchargements',
      supportLink: 'Support',
      privacyLink: 'Confidentialité',
      termsLink: "Conditions d'utilisation",
      copyright: 'Copyright © 2026 DaouDi.',
      legalModals: {
        privacyTitle: 'Politique de confidentialité',
        privacyBody: [
          'Ce portail officiel fonctionne comme une vitrine statique et un répertoire de téléchargement pour DaouDi et DaouDi_TV. Aucun traceur publicitaire tiers n’est utilisé.',
          'La langue sélectionnée reste uniquement dans votre navigateur. Les messages envoyés via le formulaire de support sont validés localement sans revente ni courtage.',
          'Consultez les dépôts officiels une fois publiés pour les détails techniques propres aux applications.',
        ],
        termsTitle: "Conditions d'utilisation",
        termsBody: [
          'Les paquets APK DaouDi et DaouDi_TV sont fournis pour un usage personnel et non commercial sur smartphones, tablettes Android, Android TV, Google TV et boîtiers TV compatibles.',
          'Vérifiez toujours les empreintes SHA-256 publiées dans le Centre de téléchargement avant toute installation manuelle.',
          'Les marques et éléments visuels DaouDi demeurent la propriété de leur créateur.',
        ],
      },
    },
  },
};
