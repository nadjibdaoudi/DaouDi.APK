export type Language = 'en' | 'ar' | 'fr';

export interface LocalizedText {
  en: string;
  ar: string;
  fr: string;
}

export interface ApkArchitectureOption {
  id: string;
  label: LocalizedText;
  abi: string;
  /** Set to a real HTTPS APK URL when ready; leave null until published. */
  downloadUrl: string | null;
  /** Set to real file size (e.g. "38.4 MB") or leave null if pending. */
  fileSize: string | null;
  /** Set to real 64-char SHA-256 hex digest or leave null if pending. */
  sha256: string | null;
}

export interface AlternativeMirror {
  id: string;
  label: LocalizedText;
  /** Real mirror URL or null if not yet configured. */
  url: string | null;
}

export interface ScreenshotItem {
  id: string;
  platform: 'mobile' | 'tv';
  imageUrl: string;
  title: LocalizedText;
  caption: LocalizedText;
  aspect: '9/16' | '16/9';
}

export interface ReleaseNoteEntry {
  version: string;
  releaseDate: string | null;
  isPlaceholder?: boolean;
  summary: LocalizedText;
  changes: {
    added: LocalizedText[];
    improved: LocalizedText[];
    fixed: LocalizedText[];
  };
}

export interface ConfirmedFeature {
  id: string;
  iconName: 'play' | 'music' | 'sliders' | 'tv' | 'refresh' | 'shield';
  platforms: ('mobile' | 'tv')[];
  confirmed: boolean;
  title: LocalizedText;
  description: LocalizedText;
}

export interface AppConfig {
  id: 'mobile' | 'tv';
  name: string;
  tagline: LocalizedText;
  shortDescription: LocalizedText;
  /** Optional path/URL to official PNG/SVG app icon. Uses DaouDi geometric vector mark when null. */
  logoUrl: string | null;
  /** Current release version string, or null until published. */
  currentVersion: string | null;
  /** APK file size string, or null until published. */
  apkFileSize: string | null;
  /** Minimum supported Android OS version. */
  minAndroidVersion: string;
  /** ISO date or formatted date string, or null until published. */
  lastUpdated: string | null;
  /** Direct universal APK URL, or null until published. */
  primaryApkUrl: string | null;
  /** Primary universal SHA-256 digest, or null until published. */
  primarySha256: string | null;
  /** GitHub repository URL, or null until published. */
  githubUrl: string | null;
  /** Supported device labels. */
  supportedDevices: LocalizedText[];
  /** Architecture-specific APK builds. */
  architectures: ApkArchitectureOption[];
  /** Alternative mirrors (e.g. GitHub Releases, Direct Mirror). */
  alternativeLinks: AlternativeMirror[];
  /** Editable list of confirmed application highlights. */
  highlights: LocalizedText[];
  /** Release history entries. */
  releaseNotes: ReleaseNoteEntry[];
}

/**
 * CENTRALIZED DAOUDI APPLICATIONS CONFIGURATION
 * -------------------------------------------------------------------------
 * Update this single file to publish real APK download URLs, versions,
 * file sizes, SHA-256 checksums, logos, screenshots, GitHub links, and
 * confirmed application features. Nothing is fabricated by default.
 */
export const DAOUDI_CONFIG = {
  brand: {
    name: 'DaouDi',
    copyrightYear: '2026',
    /** Optional official brand logo path. Falls back to crisp geometric mark if null. */
    logoUrl: null as string | null,
    githubOrgUrl: 'https://github.com/nadjibdaoudi/DaouDi.APK' as string | null,
    /** Set to a real support email to enable mailto drafts; leave null to route via GitHub Issues. */
    supportEmail: null as string | null,
  },

  apps: {
    mobile: {
      id: 'mobile',
      name: 'DaouDi',
      tagline: {
        en: 'For Android Smartphones & Tablets',
        ar: 'لهواتف وأجهزة أندرويد اللوحية',
        fr: 'Pour Smartphones et Tablettes Android',
      },
      shortDescription: {
        en: 'A clean, responsive Android companion engineered for effortless video watching and music listening on phones and tablets.',
        ar: 'تطبيق أندرويد عصري وسريع مصمم لتجربة مشاهدة فيديو واستماع للموسيقى بكل سلاسة على الهواتف والأجهزة اللوحية.',
        fr: 'Une application Android épurée et réactive, conçue pour profiter facilement de vos vidéos et musiques sur smartphone et tablette.',
      },
      logoUrl: null,
      currentVersion: null,
      apkFileSize: null,
      minAndroidVersion: 'Android 8.0+',
      lastUpdated: null,
      primaryApkUrl: null,
      primarySha256: null,
      githubUrl: null,
      supportedDevices: [
        { en: 'Android Smartphones', ar: 'هواتف أندرويد', fr: 'Smartphones Android' },
        { en: 'Android Tablets', ar: 'أجهزة أندرويد اللوحية', fr: 'Tablettes Android' },
      ],
      architectures: [
        {
          id: 'mobile-universal',
          label: { en: 'Universal (All devices)', ar: 'نسخة شاملة (جميع الأجهزة)', fr: 'Universel (Tous appareils)' },
          abi: 'universal',
          downloadUrl: null,
          fileSize: null,
          sha256: null,
        },
        {
          id: 'mobile-arm64',
          label: { en: 'Modern Phones (64-bit)', ar: 'الهواتف الحديثة (64 بت)', fr: 'Smartphones récents (64-bit)' },
          abi: 'arm64-v8a',
          downloadUrl: null,
          fileSize: null,
          sha256: null,
        },
        {
          id: 'mobile-arm32',
          label: { en: 'Older Devices (32-bit)', ar: 'الأجهزة الأقدم (32 بت)', fr: 'Appareils anciens (32-bit)' },
          abi: 'armeabi-v7a',
          downloadUrl: null,
          fileSize: null,
          sha256: null,
        },
      ],
      alternativeLinks: [
        {
          id: 'mobile-github-releases',
          label: { en: 'GitHub Releases', ar: 'إصدارات GitHub', fr: 'Releases GitHub' },
          url: null,
        },
      ],
      highlights: [
        {
          en: 'Smooth, adaptive video playback with intuitive touch gestures',
          ar: 'تشغيل فيديو سلس ومتكيف مع إيماءات لمس بديهية',
          fr: 'Lecture vidéo fluide et adaptative avec gestes tactiles intuitifs',
        },
        {
          en: 'Dedicated music playback experience designed for daily listening',
          ar: 'تجربة استماع موسيقية مخصصة ومصممة للاستخدام اليومي',
          fr: 'Expérience d’écoute musicale dédiée pensée pour le quotidien',
        },
        {
          en: 'Clean dark-first interface crafted for AMOLED and tablet displays',
          ar: 'واجهة داكنة أنيقة مصممة بعناية لشاشات الهواتف والأجهزة اللوحية',
          fr: 'Interface sombre soignée optimisée pour écrans AMOLED et tablettes',
        },
        {
          en: 'Personalized queue, watch history, and organized media library',
          ar: 'قائمة تشغيل مخصصة وسجل مشاهدة ومكتبة وسائط منظمة',
          fr: 'File de lecture personnalisée, historique et médiathèque organisée',
        },
      ],
      releaseNotes: [
        {
          version: 'Pending Initial Release',
          releaseDate: null,
          isPlaceholder: true,
          summary: {
            en: 'Release notes will appear here as soon as the first public APK build is published in src/config/appsConfig.ts.',
            ar: 'ستظهر ملاحظات الإصدار هنا فور نشر أول ملف APK رسمي وتحديث بياناته في ملف الإعدادات.',
            fr: 'Les notes de version apparaîtront ici dès que la première version APK publique sera configurée.',
          },
          changes: {
            added: [
              {
                en: 'Core video feed, watch screen, and music player experience (placeholder entry)',
                ar: 'واجهة استعراض الفيديو ومشغل الفيديو والموسيقى الأساسي (عنصر تمهيدي)',
                fr: 'Flux vidéo principal, page de lecture et lecteur musical (entrée indicative)',
              },
            ],
            improved: [
              {
                en: 'Responsive layout adaptation across phones and tablets (placeholder entry)',
                ar: 'تحسين تناسق الواجهة بين الهواتف والأجهزة اللوحية (عنصر تمهيدي)',
                fr: 'Adaptation réactive de la mise en page sur téléphones et tablettes (entrée indicative)',
              },
            ],
            fixed: [
              {
                en: 'Initial stability and playback state handling improvements (placeholder entry)',
                ar: 'تحسينات أولية على الاستقرار وإدارة حالة التشغيل (عنصر تمهيدي)',
                fr: 'Améliorations initiales de stabilité et de gestion de lecture (entrée indicative)',
              },
            ],
          },
        },
      ],
    } satisfies AppConfig,

    tv: {
      id: 'tv',
      name: 'DaouDi_TV',
      tagline: {
        en: 'For Android TV, Google TV & TV Boxes',
        ar: 'لأجهزة Android TV و Google TV وصناديق التلفاز',
        fr: 'Pour Android TV, Google TV & Boîtiers TV',
      },
      shortDescription: {
        en: 'Built specifically for the living room big screen with effortless D-pad remote control navigation and widescreen clarity.',
        ar: 'مصمم خصيصاً لشاشات التلفاز الكبيرة مع تنقل سلس عبر جهاز التحكم عن بُعد وتجربة عرض سينمائية واضحة.',
        fr: 'Conçu spécialement pour le grand écran du salon avec une navigation fluide à la télécommande et une clarté grand format.',
      },
      logoUrl: null,
      currentVersion: null,
      apkFileSize: null,
      minAndroidVersion: 'Android TV 8.0+',
      lastUpdated: null,
      primaryApkUrl: null,
      primarySha256: null,
      githubUrl: null,
      supportedDevices: [
        { en: 'Android TV', ar: 'تلفاز Android TV', fr: 'Android TV' },
        { en: 'Google TV', ar: 'جهاز Google TV', fr: 'Google TV' },
        { en: 'Android TV Boxes', ar: 'صناديق Android TV Box', fr: 'Boîtiers TV Android' },
      ],
      architectures: [
        {
          id: 'tv-universal',
          label: { en: 'Universal TV APK', ar: 'نسخة TV شاملة', fr: 'APK TV Universel' },
          abi: 'universal',
          downloadUrl: null,
          fileSize: null,
          sha256: null,
        },
        {
          id: 'tv-arm32',
          label: { en: 'Standard TV Sticks & Boxes (32-bit)', ar: 'أغلب أجهزة التلفاز (32 بت)', fr: 'TV & Sticks standards (32-bit)' },
          abi: 'armeabi-v7a',
          downloadUrl: null,
          fileSize: null,
          sha256: null,
        },
        {
          id: 'tv-arm64',
          label: { en: '64-bit TV Boxes (arm64-v8a)', ar: 'صناديق التلفاز الحديثة (64 بت)', fr: 'Boîtiers TV 64-bit (arm64-v8a)' },
          abi: 'arm64-v8a',
          downloadUrl: null,
          fileSize: null,
          sha256: null,
        },
      ],
      alternativeLinks: [
        {
          id: 'tv-github-releases',
          label: { en: 'GitHub Releases', ar: 'إصدارات GitHub', fr: 'Releases GitHub' },
          url: null,
        },
      ],
      highlights: [
        {
          en: 'Full D-pad remote focus navigation with clear visual highlights',
          ar: 'تنقل كامل عبر أزرار جهاز التحكم عن بُعد مع تمييز بصري واضح',
          fr: 'Navigation complète à la télécommande (D-pad) avec mise en avant claire',
        },
        {
          en: 'Widescreen leanback sidebar and cinema-ready player controls',
          ar: 'شريط جانبي أنيق وأدوات تحكم تشغيل مهيأة للشاشات العريضة',
          fr: 'Barre latérale épurée et contrôles de lecture pensés pour le grand écran',
        },
        {
          en: 'Optimized for Android TV, Google TV, and standalone TV boxes',
          ar: 'محسّن للعمل على Android TV و Google TV وأجهزة TV Box',
          fr: 'Optimisé pour Android TV, Google TV et boîtiers multimédias',
        },
      ],
      releaseNotes: [
        {
          version: 'Pending Initial Release',
          releaseDate: null,
          isPlaceholder: true,
          summary: {
            en: 'DaouDi_TV changelog details will populate automatically when you add your first release entry in src/config/appsConfig.ts.',
            ar: 'ستظهر تفاصيل تحديثات DaouDi_TV تلقائياً بمجرد إضافة أول إصدار رسمي في ملف الإعدادات.',
            fr: 'L’historique des versions de DaouDi_TV s’affichera automatiquement dès l’ajout de votre première sortie.',
          },
          changes: {
            added: [
              {
                en: 'Leanback 10-foot UI with glass side rail and D-pad focus states (placeholder entry)',
                ar: 'واجهة تلفاز مريحة للمشاهدة عن بُعد مع شريط جانبي ودعم كامل للريموت (عنصر تمهيدي)',
                fr: 'Interface TV grand écran avec barre latérale et navigation au D-pad (entrée indicative)',
              },
            ],
            improved: [
              {
                en: 'OSD player bar clarity and subtitle/quality quick switching (placeholder entry)',
                ar: 'تحسين وضوح شريط التشغيل وسرعة تبديل الجودة والترجمة (عنصر تمهيدي)',
                fr: 'Clarté de la barre de lecture et accès rapide aux sous-titres et à la qualité (entrée indicative)',
              },
            ],
            fixed: [
              {
                en: 'Remote focus restoration when returning from playback (placeholder entry)',
                ar: 'إصلاح استعادة موضع التركيز عند العودة من شاشة التشغيل (عنصر تمهيدي)',
                fr: 'Restauration du focus télécommande au retour de la lecture (entrée indicative)',
              },
            ],
          },
        },
      ],
    } satisfies AppConfig,
  },

  /**
   * Confirmed Features Grid: toggle `confirmed: false` to hide any feature
   * not yet supported by your build, or edit titles/descriptions freely.
   */
  features: [
    {
      id: 'smooth-playback',
      iconName: 'play',
      platforms: ['mobile', 'tv'],
      confirmed: true,
      title: {
        en: 'Smooth Video Playback',
        ar: 'تشغيل فيديو سلس',
        fr: 'Lecture vidéo fluide',
      },
      description: {
        en: 'Responsive buffering, crisp quality controls, and clean playback overlays built for uninterrupted viewing.',
        ar: 'تحميل سريع واستجابة عالية مع أدوات تحكم واضحة بالجودة لتجربة مشاهدة مستقرة وممتعة.',
        fr: 'Mise en mémoire tampon réactive, réglages de qualité précis et interface de lecture épurée.',
      },
    },
    {
      id: 'music-experience',
      iconName: 'music',
      platforms: ['mobile'],
      confirmed: true,
      title: {
        en: 'Dedicated Music Experience',
        ar: 'تجربة موسيقية متكاملة',
        fr: 'Expérience musicale dédiée',
      },
      description: {
        en: 'Focused audio playback with rich cover presentation, intuitive transport controls, and queue management.',
        ar: 'واجهة استماع صوتية مركزة تعرض أغلفة الألبومات بوضوح مع تحكم سريع في قائمة التشغيل.',
        fr: 'Lecture audio soignée avec mise en valeur des pochettes, contrôles intuitifs et gestion de file d’attente.',
      },
    },
    {
      id: 'personalized-experience',
      iconName: 'sliders',
      platforms: ['mobile', 'tv'],
      confirmed: true,
      title: {
        en: 'Personalized Experience',
        ar: 'تجربة مخصصة لك',
        fr: 'Expérience personnalisée',
      },
      description: {
        en: 'Keep track of your watch history, organize favorites, and tailor playback preferences to your habits.',
        ar: 'احتفظ بسجل المشاهدة ونظّم مفضلاتك واضبط تفضيلات التشغيل بما يناسب أسلوبك.',
        fr: 'Retrouvez votre historique, organisez vos favoris et adaptez les préférences de lecture à vos habitudes.',
      },
    },
    {
      id: 'tv-remote-navigation',
      iconName: 'tv',
      platforms: ['tv'],
      confirmed: true,
      title: {
        en: 'TV Remote-Friendly Navigation',
        ar: 'تنقل مثالي بريموت التلفاز',
        fr: 'Navigation adaptée à la télécommande',
      },
      description: {
        en: 'Every row, sidebar item, and player control responds cleanly to standard D-pad directional buttons.',
        ar: 'كل صف وعنصر تحكم مصمم ليستجيب بدقة ووضوح لأزرار الاتجاهات والموافق في جهاز التحكم.',
        fr: 'Chaque rangée, menu latéral et contrôle de lecture répond précisément aux touches directionnelles.',
      },
    },
    {
      id: 'regular-updates',
      iconName: 'refresh',
      platforms: ['mobile', 'tv'],
      confirmed: true,
      title: {
        en: 'Regular Updates & Transparency',
        ar: 'تحديثات مستمرة وشفافية كاملة',
        fr: 'Mises à jour régulières et transparence',
      },
      description: {
        en: 'Clear version history, architecture-specific APK builds, and SHA-256 verification ready for every release.',
        ar: 'سجل إصدارات واضح ونسخ APK مخصصة لكل معمارية مع دعم التحقق عبر بصمة SHA-256.',
        fr: 'Historique de versions clair, APK par architecture et vérification SHA-256 pour chaque sortie.',
      },
    },
    {
      id: 'ad-free-focus',
      iconName: 'shield',
      platforms: ['mobile', 'tv'],
      /**
       * Set to `true` only if your builds explicitly support ad-free playback.
       * Kept configurable so nothing is overstated.
       */
      confirmed: false,
      title: {
        en: 'Distraction-Free Viewing',
        ar: 'مشاهدة خالية من الإلهاء',
        fr: 'Visionnage sans distraction',
      },
      description: {
        en: 'Enable this feature card in src/config/appsConfig.ts when confirmed for your release build.',
        ar: 'قم بتفعيل هذه البطاقة في ملف الإعدادات عند تأكيد دعم هذه الميزة في نسختك.',
        fr: 'Activez cette carte dans src/config/appsConfig.ts lorsque cette fonctionnalité est confirmée.',
      },
    },
  ] satisfies ConfirmedFeature[],

  /**
   * Placeholder UI previews generated for the gallery until real app
   * screenshots are swapped in. Replace imageUrl paths with your real captures.
   */
  screenshots: [
    {
      id: 'mob-home',
      platform: 'mobile',
      aspect: '9/16',
      imageUrl: './images/daoudi_mobile_home_1796232964135.jpg',
      title: {
        en: 'Home & Discovery Feed',
        ar: 'الشاشة الرئيسية والاستكشاف',
        fr: 'Accueil et découverte',
      },
      caption: {
        en: 'Dark obsidian home feed showcasing curated videos and bottom navigation (preview placeholder).',
        ar: 'الواجهة الرئيسية الداكنة لاستعراض الفيديوهات مع شريط التنقل السفلي (صورة معاينة).',
        fr: 'Écran d’accueil sombre présentant les vidéos recommandées et la barre inférieure (aperçu).',
      },
    },
    {
      id: 'mob-player',
      platform: 'mobile',
      aspect: '9/16',
      imageUrl: './images/daoudi_mobile_player_1796232965012.jpg',
      title: {
        en: 'Video Watch Page',
        ar: 'صفحة مشاهدة الفيديو',
        fr: 'Page de lecture vidéo',
      },
      caption: {
        en: 'Clean widescreen mobile player with quick actions and up-next queue (preview placeholder).',
        ar: 'مشغل فيديو مدمج مع أزرار التفاعل السريع وقائمة الفيديوهات التالية (صورة معاينة).',
        fr: 'Lecteur vidéo mobile épuré avec actions rapides et file de lecture (aperçu).',
      },
    },
    {
      id: 'mob-music',
      platform: 'mobile',
      aspect: '9/16',
      imageUrl: './images/daoudi_mobile_music_1796232965068.jpg',
      title: {
        en: 'Music Now Playing',
        ar: 'مشغل الموسيقى',
        fr: 'Lecteur de musique',
      },
      caption: {
        en: 'Atmospheric music screen with crimson ambient lighting and clean playback controls (preview placeholder).',
        ar: 'شاشة تشغيل الموسيقى مع إضاءة محيطية هادئة وأدوات تحكم واضحة (صورة معاينة).',
        fr: 'Écran de lecture musicale avec halo ambiant discret et contrôles directs (aperçu).',
      },
    },
    {
      id: 'mob-library',
      platform: 'mobile',
      aspect: '9/16',
      imageUrl: './images/daoudi_mobile_library_1796232966206.jpg',
      title: {
        en: 'Personal Media Library',
        ar: 'مكتبة الوسائط الشخصية',
        fr: 'Médiathèque personnelle',
      },
      caption: {
        en: 'Organized watch history and saved collections for quick resumption (preview placeholder).',
        ar: 'سجل المشاهدة والمجموعات المحفوظة لاستئناف المشاهدة بسرعة (صورة معاينة).',
        fr: 'Historique et collections enregistrées pour reprendre rapidement votre lecture (aperçu).',
      },
    },
    {
      id: 'tv-home',
      platform: 'tv',
      aspect: '16/9',
      imageUrl: './images/daoudi_tv_home_1796232965735.jpg',
      title: {
        en: 'DaouDi_TV Home Interface',
        ar: 'واجهة DaouDi_TV الرئيسية',
        fr: 'Accueil DaouDi_TV',
      },
      caption: {
        en: 'Leanback 10-foot interface with glass left rail and D-pad focus highlights (preview placeholder).',
        ar: 'واجهة التلفاز الرئيسية مع قائمة جانبية زجاجية وتمييز واضح لتركيز الريموت (صورة معاينة).',
        fr: 'Interface grand écran avec barre latérale translucide et focus télécommande (aperçu).',
      },
    },
    {
      id: 'tv-player',
      platform: 'tv',
      aspect: '16/9',
      imageUrl: './images/daoudi_tv_player_1796232967761.jpg',
      title: {
        en: 'DaouDi_TV Cinema Player',
        ar: 'مشغل DaouDi_TV السينمائي',
        fr: 'Lecteur cinéma DaouDi_TV',
      },
      caption: {
        en: 'Widescreen OSD overlay with remote-ready subtitle, audio, and quality controls (preview placeholder).',
        ar: 'شريط تحكم سينمائي على الشاشة يتيح ضبط الترجمة والصوت والجودة بالريموت (صورة معاينة).',
        fr: 'Contrôles plein écran optimisés pour changer sous-titres, audio et qualité à la télécommande (aperçu).',
      },
    },
  ] satisfies ScreenshotItem[],
};
