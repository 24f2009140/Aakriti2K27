/**
 * AAKRITI 2K27 — Central Asset Registry
 *
 * All temporary photographs, logos, hero visuals, event chapter covers,
 * and coordinator portraits are registered in this single file.
 *
 * To swap in official assets later:
 * 1. Place the new files inside `public/images/<category>/`.
 * 2. Update the corresponding path below — zero UI changes needed.
 */

export const assets = {
  logos: {
    /** Official AAKRITI 2K27 logo */
    aakriti: '/images/logos/aakriti-logo.png',
    /** Official JNTUH emblem (white background) */
    jntuh: '/images/logos/jntuh-logo-white.png',
  },

  hero: {
    /** Main cover stage visual (local generated asset) */
    coverBackdrop: '/images/hero/cover-bg.jpg',
    coverAlt:
      'Dramatic night concert stage at a college festival illuminated by red, electric blue, and yellow spotlights',
  },

  /**
   * 10 sequential archive photographs used ONLY in the 5-second cinematic intro.
   * Preloaded by ComicIntro. Every panel uses a unique photograph.
   */
  archive: [
    {
      id: 'archive-01',
      src: '/images/hero/cover-bg.jpg',
      alt: 'Packed college festival night stage illuminated by spotlights',
      label: '01 // MAIN STAGE',
    },
    {
      id: 'archive-02',
      src: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1100&q=78&auto=format&fit=crop',
      alt: 'Live university stage crowd cheering during a previous fest night',
      label: '02 // THE CROWD',
    },
    {
      id: 'archive-03',
      src: '/images/events/technical.jpg',
      alt: 'University engineering students building robotics prototypes',
      label: '03 // TECH ARENA',
    },
    {
      id: 'archive-04',
      src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1100&q=78&auto=format&fit=crop',
      alt: 'Vibrant confetti and stage lighting during campus festival celebration',
      label: '04 // NIGHT LIGHTS',
    },
    {
      id: 'archive-05',
      src: '/images/events/cultural.jpg',
      alt: 'Vocalist and guitarist performing under crimson and electric blue spotlights',
      label: '05 // SOUNDWAVE',
    },
    {
      id: 'archive-06',
      src: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1100&q=78&auto=format&fit=crop',
      alt: 'College students gathered in an auditorium during keynote and fest talks',
      label: '06 // AUDITORIUM',
    },
    {
      id: 'archive-07',
      src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1100&q=78&auto=format&fit=crop',
      alt: 'Students competing in a collegiate esports LAN tournament',
      label: '07 // ESPORTS',
    },
    {
      id: 'archive-08',
      src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1100&q=78&auto=format&fit=crop',
      alt: 'Evening campus exhibition hall filled with festival attendees',
      label: '08 // EXHIBITION',
    },
    {
      id: 'archive-09',
      src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1100&q=78&auto=format&fit=crop',
      alt: 'Grand festival concert stage glowing with spotlights and cheering audience',
      label: '09 // FINALE',
    },
    {
      id: 'archive-10',
      src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1100&q=78&auto=format&fit=crop',
      alt: 'Keynote speaker on a dramatic college fest auditorium stage',
      label: '10 // SPOTLIGHT',
    },
  ],

  /**
   * Event chapter artwork — distinct photograph per category.
   */
  events: {
    technical: '/images/events/technical.jpg',
    cultural: '/images/events/cultural.jpg',
    theaterRoom: '/images/events/theater-room.jpg',
    freeFireShowdown: '/images/events/free-fire-showdown.jpg',
    blindfoldBash: '/images/events/blindfold-bash.jpg',
    gaming:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900&q=80&auto=format&fit=crop',
    workshops:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=80&auto=format&fit=crop',
    competitions:
      'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900&q=80&auto=format&fit=crop',
    special:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=900&q=80&auto=format&fit=crop',
  },

  /**
   * Coordinator head-and-chest portraits (5 faculty + 16 students).
   * Replace with official studio head-and-chest photographs later.
   */
  coordinators: {
    // Faculty (5)
    facultyPrincipal:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=680&q=80&auto=format&fit=crop&crop=faces,top',
    facultyVicePrincipal: '/images/coordinators/faculty-vice-principal.jpg',
    facultyStaff:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=680&q=80&auto=format&fit=crop&crop=faces,top',
    facultyTechAdvisor:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=680&q=80&auto=format&fit=crop&crop=faces,top',
    facultyCulturalAdvisor:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=680&q=80&auto=format&fit=crop&crop=faces,top',

    // Students (16 unique portraits)
    student01: '/images/coordinators/student-1.jpg',
    student02: '/images/coordinators/student-2.jpg',
    student03:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student04:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student05:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student06:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student07:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student08:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student09:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student10:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student11:
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student12:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student13:
      'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student14:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student15:
      'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=640&q=80&auto=format&fit=crop&crop=faces,top',
    student16:
      'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=640&q=80&auto=format&fit=crop&crop=faces,top',
  },

  /** Graceful local fallback if a temporary remote image cannot be reached. */
  fallbacks: {
    landscape: '/images/hero/cover-bg.jpg',
    portrait: '/images/coordinators/student-1.jpg',
  },
} as const;
