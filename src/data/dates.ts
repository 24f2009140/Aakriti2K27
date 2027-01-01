/**
 * AAKRITI 2K27 — Important Dates & Schedule Issues
 * Replace placeholder dates/times once the official schedule is finalized.
 */

export const festivalDays = [
  { id: 1, dateLabel: '27 JAN 2027' },
  { id: 2, dateLabel: '28 JAN 2027' },
] as const;

export type FestivalDay = (typeof festivalDays)[number]['id'];

export interface ScheduleIssue {
  id: string;
  day?: FestivalDay;
  issueLabel: string;
  title: string;
  dateDisplay: string;
  timeRange: string;
  accent: 'red' | 'blue' | 'yellow' | 'cream';
  summary: string;
  highlights: string[];
}

export const scheduleIssues: ScheduleIssue[] = [
  {
    id: 'main-fest',
    issueLabel: 'ISSUE 01',
    title: 'Main Fest Days',
    dateDisplay: '27–28 JAN 2027',
    timeRange: '09:00 AM – 08:30 PM',
    accent: 'red',
    summary:
      'The flagship two-day celebration bringing together technical showcases, cultural nights, stage finals, and campus attractions.',
    highlights: [
      'Inaugural Ceremony & Opening Keynote',
      'Flagship Competitions & Live Finals',
      'Grand Evening Cultural Showcase',
    ],
  },
  {
    id: 'tech-special',
    issueLabel: 'TECH SPECIAL',
    title: 'Technical Events',
    dateDisplay: 'Date TBA',
    timeRange: '10:00 AM – 05:00 PM',
    accent: 'blue',
    summary:
      'Dedicated technical track featuring coding challenges, robotics exhibitions, project expos, and hands-on engineering workshops.',
    highlights: [
      'Hackathon & Algorithm Showdown',
      'Robotics & Prototype Expo',
      'Departmental Paper Presentations',
    ],
  },
  {
    id: 'day-one',
    day: 1,
    issueLabel: 'DAY ONE',
    title: 'Day 1 Activities',
    dateDisplay: festivalDays[0].dateLabel,
    timeRange: '09:00 AM – 07:30 PM',
    accent: 'yellow',
    summary:
      'Opening chapter packed with inaugural ceremonies, preliminary rounds, gaming qualifiers, workshops, and evening performances.',
    highlights: [
      '09:00 AM — Registration & Welcome Deck',
      '11:00 AM — Technical & Gaming Qualifiers',
      '05:30 PM — Cultural Night Opening Act',
    ],
  },
  {
    id: 'day-two',
    day: 2,
    issueLabel: 'DAY TWO',
    title: 'Day 2 Activities',
    dateDisplay: festivalDays[1].dateLabel,
    timeRange: '09:30 AM – 08:30 PM',
    accent: 'cream',
    summary:
      'The climax issue featuring championship finals, award ceremonies, celebrity/special attractions, and the grand closing finale.',
    highlights: [
      '10:00 AM — Championship Finals & Jury Review',
      '04:00 PM — Valedictory & Awards',
      '06:30 PM — Grand Finale Stage Show',
    ],
  },
];
