import { assets } from '../config/assets';

export type CoordinatorCategory = 'faculty' | 'student';

/**
 * Configurable committee groups — add or rename freely.
 * UI filter tabs and section groupings are generated directly from these arrays.
 */
export const FACULTY_GROUPS = [
  'Primary Leadership',
  'Faculty Coordinators',
] as const;

export const STUDENT_GROUPS = [
  'Student Conveners',
  'General Coordinators',
  'Technical Team',
  'Cultural Team',
  'Public Relations & Media',
  'Hospitality & Logistics',
] as const;

export type FacultyGroup = (typeof FACULTY_GROUPS)[number];
export type StudentGroup = (typeof STUDENT_GROUPS)[number];

export interface CoordinatorProfile {
  id: string;
  name: string;
  designation: string;
  category: CoordinatorCategory;
  group: string;
  department: string;
  yearOrRole?: string;
  image: string;
  description: string;
  contact: string;
  dossierCode: string;
  additionalInfo?: string;
}

/**
 * Scalable Coordinator Directory Data
 * -----------------------------------
 * To add a new coordinator: simply append a new object below.
 * - `category: 'faculty'` renders in the side-by-side editorial dossier layout.
 * - `category: 'student'` renders in the portrait-first responsive card grid.
 * - Zero component edits required.
 */
export const coordinators: CoordinatorProfile[] = [
  // =========================================================================
  // PRIMARY LEADERSHIP (3) — Side-by-Side Dossier, Always Visible Immediately
  // =========================================================================
  {
    id: 'fac-principal',
    name: '[Principal Name Placeholder]',
    designation: 'Principal & Chief Patron',
    category: 'faculty',
    group: 'Primary Leadership',
    department: 'Office of the Principal, JNTUH',
    image: assets.coordinators.facultyPrincipal,
    description:
      'Guiding the academic vision and institutional patronage behind AAKRITI 2K27. Replace with the official principal biography and fest message.',
    contact: 'principal.placeholder@jntuh.ac.in',
    dossierCode: 'DOSSIER F-01',
    additionalInfo: 'Primary Leadership • Patronage & Strategic Oversight',
  },
  {
    id: 'fac-vice-principal',
    name: '[Vice Principal Name Placeholder]',
    designation: 'Vice Principal & Patron',
    category: 'faculty',
    group: 'Primary Leadership',
    department: 'Academic Administration, JNTUH',
    image: assets.coordinators.facultyVicePrincipal,
    description:
      'Overseeing campus coordination, faculty mentorship, and cross-departmental readiness for the two-day festival. Replace with official profile details.',
    contact: 'vp.placeholder@jntuh.ac.in',
    dossierCode: 'DOSSIER F-02',
    additionalInfo: 'Primary Leadership • Operations & Campus Support',
  },
  {
    id: 'fac-staff-coord',
    name: '[Staff Coordinator Name Placeholder]',
    designation: 'Chief Faculty Coordinator',
    category: 'faculty',
    group: 'Primary Leadership',
    department: 'Department of [Dept Placeholder], JNTUH',
    image: assets.coordinators.facultyStaff,
    description:
      'Primary faculty mentor to the student organizing committees, overseeing approvals, event governance, schedules, and inter-college outreach.',
    contact: 'coordinator.placeholder@jntuh.ac.in • +91 00000 00001',
    dossierCode: 'DOSSIER F-03',
    additionalInfo: 'Primary Leadership • Student & Event Governance',
  },

  // =========================================================================
  // ADDITIONAL FACULTY COORDINATORS (2) — Side-by-Side Dossier, Collapsible
  // =========================================================================
  {
    id: 'fac-tech-advisor',
    name: '[Faculty Tech Advisor Name]',
    designation: 'Faculty Advisor — Technical Track',
    category: 'faculty',
    group: 'Faculty Coordinators',
    department: 'Computer Science & Engineering, JNTUH',
    image: assets.coordinators.facultyTechAdvisor,
    description:
      'Supervising hackathons, robotics exhibitions, project expos, and industry-partnered workshops across all technical chapters.',
    contact: 'tech.faculty@jntuh.ac.in • +91 00000 00002',
    dossierCode: 'DOSSIER F-04',
    additionalInfo: 'Faculty Committee • Labs, Equipment & Jury Panel',
  },
  {
    id: 'fac-cult-advisor',
    name: '[Faculty Cultural Advisor Name]',
    designation: 'Faculty Advisor — Cultural Track',
    category: 'faculty',
    group: 'Faculty Coordinators',
    department: 'Humanities & Student Affairs, JNTUH',
    image: assets.coordinators.facultyCulturalAdvisor,
    description:
      'Mentoring main-stage programming, cultural judging panels, campus hospitality standards, and student safety protocols.',
    contact: 'cultural.faculty@jntuh.ac.in • +91 00000 00003',
    dossierCode: 'DOSSIER F-05',
    additionalInfo: 'Faculty Committee • Stage, Culture & Student Welfare',
  },

  // =========================================================================
  // STUDENT COORDINATORS (16) — Portrait-First Grid, Filterable & Searchable
  // =========================================================================

  // Student Conveners (2)
  {
    id: 'stu-convener-01',
    name: '[Aarav Reddy — Sample]',
    designation: 'Student Convener',
    category: 'student',
    group: 'Student Conveners',
    department: 'CSE',
    yearOrRole: 'Final Year',
    image: assets.coordinators.student01,
    description: 'Leading overall fest execution, committee sync, and official representation.',
    contact: '+91 00000 00101',
    dossierCode: 'UNIT S-01',
  },
  {
    id: 'stu-convener-02',
    name: '[Ananya Rao — Sample]',
    designation: 'Co-Convener',
    category: 'student',
    group: 'Student Conveners',
    department: 'ECE',
    yearOrRole: 'Final Year',
    image: assets.coordinators.student02,
    description: 'Driving cross-team milestones, approvals, and stage-day readiness across venues.',
    contact: '+91 00000 00102',
    dossierCode: 'UNIT S-02',
  },

  // General Coordinators (3)
  {
    id: 'stu-gen-01',
    name: '[Rohan Varma — Sample]',
    designation: 'General Coordinator',
    category: 'student',
    group: 'General Coordinators',
    department: 'MECH',
    yearOrRole: 'Final Year',
    image: assets.coordinators.student03,
    description: 'Overseeing registration flow, campus scheduling, and helpdesk operations.',
    contact: '+91 00000 00103',
    dossierCode: 'UNIT S-03',
  },
  {
    id: 'stu-gen-02',
    name: '[Meera Nair — Sample]',
    designation: 'General Coordinator',
    category: 'student',
    group: 'General Coordinators',
    department: 'IT',
    yearOrRole: 'Final Year',
    image: assets.coordinators.student04,
    description: 'Managing inter-college communications, participant kits, and desk volunteers.',
    contact: '+91 00000 00104',
    dossierCode: 'UNIT S-04',
  },
  {
    id: 'stu-gen-03',
    name: '[Karthikeya K — Sample]',
    designation: 'Operations Lead',
    category: 'student',
    group: 'General Coordinators',
    department: 'EEE',
    yearOrRole: 'Third Year',
    image: assets.coordinators.student05,
    description: 'Coordinating ground signage, crowd flow, and venue turnaround checklists.',
    contact: '+91 00000 00105',
    dossierCode: 'UNIT S-05',
  },

  // Technical Team (3)
  {
    id: 'stu-tech-01',
    name: '[Sneha Patel — Sample]',
    designation: 'Technical Head',
    category: 'student',
    group: 'Technical Team',
    department: 'CSE',
    yearOrRole: 'Final Year',
    image: assets.coordinators.student06,
    description: 'Curating hackathons, coding sprints, and technical jury coordination.',
    contact: '+91 00000 00106',
    dossierCode: 'UNIT S-06',
  },
  {
    id: 'stu-tech-02',
    name: '[Vikram Deshmukh — Sample]',
    designation: 'Robotics & Hardware Lead',
    category: 'student',
    group: 'Technical Team',
    department: 'ECE',
    yearOrRole: 'Third Year',
    image: assets.coordinators.student07,
    description: 'Managing robo-arena tracks, prototype expos, and maker lab workshops.',
    contact: '+91 00000 00107',
    dossierCode: 'UNIT S-07',
  },
  {
    id: 'stu-tech-03',
    name: '[Divya Sharma — Sample]',
    designation: 'Esports & LAN Coordinator',
    category: 'student',
    group: 'Technical Team',
    department: 'CSE-AI',
    yearOrRole: 'Third Year',
    image: assets.coordinators.student08,
    description: 'Running squad gaming brackets, casting setups, and server checks.',
    contact: '+91 00000 00108',
    dossierCode: 'UNIT S-08',
  },

  // Cultural Team (3)
  {
    id: 'stu-cult-01',
    name: '[Siddharth Menon — Sample]',
    designation: 'Cultural Head',
    category: 'student',
    group: 'Cultural Team',
    department: 'CIVIL',
    yearOrRole: 'Final Year',
    image: assets.coordinators.student09,
    description: 'Directing main-stage lineups, sound checks, and closing-night flow.',
    contact: '+91 00000 00109',
    dossierCode: 'UNIT S-09',
  },
  {
    id: 'stu-cult-02',
    name: '[Neha Kulkarni — Sample]',
    designation: 'Music & Band Coordinator',
    category: 'student',
    group: 'Cultural Team',
    department: 'IT',
    yearOrRole: 'Third Year',
    image: assets.coordinators.student10,
    description: 'Handling auditions, stage plots, and acoustic readiness for live bands.',
    contact: '+91 00000 00110',
    dossierCode: 'UNIT S-10',
  },
  {
    id: 'stu-cult-03',
    name: '[Arjun Choudhary — Sample]',
    designation: 'Dance & Theatre Lead',
    category: 'student',
    group: 'Cultural Team',
    department: 'MECH',
    yearOrRole: 'Third Year',
    image: assets.coordinators.student11,
    description: 'Coordinating choreography slots, rehearsal schedules, and audio cues.',
    contact: '+91 00000 00111',
    dossierCode: 'UNIT S-11',
  },

  // Public Relations & Media (3)
  {
    id: 'stu-pr-01',
    name: '[Priya Subramanian — Sample]',
    designation: 'PR & Outreach Head',
    category: 'student',
    group: 'Public Relations & Media',
    department: 'CSE',
    yearOrRole: 'Final Year',
    image: assets.coordinators.student12,
    description: 'Leading campus promotions, sponsor relations, and guest invitations.',
    contact: '+91 00000 00112',
    dossierCode: 'UNIT S-12',
  },
  {
    id: 'stu-pr-02',
    name: '[Kabir Joshi — Sample]',
    designation: 'Design & Comic Art Lead',
    category: 'student',
    group: 'Public Relations & Media',
    department: 'ECE',
    yearOrRole: 'Third Year',
    image: assets.coordinators.student13,
    description: 'Crafting posters, stage visuals, comic-alley installations, and brand assets.',
    contact: '+91 00000 00113',
    dossierCode: 'UNIT S-13',
  },
  {
    id: 'stu-pr-03',
    name: '[Riya Banerjee — Sample]',
    designation: 'Media & Photography Lead',
    category: 'student',
    group: 'Public Relations & Media',
    department: 'CHEM',
    yearOrRole: 'Third Year',
    image: assets.coordinators.student14,
    description: 'Directing photo coverage, aftermovie reels, and live social updates.',
    contact: '+91 00000 00114',
    dossierCode: 'UNIT S-14',
  },

  // Hospitality & Logistics (2)
  {
    id: 'stu-hosp-01',
    name: '[Manav Gupta — Sample]',
    designation: 'Hospitality Head',
    category: 'student',
    group: 'Hospitality & Logistics',
    department: 'CIVIL',
    yearOrRole: 'Final Year',
    image: assets.coordinators.student15,
    description: 'Managing guest reception, accommodation support, and helpdesk assistance.',
    contact: '+91 00000 00115',
    dossierCode: 'UNIT S-15',
  },
  {
    id: 'stu-hosp-02',
    name: '[Tanvi Iyer — Sample]',
    designation: 'Logistics & Stage Support',
    category: 'student',
    group: 'Hospitality & Logistics',
    department: 'EEE',
    yearOrRole: 'Second Year',
    image: assets.coordinators.student16,
    description: 'Coordinating inventory, backstage props, power distribution, and supplies.',
    contact: '+91 00000 00116',
    dossierCode: 'UNIT S-16',
  },
];
