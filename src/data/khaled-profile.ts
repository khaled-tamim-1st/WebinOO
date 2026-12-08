/**
 * Copy for the personal page /khaled/ (ar) and /en/khaled/ (en).
 *
 * The four body paragraphs are Khaled's own approved draft (Dec 8, 2026),
 * unchanged. Section labels, the availability pill, the CTA line and the
 * three step titles are page furniture written around that draft; the step
 * texts are his own sentences. Nothing here invents a client, a project,
 * a number or a claim about results.
 */

export type KhaledLang = 'ar' | 'en';

export interface KhaledStep {
  num: string;
  title: string;
  text: string;
}

export interface KhaledFact {
  k: string;
  v: string;
}

export interface KhaledCopy {
  lang: KhaledLang;
  dir: 'rtl' | 'ltr';
  path: string;
  altPath: string;
  title: string;
  description: string;
  ogLocale: string;
  nav: {
    about: string;
    approach: string;
    contact: string;
    langSwitchLabel: string;
    langSwitchHref: string;
    langSwitchHreflang: string;
  };
  hero: {
    availability: string;
    namePrimary: string;
    nameSecondary: string;
    primaryIsArabic: boolean;
    tagline: string;
    ghost: string;
    meta: string;
    scroll: string;
    portraitAlt: string;
  };
  marquee: string[];
  about: {
    label: string;
    lead: string;
    leadHighlight: string;
    p1: string;
    p2: string;
    facts: KhaledFact[];
  };
  pin: {
    label: string;
    steps: KhaledStep[];
  };
  street: {
    quote: string;
    sub: string;
  };
  cta: {
    label: string;
    title: string;
    primary: { label: string; href: string; arrow: string };
    secondary: { label: string; href: string };
    note: string;
  };
  foot: {
    copy: string;
    linkLabel: string;
    linkHref: string;
  };
}

export const khaledProfile: Record<KhaledLang, KhaledCopy> = {
  ar: {
    lang: 'ar',
    dir: 'rtl',
    path: '/khaled/',
    altPath: '/en/khaled/',
    title: 'خالد تميم | Khaled Tamim - أبني مواقع وأنظمة تجلب عملاء',
    description:
      'خالد تميم (Khaled Tamim)، مؤسس Webinoo وأعمل في تطوير الأعمال. أبني مواقع وأنظمة تجلب عملاء: أفهم طبيعة العمل أولًا، ثم أبني الحل المناسب, موقع سريع، وظهور في محركات البحث، وأدوات توفّر وقت الفريق.',
    ogLocale: 'ar_KW',
    nav: {
      about: 'نبذة عني',
      approach: 'طريقة العمل',
      contact: 'تواصل',
      langSwitchLabel: 'EN',
      langSwitchHref: '/en/khaled/',
      langSwitchHreflang: 'en',
    },
    hero: {
      availability: 'متاح لمشاريع جديدة',
      namePrimary: 'خالد تميم',
      nameSecondary: 'Khaled Tamim',
      primaryIsArabic: true,
      tagline: 'أبني مواقع وأنظمة تجلب عملاء',
      ghost: 'KHALED',
      meta: 'مؤسس WebINOO · 2024 - الآن',
      scroll: 'انزل',
      portraitAlt: 'خالد تميم - صورة شخصية ليلية',
    },
    marquee: ['مواقع سريعة', 'ظهور في البحث', 'أنظمة توفّر وقت', 'تطوير أعمال', 'استفسارات حقيقية'],
    about: {
      label: 'عنّي',
      lead: 'أفهم طبيعة العمل أولًا، ثم أبني الحل المناسب.',
      leadHighlight: 'أبني الحل المناسب',
      p1: 'مؤسس Webinoo، وأعمل في تطوير الأعمال. أساعد أصحاب الشركات على بناء حضور رقمي يجلب استفسارات حقيقية، لا مجرد موقع قائم دون نتيجة.',
      p2: 'بدأت العمل الحر عام 2024، ومنذ ذلك الحين يتركّز عملي مع أصحاب الشركات والمكاتب: أفهم طبيعة العمل أولًا، ثم أبني الحل المناسب؛ موقع سريع، وظهور في محركات البحث، وأدوات توفّر وقت الفريق.',
      facts: [
        { k: 'الدور', v: 'مؤسس Webinoo · تطوير أعمال' },
        { k: 'السوق', v: 'عملاء في الخليج' },
        { k: 'البداية', v: 'العمل الحر، 2024' },
      ],
    },
    pin: {
      label: 'طريقة العمل',
      steps: [
        {
          num: '01',
          title: 'أفهم العمل',
          text: 'أقرأ النشاط والعميل والمنافس قبل أي تصميم.',
        },
        {
          num: '02',
          title: 'أبني الحل',
          text: 'موقع أو نظام يخدم هدفًا واضحًا، سريع ويعمل على الهاتف.',
        },
        {
          num: '03',
          title: 'أظهره في البحث',
          text: 'بنية سليمة، صفحات تُفهرس، وظهور في نتائج البحث وإجابات الذكاء الاصطناعي.',
        },
        {
          num: '04',
          title: 'أتابع النتيجة',
          text: 'أقرأ الأرقام وأعدّل، فلا يتوقف العمل عند التسليم.',
        },
      ],
    },
    street: {
      quote: 'أعمل مع عملاء في الخليج، وأفضّل العمل الذي يترك أثرًا واضحًا:',
      sub: 'نموّ في النشاط، أو وقت يُوفَّر، أو استفسارات تتزايد.',
    },
    cta: {
      label: 'تواصل',
      title: 'هل تحتاج شركتك إلى حضور رقمي فعّال؟',
      primary: { label: 'تواصل معي', href: 'mailto:info@webinoo.online', arrow: '←' },
      secondary: { label: 'موقع webinOO', href: 'https://webinoo.online/' },
      note: 'مؤسس Webinoo · منذ 2024',
    },
    foot: {
      copy: '© 2026 خالد تميم',
      linkLabel: 'webinOO',
      linkHref: 'https://webinoo.online/',
    },
  },
  en: {
    lang: 'en',
    dir: 'ltr',
    path: '/en/khaled/',
    altPath: '/khaled/',
    title: 'Khaled Tamim | خالد تميم - Websites and systems that bring clients',
    description:
      'Khaled Tamim (خالد تميم), founder of Webinoo. I build websites and systems that bring clients: understand the business first, then build the solution, a fast site, visibility in search, and tools that save the team time.',
    ogLocale: 'en_US',
    nav: {
      about: 'About',
      approach: 'Approach',
      contact: 'Contact',
      langSwitchLabel: 'ع',
      langSwitchHref: '/khaled/',
      langSwitchHreflang: 'ar',
    },
    hero: {
      availability: 'Open to new projects',
      namePrimary: 'Khaled Tamim',
      nameSecondary: 'خالد تميم',
      primaryIsArabic: false,
      tagline: 'I build websites and systems that bring clients',
      ghost: 'KHALED',
      meta: 'Founder of WebINOO · 2024 - now',
      scroll: 'Scroll',
      portraitAlt: 'Khaled Tamim - night portrait',
    },
    marquee: ['Fast websites', 'Visibility in search', 'Systems that save time', 'Business development', 'Real enquiries'],
    about: {
      label: 'About',
      lead: 'I understand the business first, then build the right solution.',
      leadHighlight: 'build the right solution',
      p1: 'Founder of Webinoo, working in business development. I help company owners build a digital presence that brings real enquiries, not just a website that exists without a result.',
      p2: 'I started freelancing in 2024, and since then my work has centred on company and office owners: I understand the business first, then build the right solution; a fast site, visibility in search engines, and tools that save the team time.',
      facts: [
        { k: 'Role', v: 'Founder of Webinoo · business development' },
        { k: 'Market', v: 'Clients in the Gulf' },
        { k: 'Started', v: 'Freelance, 2024' },
      ],
    },
    pin: {
      label: 'Approach',
      steps: [
        {
          num: '01',
          title: 'Understand the business',
          text: 'I read the business, the customer and the competitor before any design.',
        },
        {
          num: '02',
          title: 'Build the solution',
          text: 'A site or a system that serves a clear goal, fast and working on mobile.',
        },
        {
          num: '03',
          title: 'Show it in search',
          text: 'Clean structure, pages that get indexed, and visibility in search results and AI answers.',
        },
        {
          num: '04',
          title: 'Follow the result',
          text: 'I read the numbers and adjust, so the work does not stop at delivery.',
        },
      ],
    },
    street: {
      quote: 'I work with clients in the Gulf, and I prefer work that leaves a clear mark:',
      sub: 'Growth in the business, time saved, or more enquiries.',
    },
    cta: {
      label: 'Contact',
      title: 'Does your company need a digital presence that works?',
      primary: { label: 'Get in touch', href: 'mailto:info@webinoo.online', arrow: '→' },
      secondary: { label: 'webinOO website', href: 'https://webinoo.online/' },
      note: 'Founder of Webinoo · since 2024',
    },
    foot: {
      copy: '© 2026 Khaled Tamim',
      linkLabel: 'webinOO',
      linkHref: 'https://webinoo.online/',
    },
  },
};

export const khaledLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/khaled_tamim_1k' },
  { label: 'Threads', href: 'https://www.threads.net/@khaled_tamim_1k' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/khaled-tamim-05530037b' },
  { label: 'GitHub', href: 'https://github.com/khaled-tamim-1st' },
  { label: 'X (Twitter)', href: 'https://x.com/khaled_tamim_1k' },
  { label: 'Facebook', href: 'https://www.facebook.com/khaled.ahmed.973188' },
  { label: 'Mostaql', href: 'https://mostaql.com/u/khaled_tamim_1' },
];

export const khaledWhatsApp = {
  number: '201559646676',
  phone: '+20 155 964 6676',
  message: {
    ar: 'أهلاً خالد، وصلت لصفحتك الشخصية وعايز أتكلم معاك.',
    en: 'Hi Khaled, I found your profile page and would like to talk.',
  },
};

export const khaledSameAs = [
  ...khaledLinks.map((l) => l.href),
  'https://dev.to/khaledtamim',
  'https://hashnode.com/@khaledtamim',
  'https://www.producthunt.com/@khaledtamim',
  'https://stackoverflow.com/users/33364602/khaled-tamim',
  'https://codepen.io/khaledtamim',
  'https://www.quora.com/profile/Khaled-Tamim-9',
  'https://www.crunchbase.com/person/khaled-tamim-2474',
  'https://www.upwork.com/freelancers/~015c31b76f4c00d2fa',
  'https://gravatar.com/serenenacho1b24144853',
];
