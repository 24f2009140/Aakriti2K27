import { assets } from '../config/assets';

export interface FestEventItem {
  id: string;
  name: string;
  description: string;
  dateTime: string;
  venue: string;
  registration: string;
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
        dateTime: '27 JAN 2027 • 10:00 AM (Placeholder)',
        venue: 'Main Innovation Block — Hall A (Placeholder)',
        registration: 'Team of 2–4 • Fee & form link to be announced',
        coordinators: 'Tech Lead Name • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'tech-robo-arena',
        name: 'Robo Arena Showcase (Sample)',
        description:
          'Autonomous and manually controlled bots navigate precision obstacle courses in head-to-head knockout rounds.',
        dateTime: '27 JAN 2027 • 02:00 PM (Placeholder)',
        venue: 'Central Courtyard Arena (Placeholder)',
        registration: 'Team of 2–3 • Registration opens soon',
        coordinators: 'Robotics Coordinator • +91 00000 00000 (Placeholder)',
      },
    ],
  },
  {
    id: 'cultural',
    chapterCode: 'CHAPTER 02',
    section: 'fest',
    title: 'Cultural Events',
    tagline: 'Rhythm. Stage. Energy.',
    accent: 'red',
    image: assets.events.cultural,
    imageAlt: 'Live stage vocalist and guitarist performing under vibrant spotlights',
    summary:
      'Music battles, choreography showdowns, theatrical spotlights, and expressive performances that light up the main auditorium.',
    events: [
      {
        id: 'cult-battle-bands',
        name: 'Battle of the Bands (Sample)',
        description:
          'Campus bands take the open-air stage for high-energy original and fusion live sets.',
        dateTime: '27 JAN 2027 • 05:30 PM (Placeholder)',
        venue: 'Open Air Auditorium (Placeholder)',
        registration: 'Band of 4–7 • Audition slot details TBA',
        coordinators: 'Cultural Head • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'cult-dance-off',
        name: 'Stage Dance Finale (Sample)',
        description:
          'Solo and group choreography teams compete across classical, contemporary, and street styles.',
        dateTime: '28 JAN 2027 • 04:30 PM (Placeholder)',
        venue: 'Main Fest Stage (Placeholder)',
        registration: 'Solo / Group • Audio track submission required',
        coordinators: 'Dance Coordinator • +91 00000 00000 (Placeholder)',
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
        dateTime: '27–28 JAN 2027 • 11:00 AM (Placeholder)',
        venue: 'Seminar Hall C — LAN Zone (Placeholder)',
        registration: '5-Player Squad • BYOG / Rig specs TBA',
        coordinators: 'Esports Lead • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'game-console-cup',
        name: 'Console Knockout Cup (Sample)',
        description:
          'Fast-paced 1v1 sports and fighting game brackets open to casual and competitive players.',
        dateTime: '28 JAN 2027 • 11:30 AM (Placeholder)',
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
        dateTime: '27 JAN 2027 • 11:00 AM (Placeholder)',
        venue: 'Computer Center 2 (Placeholder)',
        registration: 'Individual • Certificate of participation included',
        coordinators: 'Workshop Lead • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'ws-fab-lab',
        name: '3D Fabrication & IoT Clinic (Sample)',
        description:
          'Guided walkthrough from CAD concept to printed enclosure and sensor-driven microcontroller demo.',
        dateTime: '28 JAN 2027 • 10:30 AM (Placeholder)',
        venue: 'Maker Lab Wing (Placeholder)',
        registration: 'Limited seats • Pre-registration required',
        coordinators: 'Lab Coordinator • +91 00000 00000 (Placeholder)',
      },
    ],
  },
  {
    id: 'competitions',
    chapterCode: 'CHAPTER 05',
    section: 'fest',
    title: 'Competitions',
    tagline: 'Sharpen Your Edge.',
    accent: 'red',
    image: assets.events.competitions,
    imageAlt: 'Students competing at podiums on a lit auditorium stage during a quiz or debate',
    summary:
      'Campus-wide quiz showdowns, parliamentary debates, photography sprints, and design face-offs testing wit under pressure.',
    events: [
      {
        id: 'comp-mega-quiz',
        name: 'General & Pop-Culture Quiz (Sample)',
        description:
          'Multi-round buzzer battle covering science, cinema, comics, current affairs, and campus trivia.',
        dateTime: '27 JAN 2027 • 01:30 PM (Placeholder)',
        venue: 'Golden Jubilee Auditorium (Placeholder)',
        registration: 'Team of 2 • Open to all colleges',
        coordinators: 'Quizmaster Lead • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'comp-design-duel',
        name: 'Comic Poster Design Duel (Sample)',
        description:
          'Timed graphic-design challenge where participants craft an original comic cover from a surprise prompt.',
        dateTime: '28 JAN 2027 • 12:00 PM (Placeholder)',
        venue: 'Design Studio 1 (Placeholder)',
        registration: 'Individual • Software of choice allowed',
        coordinators: 'Design Lead • +91 00000 00000 (Placeholder)',
      },
    ],
  },
  {
    id: 'special',
    chapterCode: 'CHAPTER 06',
    section: 'fest',
    title: 'Special Attractions',
    tagline: 'The Grand Finale.',
    accent: 'yellow',
    image: assets.events.special,
    imageAlt: 'Nighttime fireworks and laser light show over a packed campus festival ground',
    summary:
      'Unforgettable headline moments including evening light shows, interactive comic-wall installations, and the closing celebration.',
    events: [
      {
        id: 'spec-closing-night',
        name: 'Finale Stage & Light Show (Sample)',
        description:
          'The culminating night of AAKRITI 2K27 featuring special guest acts, stage visuals, and celebratory finale.',
        dateTime: '28 JAN 2027 • 06:30 PM (Placeholder)',
        venue: 'Main Fest Ground (Placeholder)',
        registration: 'Open with Fest Pass • Details to be announced',
        coordinators: 'Core Fest Committee • +91 00000 00000 (Placeholder)',
      },
      {
        id: 'spec-comic-alley',
        name: 'AAKRITI Comic Alley & Photo Zone (Sample)',
        description:
          'Walk-through exhibition celebrating previous fest editions, student illustrations, and themed panel photo booths.',
        dateTime: '27–28 JAN 2027 • All Day (Placeholder)',
        venue: 'Central Walkway Arcade (Placeholder)',
        registration: 'Free entry for all registered attendees',
        coordinators: 'Media & Art Team • +91 00000 00000 (Placeholder)',
      },
    ],
  },
];
