/**
 * AAKRITI 2K27 — Important Dates & Schedule Issues
 * Replace placeholder dates/times once the official schedule is finalized.
 */

export interface ScheduleIssue {
  id: string;
  issueLabel: string;
  title: string;
  dateDisplay: string;
  timeRange: string;
  accent: 'red' | 'blue' | 'yellow' | 'cream';
  summary: string;
  highlights: string[];
  isPlaceholderNote: string;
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
    isPlaceholderNote: 'Month & timings configurable in src/data/dates.ts',
  },
  {
    id: 'tech-special',
    issueLabel: 'TECH SPECIAL',
    title: 'Technical Events',
    dateDisplay: '[TECH DATE PLACEHOLDER]',
    timeRange: '10:00 AM – 05:00 PM',
    accent: 'blue',
    summary:
      'Dedicated technical track featuring coding challenges, robotics exhibitions, project expos, and hands-on engineering workshops.',
    highlights: [
      'Hackathon & Algorithm Showdown',
      'Robotics & Prototype Expo',
      'Departmental Paper Presentations',
    ],
    isPlaceholderNote: 'Configure official technical schedule here',
  },
  {
    id: 'day-one',
    issueLabel: 'DAY ONE',
    title: 'Day 1 Activities',
    dateDisplay: '27 JAN 2027',
    timeRange: '09:00 AM – 07:30 PM',
    accent: 'yellow',
    summary:
      'Opening chapter packed with inaugural ceremonies, preliminary rounds, gaming qualifiers, workshops, and evening performances.',
    highlights: [
      '09:00 AM — Registration & Welcome Deck',
      '11:00 AM — Technical & Gaming Qualifiers',
      '05:30 PM — Cultural Night Opening Act',
    ],
    isPlaceholderNote: 'Exact Day 1 time slots to be updated',
  },
  {
    id: 'day-two',
    issueLabel: 'DAY TWO',
    title: 'Day 2 Activities',
    dateDisplay: '28 JAN 2027',
    timeRange: '09:30 AM – 08:30 PM',
    accent: 'cream',
    summary:
      'The climax issue featuring championship finals, award ceremonies, celebrity/special attractions, and the grand closing finale.',
    highlights: [
      '10:00 AM — Championship Finals & Jury Review',
      '04:00 PM — Valedictory & Awards',
      '06:30 PM — Grand Finale Stage Show',
    ],
    isPlaceholderNote: 'Exact Day 2 time slots to be updated',
  },
];
