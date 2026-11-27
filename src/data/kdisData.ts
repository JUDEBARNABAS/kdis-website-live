import { FeeStageKey, GalleryCategory, PageRoute } from '../types';

export const KDIS_IMAGES = {
  crest: '/assets/aistudio/KDIS_Logo_3_7660513f.png',
  heroCampus: '/src/assets/images/hero_kampala_campus_1795587008224.jpeg',
  campusArchitecture: '/assets/aistudio/Architecture_6c84ebbe.jpg',
  principalPortrait: '/assets/aistudio/Principal_KDIS_a97e1854.jpeg',
  pathwayEarlyYears: '/assets/aistudio/early_years_a14d0bc6.jpg',
  pathwayPrimary: '/assets/aistudio/primary_40640e5f.jpg',
  pathwayIgcse: '/assets/aistudio/kampala_campus_33da85fe.jpeg',
  pathwaySixthForm: '/assets/aistudio/CHEVENING_e8912704.jpeg',
  testimonialStudent:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAUXu2TER---Y0sR0ii_DtCC-4oLWX32un17MY9rqeRF_EDpSGPTN1Rsoxnqumt5rUyluAbmDhLV_M-wUSsc1E82GsT-BGCaW0nVu4lfwDpcqxVoBAqVG19AU-53-6rH0GbFDpnBegUtCMELJ2yjPJBt3A6g7fadQd4zImnBwmN0tRMyq_Vvj1LJk4hQb3mSXGEN6dm19qS9Ud4VYG2u4YQgTCQtfDAAxciwalMv3jg',
  testimonialParent: '/src/assets/images/testimonial_diplomat_parent_1795587008961.jpg',
  testimonialFaculty: '/src/assets/images/testimonial_faculty_lead_1795587009445.jpg',
  newsMun: '/ai-for-good.jpg',
  newsRobotics: '/ja-intelligent-soil.jpg',
  newsOffers:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB0JH8j-uO4Pky_7txXL9xMmNs20cfHIzKyO6i_J8wYYdc8-3A5t87kvrUxJJYJVUTUfOH660mQ86s5-kooybWp79pirhb5gnzwapaL6TrljLEiQnbmE_g-6F2j29NQKOYQVrZpAHT6nUAXcBEu9gyWdR3gUK21vyAz2WKYx5ygebraCeYkyr4XXqXhUJRkhEBWMBBhH6MzvuDmE4D0iA6RwxZA7AlSoAzTwq_VGgHo',
  academicsHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDYShihfh3cTOVvoruTRi52A-iVgWVAf2ncSlZuRpwtDJm6usvOA970ZxezJPSdkPkAx08Sm4ZIOVfcDqmmTakdcAjaClOWaXS1LnOxMFCLuqlIb6bMW7QbImXAEGtohuydknkqbhF1HmIiuIzbMPjTVNFcslUFrQkwR-QgUdL3zkM7PlqKmUr-AMxb31ouv2wM6s9QgRj0xB8Wb67Q4aa3vcMPxG2LwnX8e7jrxPl0',
  stageEyfs:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAR7QM2ylMAnJh3D0qRK9U7sG6mmFbli3setaHb_hRWam-5mss6L32urZMOWjM38Hgs9u94zwhzw_tR-ZQ4dYSkPVorzTnATeWF3YHUEU7yHb5O4t43_MR8m3yh0SnyKZR3HuiqAQvWmUV6lxFTtxL27Lx4dTe9pztaPsfrkeDxUyb_xIBuiUNDOJ4bau7Y6MOkLQUAbTx_AgYrlntyFs4htbQJh_7NfJVJKoR3Ua1H',
  stagePrimary:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBBD7HwtW9N8A4E-oohbCF0ZzpbRo0PmwTc9kze4wK_JWILXMpo_aX6WzgPJ6lOfx4v8Kok1yweS3eaUeECnUW9i4EhQc6lDZf6-JB_c_rt50ga3BUS6flW1Rl1krb4-hD3z9pu3RLsZq9SHvuSl3x_gjyJZuBM3NXWkOo-MbqOVWJWxEAOQplhhx1UBckFgoeRWATR83SndnNHjCgSBAYjv2rpRog7yFAO2kk21J56',
  stageIgcse:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBFxziuY5X1TG_6_J-kxux1RZSgzMiZGYQd3BGuzhRnbgkW7KjnYRdBvc3_uE9My9stzRc5lmL5Xh5aPzXetmk5yM0ch2aAIjTzCSTpAdyc6tgLtBCONowOzTJLUXcFa7uE6_Zy30SqBZ3Y8VkX204CWAqUfhZgDb_8_fdencXXDt7DDUuqb-1EzJ6WP86KwG7yedrjZnYoodMgSmxIt-arkDBNPmQ9gLphI8EComl5',
  stageSixthForm:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDnAN-KfB_vix6nSBjke-bgiVPoE52qHC0fdIbqcOaxf-spGKLTd600fFoLZA8q83Q7WbYVj9v8-vRyqQzc6TxgV4HJ814csXNlc3rStCa8dj3U1MN5sT0-z7RTAdMH5Zz_zLEJ5Th5C20r1rNRPzdE04HP7hp7k9hKFAO1EE-zQL75r6A9sSzXHKmduVQfPUc1rQvWquaOF0Mi7kVKyfQXTZGHjCUtwnFuTDyuSAdy',
  roboticsLab:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCY530rVeNm7VIOfkjOhs-WUzFsI0wNKYqRmpiwyY94QkZRW-Qldst2kGy4GrF8Hm3KZZTOfuz3YkZVZCkRrh0_oR2hHtn8najeN7n21X9yEVoxzzx1fHd2vKF5xvKbQTHliuaTMLUJ4RJ36dsJMl_OIbifhr8DP_0KV1IA6HlqrZAaF5ghOJR7P9Zi-x63tb2ymjglVoFJzWPOn51VS0b0wRyfZZqYb69WRRmYxf4X',
  admissionsBanner:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC8aw2cfT8jPvejMEpCKa4ezr4MCgB_FVWXSwbaCykeyBw1tyd2XUU2ihmeVHVyiGWno_SYCDxaWifGLCm5iAjY_D_CF1KN7LTonRRGbyKAeWe5Zjm7NXPKm5bHOh40ewzsECSg8nQSLvG4v5NnM6-uWcniQUJbfwuF-YlkGyrKmF_JKHcLYJleRwtPhdHlYNXQ1QDmZlTyLUMIIyAzl5wGIXiuhL_sRiLzVfhFF6uP',
  campusLifeHero:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDHJ4gxhQdppOmSWlO9HhcmjL8d5ahrcU9c0V9oStj6DB1653YZhAeCjx8ROdklpQB5yjcUu0duUGjh3_gorFMEmY-xMEpmYDNWmHO9_xxHxhHRczlPYbJxltOXv3SVw11B6MSnrT8fSwP4ahOVnefa5wdCMABQhL-_mqHZvk1Ozk5gk9Hg8rHXhWOIRllJEaWN-SPZLHc_tDZM6-1qBkl44YYOcv_WjFpd1vOVQuYS',
  campusPool:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC6aTrFb-I_vyekGSHot7eW3TGgntl-gKsK-8hTqsv7H8C2rBGu1eIBjm6ZDKmBV9t5Rv8hNgEeSkpR03XfVhLUTUj1T5vGZUQrqHMV-pCSKxuwf6oUD-ICq2x4b50ljJSS0ddVMH-Vqsm0J3CSGxaNQHNaSv1_nLVMoAafHQZZFyE-bBnz9HqU07Pihb0KjFL-WCtPROK3xHOV3K8ZyeQwr1_SWPs6gCoR8A98UiPk',
  campusMun:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD-IevjZeNFn-yEEKqSl1lkkEYcRXTvArGlw-AZxtpHaLCN29QQce5Z-lqdJtRpeuO0NIKRuwkWjGSPoSdPzZpCm5hEDiQ5jDY-ut2WqXounLxF6ad8LIjVnrYt6yGuRq5xbLG3M3BQ1ZBnlCrVsPDoFZiyajhWOdrB2M9Qvk59Gb5yESyemtTozJK9mlXnhplQ7EA2QPTNQ1g4wcWG_2SIkzppggi8DfUxG0_NUmjN',
  boardingCommonRoom:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC57u3eK6m-Y2kx59B_w4eRLpzI7a3DgHYfYEb_vhbUoJj3EfR7vuJBTyBU3PfpODFn-Eb-vYmzr2b1mVAO1G1Q46YlkYNnOPwGS6vJnzq8Iozh_BxfIn11Q9WvDg7z2iNXkYRxSkv-bRg76G5uW2b-1520Myuu-B8F3RY6Rjne3KGAByrfsiBkOKvr2UreUJesjqSUhrsxCS3EDWVDIPmTXMjpNmTTWJpTTlRlPanO',
  campusDrama:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCHch5toDXzRYlD0aHL7qdTEjclcrFw7a3--xjvP4Eif6XX1GR8ak0zwpDI09eDq30mCeGuMxtlIcqSyWYzuYH3IK_Qa44SIldVT3AVVg_k_A6L7_gJ1aFstcEKsUm5kvCinsnH6_flHL0daJHLl8dha1C9ZAWak6GYQKoyth_Ysfw8ojUw5j6YV4Za4L8LwQedMOAP2S9eupLQw9o9ph8Z-89eVNin9NCZzGrhXLt4',
  campusSportsCourt:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCT657lzGwWnDEstqMPoq9YAda2SYtIS6rkJ592iGn_3urtaMimt4WiMrSRPv_OwLu7I3PcPx-2W9v2TSLyp17JM2RreoO3EmAf3pqm0DUdmqS7UXuYglK7im3wT0UeZPSgtQNiGXA3ZAK5aubdRQV1wNVjW1iN9UokiokKHaQLM8L-s_yK3X269xO-sRGa8nqNaNm1FtftJgbrNtcdWI0jHZh6noGmFNIYS1-n8JGx',
  campusOutreach:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDCk_tX0mzzbPe25o7RYYmZOiNO_mBAtmP2TX_yNEVrO3Ca_AwjpreiYqsCYSXMUlfEegDyUnsLMCphVItRWYIkX0GNvEyNWuA4IzryjwVhRh5jgxSOs1NBD_QUOwaok81-DJhGMCnS_r3Q0ycncsLbW7rdX-Et_fwyOD_a0oxhP4_aNOqU6c_5igM6BhqIvSN6mV9Uiq_9Nm0c5Kdzq17gqlYwdkDU8C8qgx-4Xu7L',
};

export interface TestimonialItem {
  key: 'student' | 'parent' | 'faculty';
  label: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  avatarAlt: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    key: 'student',
    label: 'Diplomatic Scholar',
    quote:
      '“The teachers inspire us to think globally, innovate in robotics, and represent our diplomatic cultures with pride. Here, every voice is heard and every debate tests our intellectual courage.”',
    author: 'Amara K.',
    role: 'Year 12 Diplomatic Scholar (Kenya & UK)',
    avatar: KDIS_IMAGES.testimonialStudent,
    avatarAlt:
      'Portrait of an articulate Year 12 international high school student in KDIS blazer.',
  },
  {
    key: 'parent',
    label: 'Embassy Parent',
    quote:
      '“Relocating for diplomatic postings is always challenging for families, but KDIS made our transition to Kampala seamless. The pastoral care, Cambridge rigour, and campus safety at Magambo Road are simply unmatched.”',
    author: 'His Excellency Jean-Paul M.',
    role: 'Deputy Head of Mission & KDIS Parent (EU Delegation)',
    avatar: KDIS_IMAGES.testimonialParent,
    avatarAlt:
      'Distinguished European diplomat in tailored charcoal suit in a botanical courtyard.',
  },
  {
    key: 'faculty',
    label: 'Senior Faculty',
    quote:
      '“Guiding such a gifted cohort of young minds is an extraordinary privilege. In our robotics labs and humanities seminars, KDIS students consistently demonstrate world-class analytical ambition.”',
    author: 'Dr. Sarah Nabirye',
    role: 'Head of Sciences & Cambridge Checkpoint Lead',
    avatar: KDIS_IMAGES.testimonialFaculty,
    avatarAlt:
      'Accomplished Ugandan female senior science educator smiling in a modern laboratory.',
  },
];

export interface NewsDispatchItem {
  id: string;
  category: string;
  categoryAccent: 'primary' | 'secondary';
  dateLocation: string;
  title: string;
  summary: string;
  fullText: string[];
  image: string;
  imageAlt: string;
  video?: string;
}

export const NEWS_DISPATCHES: NewsDispatchItem[] = [
  {
    id: 'ai-for-good-2026',
    category: 'AI For Good',
    categoryAccent: 'primary',
    dateLocation: 'March 2026 • Plot 3540 Magambo Road',
    title: 'AI For Good',
    summary:
      'The Robotics for Good Youth Challenge is a global UN/ITU competition where young innovators build and program autonomous robots to solve real-world problems aligned with the Sustainable Development Goals.',
    fullText: [
      'The Robotics for Good Youth Challenge is a global UN/ITU competition where young innovators build and program autonomous robots to solve real-world problems aligned with the Sustainable Development Goals.',
      'Using affordable, open-source, and locally sourced hardware, Junior and Senior student teams tackle the 2026–2027 Health Emergencies theme—designing solutions for medical logistics and disaster response.',
      'National qualifier winners advance to represent their countries at the Grand Finale during the AI for Good Global Summit in Geneva.',
    ],
    image: KDIS_IMAGES.newsMun,
    imageAlt:
      'High table student debate on climate justice and global economics inside the KDIS assembly hall.',
  },
  {
    id: 'ja-intelligent-soil-2026',
    category: 'Company of the Year Exhibition (JA COY)',
    categoryAccent: 'secondary',
    dateLocation: 'September 2026 • Innovation Centre',
    title: 'KDIS Innovation Hub Exhibits "Intelligent Soil" at Junior Achievers Company Of the Year (JA COY)',
    summary:
      'Intelligent Soil (KDIS) is an AI-powered agri-tech solution helping Ugandan smallholder farmers prevent crop failure and boost yields.',
    fullText: [
      'Intelligent Soil (KDIS) is an AI-powered agri-tech solution helping Ugandan smallholder farmers prevent crop failure and boost yields.',
      'Field agents test farmers’ land with 7-in-1 sensors and combine the results with satellite climate data—allowing farmers to send a simple WhatsApp voice note in Luganda or Lusoga (powered by Sunbird AI) to receive instant, free audio advice on when to plant and which fertilizers to use.',
      'Funded by B2B agricultural data insights, the project bridges the gap between advanced AI and rural farming communities.',
    ],
    image: KDIS_IMAGES.newsRobotics,
    imageAlt:
      'Student robotics engineering team testing an autonomous wheeled bot at the KDIS Maker Lab.',
  },
  {
    id: 'parc-2026',
    category: 'Pan African Robotics Competition (PARC)',
    categoryAccent: 'primary',
    dateLocation: 'November 2026 • Sixth Form',
    title: 'Pan African Robotics Competition (PARC)',
    summary:
      'Africa’s premier annual robotics and STEM championship brings together middle school, high school, university, and young professional teams from over 35 countries.',
    fullText: [
      'The Pan-African Robotics Competition (PARC) is Africa’s premier annual robotics and STEM championship, bringing together middle school, high school, university, and young professional teams from over 35 countries.',
      'Participants design, build, and program autonomous robots, drones, and AI systems to solve real-world continental challenges—fostering hands-on engineering skills, regional collaboration, and the next generation of African tech leaders.',
    ],
    image: KDIS_IMAGES.newsOffers,
    imageAlt:
      'Cambridge A-Level scholars celebrating university admissions offers in front of the school crest.',
    video: '/parc-video.mp4',
  },
];

export const TERM_DATES_2025 = [
  {
    term: 'Term 2 · Trinity Term 2025',
    dates: '28 April – 11 July 2025',
    highlights: 'Cambridge IGCSE & A-Level May/June Series · Annual Diplomatic Gala (16 May) · Half-Term Break (2–6 June)',
  },
  {
    term: 'Term 1 · Michaelmas Term 2025/2026',
    dates: '01 September – 12 December 2025',
    highlights: 'Diplomatic Orientation Week (28–29 Aug) · Inter-House Swim Gala (24 Oct) · Half-Term Break (20–24 Oct)',
  },
  {
    term: 'Term 2 · Lent Term 2026',
    dates: '12 January – 27 March 2026',
    highlights: 'KDIS Model UN Summit (13 Feb) · Primary Checkpoint Mock Week · Duke of Edinburgh Silver Expedition',
  },
];

export interface FeeStageConfig {
  key: FeeStageKey;
  label: string;
  badgeTitle: string;
  ages: string;
  tuition: number;
  capital: number;
  dining: number;
  ict: number;
  boarding: number;
  boardingSupported: boolean;
}

export const FEE_FX_RATE = 3750;

export const FEE_STAGES: Record<FeeStageKey, FeeStageConfig> = {
  eyfs: {
    key: 'eyfs',
    label: 'Early Years',
    badgeTitle: 'Early Years (Ages 3-5)',
    ages: 'Ages 3 – 5 (Playgroup to Reception)',
    tuition: 18000000,
    capital: 2500000,
    dining: 2800000,
    ict: 900000,
    boarding: 0,
    boardingSupported: false,
  },
  primary: {
    key: 'primary',
    label: 'Cambridge Primary',
    badgeTitle: 'Cambridge Primary',
    ages: 'Years 1 – 6 (Checkpoint Path)',
    tuition: 27600000,
    capital: 3500000,
    dining: 3900000,
    ict: 1800000,
    boarding: 12000000,
    boardingSupported: true,
  },
  secondary: {
    key: 'secondary',
    label: 'Lower Secondary & IGCSE',
    badgeTitle: 'Lower Secondary & IGCSE',
    ages: 'Years 7 – 11 (IGCSE Examinations)',
    tuition: 36000000,
    capital: 4000000,
    dining: 4500000,
    ict: 2700000,
    boarding: 15000000,
    boardingSupported: true,
  },
  sixthform: {
    key: 'sixthform',
    label: 'Sixth Form / A-Levels',
    badgeTitle: 'Sixth Form / A-Levels',
    ages: 'Years 12 – 13 (University Matriculation)',
    tuition: 42000000,
    capital: 4500000,
    dining: 4800000,
    ict: 3200000,
    boarding: 16500000,
    boardingSupported: true,
  },
};

export interface CampusActivity {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  kicker: string;
  title: string;
  description: string;
  eligibility: string;
  schedule: string;
  leadCoach: string;
  location: string;
  image: string;
  imageAlt: string;
}

export const CAMPUS_ACTIVITIES: CampusActivity[] = [
  {
    id: 'swimming-pool',
    category: 'sports',
    categoryLabel: 'Sports & Swimming',
    kicker: 'Aquatics Centre • Kampala Campus',
    title: '25m Heated Swimming Pool & Swim Gala',
    description:
      'Certified FINA-dimension training pool catering to daily swim instruction, lifesaving credentials, and the annual diplomatic relay gala.',
    eligibility: 'Years 3 – 13',
    schedule: 'Mon, Wed & Fri · 15:30 – 17:00',
    leadCoach: 'Coach Daniel Kato (FINA Level 2)',
    location: 'KDIS Aquatics Pavilion · Magambo Road',
    image: KDIS_IMAGES.campusPool,
    imageAlt:
      'Heated 25m swimming pool at Kampala Diplomatic International School with competition lanes and sunlit pavilion.',
  },
  {
    id: 'model-un',
    category: 'stem',
    categoryLabel: 'Clubs, STEM & MUN',
    kicker: 'Diplomatic Leadership',
    title: 'Model United Nations (Diplomatic Debate)',
    description:
      'Flagship program mentored by resident diplomats, hosting regional simulations and delegations to Geneva and The Hague conferences.',
    eligibility: 'Secondary & Sixth Form',
    schedule: 'Tuesdays · 15:30 – 17:15',
    leadCoach: 'Dr. Grace Ochieng & Visiting Envoys',
    location: 'KDIS Diplomatic Seminar Hall',
    image: KDIS_IMAGES.campusMun,
    imageAlt:
      'Students participating in Model United Nations debate in smart diplomatic attire inside a wood-panelled lecture hall.',
  },
  {
    id: 'boarding-prep',
    category: 'boarding',
    categoryLabel: 'Boarding Life',
    kicker: 'On-Campus Executive Residence',
    title: 'Common Room & Supervised Evening Prep',
    description:
      'A warm, residential sanctuary featuring high-speed digital research terminals, resident academic tutors, and nightly pastoral check-ins.',
    eligibility: 'Weekly & Full Boarding',
    schedule: 'Daily · 18:30 – 20:00',
    leadCoach: 'Mr. & Mrs. Byaruhanga (Senior House Parents)',
    location: 'KDIS Executive Boarding Residence',
    image: KDIS_IMAGES.boardingCommonRoom,
    imageAlt:
      'Interior of KDIS Boarding House common room with warm oak finishes, study desks, and residential seating.',
  },
  {
    id: 'black-box-theatre',
    category: 'arts',
    categoryLabel: 'Arts & Music',
    kicker: 'Creative Arts Wing',
    title: 'Performing Arts & Black Box Theatre',
    description:
      'A 220-seat acoustic black box space with dynamic DMX staging, hosting classical symphonies, student-directed plays, and global poetry slams.',
    eligibility: 'Whole School Studio',
    schedule: 'Wed & Thu · 15:30 – 17:00',
    leadCoach: 'Ms. Claire Beaumont (LAMDA Examiner)',
    location: 'KDIS Creative Arts Wing',
    image: KDIS_IMAGES.campusDrama,
    imageAlt:
      'Black Box Theatre at Kampala Diplomatic International School with theatrical stage lighting and timber acoustic panels.',
  },
  {
    id: 'athletics-courts',
    category: 'sports',
    categoryLabel: 'Sports & Swimming',
    kicker: 'Athletic Complex',
    title: 'All-Weather Basketball & Tennis Courts',
    description:
      'Multi-sport court facility supporting competitive FIBA basketball, lawn tennis coaching, badminton leagues, and weekend house tournaments.',
    eligibility: 'Campus Sports Grounds',
    schedule: 'Mon – Thu · 15:30 – 17:15',
    leadCoach: 'Coach Samuel Okello (ISSA Athletics)',
    location: 'KDIS Floodlit Courts · Magambo Road',
    image: KDIS_IMAGES.campusSportsCourt,
    imageAlt:
      'Outdoor all-weather basketball and tennis floodlit courts overlooking the hills of Kampala.',
  },
  {
    id: 'outreach-club',
    category: 'stem',
    categoryLabel: 'Clubs, STEM & MUN',
    kicker: 'Global Stewardship',
    title: 'Community Outreach & Environmental Club',
    description:
      'Instilling social empathy through wetland conservation projects, student-led literacy initiatives in Kampala schools, and eco-audits.',
    eligibility: 'Duke of Edinburgh Service',
    schedule: 'Fridays · 14:45 – 16:30 & Saturday Expeditions',
    leadCoach: 'Ms. Miriam Namukasa',
    location: 'Campus Botanical Grounds & Lake Victoria Basin',
    image: KDIS_IMAGES.campusOutreach,
    imageAlt:
      'KDIS students planting indigenous trees along the Lake Victoria basin in a conservation project.',
  },
];

export interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  route: PageRoute;
  sectionId?: string;
  academicStage?: 0 | 1 | 2 | 3;
  galleryFilter?: GalleryCategory;
}

export const GLOBAL_SEARCH_INDEX: SearchEntry[] = [
  {
    id: 'early-years',
    title: 'Early Years Foundation Stage (Ages 3–5)',
    subtitle: 'Plot 3540 Magambo Road · Reggio-inspired Montessori inquiry & phonics fluency',
    category: 'Academic Pathway',
    route: PageRoute.Academic,
    academicStage: 0,
  },
  {
    id: 'primary',
    title: 'Cambridge Primary & Checkpoint (Ages 5–11)',
    subtitle: 'Plot 3540 Magambo Road · English, Singapore Maths, Combined Science & Global Perspectives',
    category: 'Academic Pathway',
    route: PageRoute.Academic,
    academicStage: 1,
  },
  {
    id: 'igcse',
    title: 'Lower Secondary & Cambridge IGCSE (Ages 11–16)',
    subtitle: 'Plot 3540 Magambo Road · 8–10 IGCSE subjects, 92% A*–B examination outcomes',
    category: 'Academic Pathway',
    route: PageRoute.Academic,
    academicStage: 2,
  },
  {
    id: 'sixth-form',
    title: 'Sixth Form & Cambridge International A-Levels (Ages 16–18)',
    subtitle: 'Plot 3540 Magambo Road · Oxbridge, Ivy League & Russell Group UCAS placement',
    category: 'Academic Pathway',
    route: PageRoute.Academic,
    academicStage: 3,
  },
  {
    id: 'fee-calc',
    title: 'Interactive Tuition & Fee Calculator (UGX / USD)',
    subtitle: 'Itemised annual and termly breakdown for Day and Full Boarding scholars',
    category: 'Admissions',
    route: PageRoute.Admissions,
    sectionId: 'fee-calculator',
  },
  {
    id: 'book-tour',
    title: 'Book a Campus Visit or Virtual Consultation',
    subtitle: 'Schedule a private tour at Plot 3540 Magambo Road with our Diplomatic Liaison',
    category: 'Admissions',
    route: PageRoute.Admissions,
    sectionId: 'visit-form',
  },
  {
    id: 'boarding-life',
    title: 'KDIS Executive Boarding & Pastoral Care',
    subtitle: 'Weekly and full boarding residences, 24/7 nursing, and House mentorship',
    category: 'Campus Life',
    route: PageRoute.CampusLife,
    galleryFilter: 'boarding',
  },
  {
    id: 'robotics-stem',
    title: 'Pan African Robotics Competition (PARC)',
    subtitle: 'National STEM Champions · Python, AI modeling, and autonomous robotics',
    category: 'STEM & Co-Curricular',
    route: PageRoute.Academic,
    sectionId: 'stem-innovation',
  },
  {
    id: 'languages',
    title: 'Diplomatic Modern Foreign Languages',
    subtitle: 'French (DELF), Mandarin (HSK), Arabic, German, and Swahili immersion',
    category: 'Academic Matrix',
    route: PageRoute.Academic,
    sectionId: 'academic-matrix',
  },
  {
    id: 'mun-activity',
    title: 'Model United Nations & Diplomatic Debate',
    subtitle: 'Regional East African summits and Geneva / The Hague delegations',
    category: 'Co-Curricular',
    route: PageRoute.CampusLife,
    galleryFilter: 'stem',
  },
];
