/**
 * AAKRITI 2K27 — Central Site Configuration
 * Update dates, tagline, host details, and contact placeholders here.
 */

export const siteConfig = {
  festName: 'AAKRITI',
  festYear: '2K27',
  fullTitle: 'AAKRITI 2K27',
  subtitle: '',
  hostName: 'JNTUH',
  hostFullName: 'JNTUH University College of Engineering Manthani',
  presentsLabel: 'JNTUH Presents',
  issueBadge: 'ISSUE #27 // 2027 EDITION',
  editionStamp: 'VOL. 27',

  /**
   * Configurable Fest Dates
   * Replace the placeholder month and ISO date once official dates are announced.
   */
  dates: {
    daysDisplay: '27–28',
    monthPlaceholder: 'JAN',
    yearDisplay: '2027',
    fullRangeLabel: '27–28 JAN 2027',
    // Target date used by the live countdown timer (January 27, 2027 — 12:00 AM midnight IST).
    countdownTargetIso: '2027-01-27T00:00:00+05:30',
    dateStatusNote: 'January 27–28, 2027 • Detailed session timings configurable',
  },

  taglinePlaceholder:
    'Two days of technology, culture, sound, and student spirit.',

  intro: {
    durationMs: 5000,
    sessionStorageKey: 'aakriti_2k27_intro_seen',
    kicker: 'PREVIOUSLY AT AAKRITI',
    revealSubtitle: 'A New Issue Begins',
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Events', href: '#events' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Coordinators', href: '#coordinators' },
    { label: 'Contact', href: '#contact' },
  ],

  contact: {
    email: 'aakriti2k27@proton.me',
    phone: '+91 63023 33436',
    venue: 'JNTUH University College of Engineering Manthani, Telangana',
    officeNote: 'Official fest helpdesk contact.',
    socials: [
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/aakriti2k27',
        handle: '@aakriti2k27',
      },
    ],
  },
} as const;
