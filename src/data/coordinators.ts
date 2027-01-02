import { assets } from '../config/assets';

export type CoordinatorCategory = 'faculty' | 'student';

/**
 * Ordered committee groups — UI sections render in this exact order.
 */
export const FACULTY_GROUPS = [
  'Primary Leadership',
  'Faculty Coordinators',
] as const;

export const STUDENT_GROUPS = [
  'Overall Co-ordinator',
  'Tech Co-ordinator',
  'Dance Co-ordinator',
  'Social Media Co-ordinator',
  'Art and Craft Co-ordinator',
  'Stalls Co-ordinator',
  'Martha Shiva Kumar',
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
  imagePosition?: string;
  description: string;
  contact: string;
  linkedinUrl?: string;
  dossierCode: string;
  additionalInfo?: string;
}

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
    contact: 'coordinator.placeholder@jntuh.ac.in',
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
    contact: 'tech.faculty@jntuh.ac.in',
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
    contact: 'cultural.faculty@jntuh.ac.in',
    dossierCode: 'DOSSIER F-05',
    additionalInfo: 'Faculty Committee • Stage, Culture & Student Welfare',
  },

  // =========================================================================
  // STUDENT COORDINATORS — Grouped by Role in Requested Order
  // =========================================================================

  // 1. Overall Co-ordinator (alphabetical by first name)
  {
    id: 'stu-thota-abhishek',
    name: 'Thota Abhishek',
    designation: 'Overall Co-ordinator',
    category: 'student',
    group: 'Overall Co-ordinator',
    department: 'Overall',
    image: '/images/coordinators/students/thota-abhishek.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://linkedin.com/in/thota-abhishek',
    dossierCode: 'OV-01',
  },
  {
    id: 'stu-khansa-umema',
    name: 'Khansa Umema',
    designation: 'Overall Co-ordinator',
    category: 'student',
    group: 'Overall Co-ordinator',
    department: 'Overall',
    image: '/images/coordinators/students/khansa-umema.jpg',
    imagePosition: '56% 30%',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/khansa-umema-219b99382',
    dossierCode: 'OV-02',
  },
  {
    id: 'stu-sai-sathwik-vangala',
    name: 'Sai Sathwik Vangala',
    designation: 'Overall Co-ordinator',
    category: 'student',
    group: 'Overall Co-ordinator',
    department: 'Overall',
    image: '/images/coordinators/students/sai-sathwik-vangala.jpg',
    imagePosition: '50% 62%',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/sai-sathwik-vangala-a16088378',
    dossierCode: 'OV-03',
  },
  {
    id: 'stu-sulekha-kumari',
    name: 'Sulekha Kumari',
    designation: 'Overall Co-ordinator',
    category: 'student',
    group: 'Overall Co-ordinator',
    department: 'Overall',
    image: '/images/coordinators/students/sulekha-kumari.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/sulekha-kumari06',
    dossierCode: 'OV-04',
  },

  // 2. Tech Co-ordinator (Anirudh, Swetha, Vaishali, Raj Chandra)
  {
    id: 'stu-vadrevu-anirudh',
    name: 'Anirudh Vadrevu',
    designation: 'Tech Co-ordinator',
    category: 'student',
    group: 'Tech Co-ordinator',
    department: 'Tech',
    image: '/images/coordinators/students/vadrevu-anirudh.jpeg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/the-anirudh-vadrevu',
    dossierCode: 'TC-01',
  },
  {
    id: 'stu-a-swetha',
    name: 'Swetha Abarla',
    designation: 'Tech Co-ordinator',
    category: 'student',
    group: 'Tech Co-ordinator',
    department: 'Tech',
    image: '/images/coordinators/students/a-swetha.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/swetha-abarla-334368390',
    dossierCode: 'TC-02',
  },
  {
    id: 'stu-vaishali-bitla',
    name: 'Vaishali Bitla',
    designation: 'Tech Co-ordinator',
    category: 'student',
    group: 'Tech Co-ordinator',
    department: 'Tech',
    image: '/images/coordinators/students/vaishali-bitla.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/vaishali-bitla-360313384',
    dossierCode: 'TC-03',
  },
  {
    id: 'stu-pasupunuti-raj-chandra',
    name: 'Pasupunuti Raj Chandra',
    designation: 'Tech Co-ordinator',
    category: 'student',
    group: 'Tech Co-ordinator',
    department: 'Tech',
    image: '/images/coordinators/students/pasupunuti-raj-chandra.jpg',
    imagePosition: '64% 58%',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/pasupunuti-raj-chandra-',
    dossierCode: 'TC-04',
  },

  // 3. Dance Co-ordinator (Sai Sharanya, [Arun not in sheet], Sneha, Sharath, rest)
  {
    id: 'stu-thati-sai-sharanya',
    name: 'Thati Sai Sharanya',
    designation: 'Dance Co-ordinator',
    category: 'student',
    group: 'Dance Co-ordinator',
    department: 'Dance',
    image: '/images/coordinators/students/thati-sai-sharanya.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/thati-sai-sharanya-356b24362',
    dossierCode: 'DN-01',
  },
  {
    id: 'stu-arun-yennam',
    name: 'Arun Yennam',
    designation: 'Dance Co-ordinator',
    category: 'student',
    group: 'Dance Co-ordinator',
    department: 'Dance',
    image: '/images/coordinators/students/arun-yennam.jpeg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/arun-yennam-502a8733b',
    dossierCode: 'DN-02',
  },
  {
    id: 'stu-l-sneha',
    name: 'Sneha Lakka',
    designation: 'Dance Co-ordinator',
    category: 'student',
    group: 'Dance Co-ordinator',
    department: 'Dance',
    image: '/images/coordinators/students/l-sneha.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/sneha-lakka-8aa166422',
    dossierCode: 'DN-03',
  },
  {
    id: 'stu-jatoth-sharath-chandra',
    name: 'Sharath Chandra Jatoth',
    designation: 'Dance Co-ordinator',
    category: 'student',
    group: 'Dance Co-ordinator',
    department: 'Dance',
    image: '/images/coordinators/students/jatoth-sharath-chandra.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/sharath-chandra-jatoth-a3898b399/',
    dossierCode: 'DN-04',
  },
  {
    id: 'stu-sanapathi-jayanth',
    name: 'Sanapathi Jayanth',
    designation: 'Dance Co-ordinator',
    category: 'student',
    group: 'Dance Co-ordinator',
    department: 'Dance',
    image: '/images/coordinators/students/sanapathi-jayanth.jpeg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/sanapathi-jayanth-951584396/',
    dossierCode: 'DN-05',
  },
  {
    id: 'stu-kanakam-alekhya',
    name: 'Alekhya Kanakam',
    designation: 'Dance Co-ordinator',
    category: 'student',
    group: 'Dance Co-ordinator',
    department: 'Dance',
    image: '/images/coordinators/students/kanakam-alekhya.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/alekhya-kanakam-6811a73b1',
    dossierCode: 'DN-06',
  },
  {
    id: 'stu-bhukya-hemalatha',
    name: 'Bhukya Hemalatha',
    designation: 'Dance Co-ordinator',
    category: 'student',
    group: 'Dance Co-ordinator',
    department: 'Dance',
    image: '/images/coordinators/students/bhukya-hemalatha.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/bhukya-hemalatha-0342b4435',
    dossierCode: 'DN-07',
  },
  {
    id: 'stu-chanagonda-akshitha',
    name: 'Akshitha Chanagonda',
    designation: 'Dance Co-ordinator',
    category: 'student',
    group: 'Dance Co-ordinator',
    department: 'Dance',
    image: '/images/coordinators/students/chanagonda-akshitha.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/akshitha-chanagonda-4b28573b8',
    dossierCode: 'DN-08',
  },

  // 4. Social Media Co-ordinator
  {
    id: 'stu-banothu-santhosh',
    name: 'Banothu Santhosh',
    designation: 'Social Media Co-ordinator',
    category: 'student',
    group: 'Social Media Co-ordinator',
    department: 'Social Media',
    image: '/images/coordinators/students/banothu-santhosh.webp',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/banothu-santhosh-4392a0419',
    dossierCode: 'SM-01',
  },

  // 5. Art and Craft Co-ordinator
  {
    id: 'stu-mergu-sathwik-chandra',
    name: 'Sathwik Chandra Mergu',
    designation: 'Art and Craft Co-ordinator',
    category: 'student',
    group: 'Art and Craft Co-ordinator',
    department: 'Art and Craft',
    image: '/images/coordinators/students/mergu-sathwik-chandra.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/sathwik-chandra-mergu-b46b02344',
    dossierCode: 'AC-01',
  },
  {
    id: 'stu-gangadhara-jithendra',
    name: 'Jithendra Gangadhara',
    designation: 'Art and Craft Co-ordinator',
    category: 'student',
    group: 'Art and Craft Co-ordinator',
    department: 'Art and Craft',
    image: '/images/coordinators/students/gangadhara-jithendra.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/jithendra-gangadhara-413058363/',
    dossierCode: 'AC-02',
  },
  {
    id: 'stu-gulla-nikith-kumar',
    name: 'Nikith Kumar Gulla',
    designation: 'Art and Craft Co-ordinator',
    category: 'student',
    group: 'Art and Craft Co-ordinator',
    department: 'Art and Craft',
    image: '/images/coordinators/students/gulla-nikith-kumar.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/nikith-kumar-gulla-296056363',
    dossierCode: 'AC-03',
  },
  {
    id: 'stu-urukonda-nagaraju',
    name: 'Urukonda Nagaraju',
    designation: 'Art and Craft Co-ordinator',
    category: 'student',
    group: 'Art and Craft Co-ordinator',
    department: 'Art and Craft',
    image: '/images/coordinators/students/urukonda-nagaraju.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://in.linkedin.com/in/urukonda-nagaraju-443918432',
    dossierCode: 'AC-04',
  },

  // 6. Stalls Co-ordinator
  {
    id: 'stu-yadlapati-nyshadhi',
    name: 'Yadlapati Nyshadhi',
    designation: 'Stalls Co-ordinator',
    category: 'student',
    group: 'Stalls Co-ordinator',
    department: 'Stalls',
    image: '/images/coordinators/students/yadlapati-nyshadhi.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://linkedin.com/in/yadlapati-nyshadhi-733920446',
    dossierCode: 'ST-01',
  },
  {
    id: 'stu-maddipati-meghana',
    name: 'Maddipati Meghana',
    designation: 'Stalls Co-ordinator',
    category: 'student',
    group: 'Stalls Co-ordinator',
    department: 'Stalls',
    image: '/images/coordinators/students/maddipati-meghana.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/maddipati-meghana-bb4270390',
    dossierCode: 'ST-02',
  },
  {
    id: 'stu-kosana-varshitha',
    name: 'Varshitha Patel',
    designation: 'Stalls Co-ordinator',
    category: 'student',
    group: 'Stalls Co-ordinator',
    department: 'Stalls',
    image: '/images/coordinators/students/kosana-varshitha.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/varshitha-patel-a60022342',
    dossierCode: 'ST-03',
  },
  {
    id: 'stu-bhargavi-swargam',
    name: 'Bhargavi Swargam',
    designation: 'Stalls Co-ordinator',
    category: 'student',
    group: 'Stalls Co-ordinator',
    department: 'Stalls',
    image: '/images/coordinators/students/bhargavi-swargam.png',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/bhargavi-swargam-1a6621387',
    dossierCode: 'ST-04',
  },

  // 7. Martha Shiva Kumar (listed last as requested)
  {
    id: 'stu-martha-shiva-kumar',
    name: 'Martha Shiva Kumar',
    designation: 'Martha Shiva Kumar',
    category: 'student',
    group: 'Martha Shiva Kumar',
    department: 'Martha Shiva Kumar',
    image: '/images/coordinators/students/martha-shiva-kumar.jpg',
    description: '',
    contact: '',
    linkedinUrl: 'https://www.linkedin.com/in/martha-shiva-kumar-58b013397',
    dossierCode: 'MS-01',
  },
];
