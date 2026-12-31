/**
 * AAKRITI 2K27 — Hackathon Registration Configuration
 *
 * Centralize hackathon route, countdown target, and form options here.
 * Do NOT scatter hardcoded hackathon dates elsewhere in the codebase.
 */

export const hackathonConfig = {
  routePath: '/hackathon/register',
  navLabel: 'HACKATHON',
  title: 'Hackathon Registration',
  eventCode: 'AK27 // HACKATHON',
  registrationPrefix: 'AK27-HACK',

  /**
   * Countdown Target Date (ISO 8601 with timezone offset).
   * Currently aligned to AAKRITI 2K27 Day 1 midnight IST (configured in siteConfig).
   * Replace with the exact hackathon start/deadline timestamp when announced.
   */
  countdownTargetIso: '2027-01-27T00:00:00+05:30',
  countdownLabel: 'HACKATHON BEGINS IN // 27 JAN 2027 (IST)',
  countdownExpiredLabel: 'HACKATHON CLOCK REACHED ZERO — CHECK DESK FOR STATUS',

  academicYears: [
    '1st Year',
    '2nd Year',
    '3rd Year',
    '4th Year',
    'Postgraduate / Other',
  ] as const,
} as const;
