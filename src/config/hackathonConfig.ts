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
   * Set to `null` while the hackathon date is TBD.
   */
  countdownTargetIso: null as string | null,
  countdownLabel: 'HACKATHON DATE // TBD',
  countdownTbdNote: 'DATE TO BE ANNOUNCED',
  countdownExpiredLabel: 'HACKATHON CLOCK REACHED ZERO — CHECK DESK FOR STATUS',

  academicYears: [
    '1st Year',
    '2nd Year',
    '3rd Year',
    '4th Year',
    'Postgraduate / Other',
  ] as const,
} as const;
