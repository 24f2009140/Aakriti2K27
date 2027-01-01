import { assets } from '../config/assets';
import { hackathonConfig } from '../config/hackathonConfig';
import type { FestivalDay } from './dates';

export interface FestEventItem {
  id: string;
  name: string;
  description: string;
  schedule: {
    days: FestivalDay[];
    start?: `${number}:${number}`;
    durationMinutes?: number;
  };
  venue: string;
  registration: string;
  registrationLink?: { href: string; label: string };
  coordinators: string;
}

export type EventSectionType = 'tech' | 'fest';

export interface EventChapter {
  id: string;
  chapterCode: string;
  section: EventSectionType;
  title: string;
  tagline: string;
  accent: 'red' | 'blue' | 'yellow';
  image: string;
  imageAlt: string;
  summary: string;
  events: FestEventItem[];
}

export const eventChapters: EventChapter[] = [
  {
    id: 'technical',
    chapterCode: 'CHAPTER 01',
    section: 'tech',
    title: 'Technical Events',
    tagline: 'Code. Build. Innovate.',
    accent: 'blue',
    image: assets.events.technical,
    imageAlt: 'University students collaborating on hardware and laptops during a technical event',
    summary:
      'High-stakes coding sprints, circuit challenges, robotics arenas, and engineering exhibitions built for creators and problem solvers.',
    events: [
      {
        id: 'tech-hackathon',
        name: '24H Build Sprint (Sample)',
        description:
          'Collaborative software and hardware prototyping challenge judged on originality, execution, and campus impact.',
        schedule: { days: [1], start: '10:00', durationMinutes: 24 * 60 },
        venue: 'Main Innovation Block — Hall A (Placeholder)',
        registration: 'Team of 2–4 • Fee details to be announced',
        registrationLink: { href: hackathonConfig.routePath, label: 'Hackathon registration' },
        coordinators: 'Tech Lead Name • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'tech-robo-arena',
        name: 'Robo Arena Showcase (Sample)',
        description:
          'Autonomous and manually controlled bots navigate precision obstacle courses in head-to-head knockout rounds.',
        schedule: { days: [1], start: '14:00' },
        venue: 'Central Courtyard Arena (Placeholder)',
        registration: 'Team of 2–3 • Registration opens soon',
        coordinators: 'Robotics Coordinator • +91 00000 00000 (Placeholder)',
      },
    ],
  },
  {
    id: 'theater-room',
    chapterCode: 'FEST 01',
    section: 'fest',
    title: 'Theater Room',
    tagline: 'Lights Down. Screen On.',
    accent: 'blue',
    image: assets.events.theaterRoom,
    imageAlt: 'Private cinema theater room with large projection screen and blue ambient ceiling lighting',
    summary:
      'Step into an immersive mini-cinema experience featuring curated screenings, thrilling fan favorites, and surround-sound movie sessions.',
    events: [
      {
        id: 'fest-theater-screening',
        name: 'Theater Room Screening (Sample)',
        description:
          'Curated movie and short-film screenings inside a darkened theater room with full audio-visual immersion.',
        schedule: { days: [1, 2] },
        venue: 'Theater Room (Placeholder)',
        registration: 'Limited seating • Pass details TBA',
        coordinators: 'Event Coordinator • +91 00000 00000 (Placeholder)',
      },
    ],
  },
  {
    id: 'gaming',
    chapterCode: 'CHAPTER 03',
    section: 'tech',
    title: 'Gaming',
    tagline: 'Queue Up. Lock In.',
    accent: 'yellow',
    image: assets.events.gaming,
    imageAlt: 'Students competing at glowing PC rigs inside a collegiate esports arena',
    summary:
      'Tactical squad tournaments, console duels, and live-cast esports finals inside a high-voltage LAN arena.',
    events: [
      {
        id: 'game-tactical-lan',
        name: 'Squad Tactical LAN (Sample)',
        description:
          'Double-elimination PC tournament with live spectator screens and shoutcasted grand finals.',
        schedule: { days: [1, 2], start: '11:00' },
        venue: 'Seminar Hall C — LAN Zone (Placeholder)',
        registration: '5-Player Squad • BYOG / Rig specs TBA',
        coordinators: 'Esports Lead • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'game-console-cup',
        name: 'Console Knockout Cup (Sample)',
        description:
          'Fast-paced 1v1 sports and fighting game brackets open to casual and competitive players.',
        schedule: { days: [2], start: '11:30' },
        venue: 'Student Activity Lounge (Placeholder)',
        registration: 'Individual Entry • On-spot slots subject to availability',
        coordinators: 'Gaming Coordinator • +91 00000 00000 (Placeholder)',
      },
    ],
  },
  {
    id: 'workshops',
    chapterCode: 'CHAPTER 04',
    section: 'tech',
    title: 'Workshops',
    tagline: 'Learn By Doing.',
    accent: 'blue',
    image: assets.events.workshops,
    imageAlt: 'Instructor guiding students in a hands-on engineering and 3D printing workshop',
    summary:
      'Practical mentor-led sessions bridging industry tools, creative design, AI workflows, and rapid hardware fabrication.',
    events: [
      {
        id: 'ws-ai-studio',
        name: 'Applied AI & Prototyping Lab (Sample)',
        description:
          'Hands-on session exploring modern generative tools, deployment workflows, and practical student projects.',
        schedule: { days: [1], start: '11:00' },
        venue: 'Computer Center 2 (Placeholder)',
        registration: 'Individual • Certificate of participation included',
        coordinators: 'Workshop Lead • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'ws-fab-lab',
        name: '3D Fabrication & IoT Clinic (Sample)',
        description:
          'Guided walkthrough from CAD concept to printed enclosure and sensor-driven microcontroller demo.',
        schedule: { days: [2], start: '10:30' },
        venue: 'Maker Lab Wing (Placeholder)',
        registration: 'Limited seats • Pre-registration required',
        coordinators: 'Lab Coordinator • +91 00000 00000 (Placeholder)',
      },
    ],
  },
  {
    id: 'free-fire-showdown',
    chapterCode: 'FEST 02',
    section: 'fest',
    title: 'Free Fire Showdown',
    tagline: 'Drop In. Squad Up. Booyah.',
    accent: 'red',
    image: assets.events.freeFireShowdown,
    imageAlt: 'Action-packed Free Fire squad artwork with masked characters in vibrant colors',
    summary:
      'High-intensity mobile battle royale tournament where squads drop in, strategize, and fight for the ultimate Booyah title.',
    events: [
      {
        id: 'fest-freefire-tourney',
        name: 'Free Fire Squad Showdown (Sample)',
        description:
          'Knockout custom-room matches and grand finals played across classic battle royale and clash squad rounds.',
        schedule: { days: [1, 2] },
        venue: 'Gaming Arena / Seminar Hall (Placeholder)',
        registration: '4-Player Squad • Entry rules TBA',
        coordinators: 'Esports Coordinator • +91 00000 00000 (Placeholder)',
      },
    ],
  },
  {
    id: 'blindfold-bash',
    chapterCode: 'FEST 03',
    section: 'fest',
    title: 'Blindfold Bash',
    tagline: 'Swing Wild. Dodge Fast.',
    accent: 'yellow',
    image: assets.events.blindfoldBash,
    imageAlt: 'Blindfolded college student playfully swinging a soft bat while laughing students run and dodge around',
    summary:
      'Pure campus chaos and laughter — one blindfolded player tries to tag everyone running and dodging inside the arena circle before the clock runs out.',
    events: [
      {
        id: 'fest-blindfold-bash',
        name: 'Blindfold Bash Arena (Sample)',
        description:
          'Timed circle showdown where blindfolded contestants track footsteps and dodge-runners using a soft foam bat.',
        schedule: { days: [1, 2] },
        venue: 'Central Open Lawn (Placeholder)',
        registration: 'Individual / On-spot entry • Rules TBA',
        coordinators: 'Fun Events Coordinator • +91 00000 00000 (Placeholder)',
      },
    ],
  },
];
