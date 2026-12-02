export interface NavItem {
  id: string;
  label: string;
}

export interface GrowthMetric {
  id: string;
  label: string;
  sublabel: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface InitiativeEntry {
  name: string;
  detail: string;
}

export interface InitiativePillar {
  id: 'curiosity' | 'connectivity' | 'community';
  title: string;
  subtitle: string;
  entries: InitiativeEntry[];
}

export interface MilestoneItem {
  tag: string;
  description: string;
}

export const PROFILE_DATA = {
  brand: 'Aisshwarya DKS Hegde',
  fullName: 'Ms. Aisshwarya DKS Hegde',
  heroName: {
    prefix: 'Ms.',
    first: 'Aisshwarya',
    last: 'DKS Hegde',
  },
  roles: [
    'Educator',
    'Empowerer',
    'Entrepreneur',
    'Changemaker',
    'Public Speaker',
  ],
  portraitImage: {
    src: '/images/aisshwarya-portrait.jpg',
    alt: 'Portrait of Ms. Aisshwarya DKS Hegde',
    width: 748,
    height: 1122,
  },
  deskImage: {
    src: '/images/aisshwarya-desk.jpg',
    alt: 'Ms. Aisshwarya DKS Hegde at her desk',
    width: 800,
    height: 800,
  },
  navItems: [
    { id: 'about', label: 'About' },
    { id: 'values', label: 'Values' },
    { id: 'initiatives', label: 'Initiatives' },
    { id: 'recognition', label: 'Recognition' },
    { id: 'milestones', label: 'Milestones' },
  ] as NavItem[],
  about: {
    heading: 'About',
    bio: 'Aisshwarya DKS Hegde is a dynamic leader committed to creativity, connectivity, and community. With a strong belief in education, empowerment, and entrepreneurship, she began her journey at 21, growing from managing one school to overseeing four institutions and impacting over 4,500 students. As a successful entrepreneur, she invests in initiatives that empower individuals, demonstrating resilience and passion. Beyond her professional achievements, she is dedicated to social well-being, actively engaging in social activism and fostering inclusivity. Her journey embodies courage, compassion, and consistency, inspiring others to make a meaningful difference.',
    growth: [
      {
        id: 'age',
        label: 'At 21',
        sublabel: 'One school',
        numericTarget: 21,
        prefix: 'At ',
        suffix: '',
      },
      {
        id: 'institutions',
        label: 'Four',
        sublabel: 'Institutions',
      },
      {
        id: 'students',
        label: '4,500+',
        sublabel: 'Students impacted',
        numericTarget: 4500,
        prefix: '',
        suffix: '+',
      },
    ] as GrowthMetric[],
    missionHeading: 'Core mission',
    missionItems: [
      'Foster an environment where we raise empowered girls and responsible boys',
      'Challenge the outdated notion that leadership is gender-specific',
      'Make my education system the best in the world',
    ],
  },
  values: {
    heading: 'Values',
    items: [
      {
        title: 'Courage',
        description:
          'Courage to embrace curiosity, connectivity and community-driven learning as a foundational principle.',
      },
      {
        title: 'Compassion',
        description:
          'Fostering a culture of empathy and understanding, where every voice is heard and valued.',
      },
      {
        title: 'Consistency',
        description:
          'Integrating courage, compassion and consistency to create a sustainable, impactful learning environment.',
      },
    ] as ValueItem[],
  },
  initiatives: {
    heading: 'Overview of initiatives',
    pillars: [
      {
        id: 'curiosity',
        title: 'Curiosity',
        subtitle: 'Prioritises student inquiry and exploration',
        entries: [
          {
            name: 'TED Talk',
            detail: '“Limitless learning, learner-centric education”',
          },
          {
            name: 'Catalyst Lab',
            detail: 'A value education programme for Education 4.0',
          },
          {
            name: 'VGS Memorial Quiz',
            detail: 'Celebrating curiosity, with Cafe Coffee Day',
          },
          {
            name: 'Harvard Entrepreneurship',
            detail: 'Turning student passions into action',
          },
          {
            name: 'Notes from Our Classrooms',
            detail: '2026 series from teachers across three schools',
          },
        ],
      },
      {
        id: 'connectivity',
        title: 'Connectivity',
        subtitle: 'Interconnected, collaborative learning',
        entries: [
          {
            name: 'Penumbra',
            detail:
              'A shadow play kit that takes the curriculum beyond the classroom',
          },
          {
            name: 'Buddy Bench Conversations',
            detail: 'Bi-directional education and peer connection',
          },
          {
            name: 'Brand Karnataka Ideathon',
            detail: 'Youth Leadership Summit linking students and industry',
          },
          {
            name: 'I Learn As I Lead',
            detail: 'Empowering teachers as leaders in education',
          },
          {
            name: 'Educators Conclave Mysuru 2026',
            detail: 'Power talk for Teacher360',
          },
        ],
      },
      {
        id: 'community',
        title: 'Community',
        subtitle: 'Real-world contexts, diverse communities',
        entries: [
          {
            name: 'We Care We Share',
            detail:
              'Financial and administrative support for government schools',
          },
          {
            name: 'The Hudugi Project',
            detail: 'A space for women to be seen, heard and backed',
          },
          {
            name: 'Gulab Seva Foundation',
            detail: 'Cervical cancer awareness and access to screening',
          },
        ],
      },
    ] as InitiativePillar[],
  },
  recognition: {
    awardsHeading: 'Awards',
    awards: [
      'Youth Icon Award',
      'Emerging Edupreneur Award',
      '30 Under 30',
      'Best CMX Youth CSR Champion',
      'Education Stalwarts',
    ],
    podcastsHeading: 'Podcast appearances',
    podcasts: ['Claritea Podcast', 'Talk Tonic'],
  },
  milestones: {
    heading: 'Recent milestones',
    items: [
      {
        tag: 'Role',
        description: 'Patron & Incubator, Teacher360',
      },
      {
        tag: 'Role',
        description: 'Trustee Secretary, National Education Foundation',
      },
      {
        tag: 'Oct 2026',
        description:
          'Launched a Substack with the “Notes from Our Classrooms” series',
      },
      {
        tag: 'Oct 2026',
        description: 'Hosted the first Hudugi Project meet-up for 70 women',
      },
    ] as MilestoneItem[],
  },
} as const;
