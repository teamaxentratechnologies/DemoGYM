export const GYM_IMAGES = {
  heroAthlete: '/src/assets/images/hero_athlete_dark_gym_1798299454072.jpg',
  strengthFloor: '/src/assets/images/intro_strength_floor_1798299457721.jpg',
  functionalSled: '/src/assets/images/program_functional_zone_1798299456239.jpg',
  cardioRecovery: '/src/assets/images/facility_cardio_recovery_1798299457738.jpg',
  coachPortrait: '/src/assets/images/trainer_strength_coach_1798299459830.jpg',
  chalkBarbell: '/src/assets/images/cta_chalk_barbell_1798299456948.jpg',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
] as const;

export interface ClubStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  isRatio?: boolean;
}

export const CLUB_STATS: ClubStat[] = [
  {
    id: 'members',
    value: 2500,
    suffix: '+',
    label: 'Members',
    sublabel: 'Illustrative demo metric',
  },
  {
    id: 'trainers',
    value: 15,
    suffix: '+',
    label: 'Expert Trainers',
    sublabel: 'Certified performance coaches',
  },
  {
    id: 'equipment',
    value: 50,
    suffix: '+',
    label: 'Training Equipment',
    sublabel: 'Calibrated racks & machines',
  },
  {
    id: 'mindset',
    value: 24,
    suffix: '/7',
    label: 'Fitness Mindset',
    sublabel: 'Discipline beyond hours',
    isRatio: true,
  },
];

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  duration: string;
  level: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  objectPosition: string;
  imageFilter?: string;
  featured?: boolean;
  colSpan: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength',
    index: '01',
    title: 'Strength Training',
    duration: '60 Min Sessions',
    level: 'All Levels',
    shortDescription:
      'Barbell foundations, progressive overload programming, and calibrated rack coaching engineered for measurable power.',
    fullDescription:
      'Build real-world force through compound lifts, tempo control, and structured 12-week strength blocks. Every session focuses on joint integrity, clean bar path mechanics, and steady progression logged by our coaching team.',
    highlights: [
      'Squat, bench, and deadlift mechanics coaching',
      'Periodized strength blocks with deload weeks',
      'Dedicated power racks and competition plates',
    ],
    image: GYM_IMAGES.heroAthlete,
    objectPosition: '70% 35%',
    featured: true,
    colSpan: 'lg:col-span-7',
  },
  {
    id: 'personal',
    index: '02',
    title: 'Personal Training',
    duration: '1-on-1 Coaching',
    level: 'Tailored',
    shortDescription:
      'Private coaching blocks calibrated around your movement screen, recovery capacity, and schedule.',
    fullDescription:
      'Work directly inside our private coaching zone with a dedicated IronVault coach. Includes movement screening, customized resistance programming, form video review, and weekly accountability check-ins.',
    highlights: [
      'Initial biomechanical movement assessment',
      'Adaptive session plans updated bi-weekly',
      'Flexible morning and evening priority slots',
    ],
    image: GYM_IMAGES.coachPortrait,
    objectPosition: '50% 18%',
    colSpan: 'lg:col-span-5',
  },
  {
    id: 'crossfit',
    index: '03',
    title: 'CrossFit & Functional',
    duration: '50 Min Sessions',
    level: 'Intermediate',
    shortDescription:
      'Explosive sled pushes, kettlebell complexes, and high-output athletic conditioning on turf.',
    fullDescription:
      'Develop work capacity, agility, and rotational durability. Sessions blend loaded carries, weighted prowler drives, gymnastic rigs, and interval metabolic conditioning inside our open turf lane.',
    highlights: [
      'Sled turf sprint lanes and battle rope rigs',
      'Small-group competitive pacing (max 12 athletes)',
      'Scaled progressions for every fitness starting point',
    ],
    image: GYM_IMAGES.functionalSled,
    objectPosition: '55% 30%',
    colSpan: 'lg:col-span-5',
  },
  {
    id: 'weight-loss',
    index: '04',
    title: 'Weight Loss',
    duration: '45 Min Sessions',
    level: 'All Levels',
    shortDescription:
      'Sustainable fat-loss conditioning paired with lean-muscle retention and realistic weekly habit structure.',
    fullDescription:
      'Replace crash routines with structured metabolic resistance training and zone-based output sessions. Our program protects lean muscle mass while keeping energy sustainable for busy professionals.',
    highlights: [
      'Metabolic circuits with minimal downtime',
      'Practical daily protein and hydration guidance',
      'Bi-weekly body composition check-ins',
    ],
    image: GYM_IMAGES.chalkBarbell,
    objectPosition: '35% 45%',
    imageFilter: 'contrast-[1.08] brightness-95',
    colSpan: 'lg:col-span-7',
  },
  {
    id: 'bodybuilding',
    index: '05',
    title: 'Bodybuilding',
    duration: '75 Min Sessions',
    level: 'Intermediate–Pro',
    shortDescription:
      'Hypertrophy-focused volume blocks, isolation biomechanics, and symmetry training on precision machines.',
    fullDescription:
      'Designed for lifters chasing lean muscular development and proportion. Combine heavy compound tension work with controlled isolation angles across our free-weight floor and pin-loaded equipment.',
    highlights: [
      'Upper/lower and push/pull/legs periodized splits',
      'Mind-muscle cueing and eccentric tempo control',
      'Full dumbbell wall and dual-cable stations',
    ],
    image: GYM_IMAGES.strengthFloor,
    objectPosition: '50% 50%',
    imageFilter: 'grayscale-[30%] contrast-[1.1]',
    colSpan: 'lg:col-span-6',
  },
  {
    id: 'cardio',
    index: '06',
    title: 'Cardio & Endurance',
    duration: '45 Min Sessions',
    level: 'All Levels',
    shortDescription:
      'Curved treadmills, aerobic base building, and heart-rate threshold conditioning in a low-glare studio.',
    fullDescription:
      'Engineered to sharpen cardiovascular recovery and stamina without joint overload. Train on self-powered curved runners, air bikes, and rowing ergometers overlooking the skyline glass wall.',
    highlights: [
      'Zone 2 aerobic capacity and HIIT sprint intervals',
      'Non-motorized curved treadmills for natural stride',
      'Seamless post-session transition to cedar sauna',
    ],
    image: GYM_IMAGES.cardioRecovery,
    objectPosition: '32% 55%',
    colSpan: 'lg:col-span-6',
  },
];

export interface FacilityItem {
  id: string;
  index: string;
  name: string;
  area: string;
  tagline: string;
  description: string;
  specs: string[];
  image: string;
  objectPosition: string;
  filter?: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'strength-equip',
    index: '01',
    name: 'Advanced Strength Equipment',
    area: '4,200 sq ft',
    tagline: 'Calibrated steel racks, competition barbells, zero compromise.',
    description:
      'Eight custom matte-black half-racks, Olympic lifting platforms with impact absorption, and calibrated cast-iron plate trees lined under warm linear architectural lighting.',
    specs: ['8 Half-Racks', 'Olympic Platforms', '2–60kg Dumbbells'],
    image: GYM_IMAGES.strengthFloor,
    objectPosition: '50% 50%',
  },
  {
    id: 'cardio-zone',
    index: '02',
    name: 'Modern Cardio Zone',
    area: '2,400 sq ft',
    tagline: 'Skyline glass perimeter with whisper-quiet endurance tech.',
    description:
      'Low-glare twilight acoustics equipped with curved non-motorized treadmills, magnetic resistance ergometers, and climb stations tuned for both steady-state and threshold blocks.',
    specs: ['Curved Treadmills', 'Rowing Ergometers', 'Air Bikes'],
    image: GYM_IMAGES.cardioRecovery,
    objectPosition: '25% 55%',
  },
  {
    id: 'functional-area',
    index: '03',
    name: 'Functional Training Area',
    area: '2,800 sq ft',
    tagline: 'High-density turf lane built for speed, load, and grit.',
    description:
      'A 25-meter shock-absorbing sprint track outfitted with weighted prowler sleds, competition kettlebells, sandbags, wall balls, and overhead rig stations.',
    specs: ['25m Sprint Turf', 'Prowler Sleds', 'Rig & Rings'],
    image: GYM_IMAGES.functionalSled,
    objectPosition: '55% 40%',
  },
  {
    id: 'pt-studio',
    index: '04',
    name: 'Personal Training Studio',
    area: '1,100 sq ft',
    tagline: 'Quiet acoustic privacy reserved for 1-on-1 coaching.',
    description:
      'Separated from the main floor so coaches and athletes work without distraction. Complete with mirrorless posture stations, dual cable columns, and chalked lifting platforms.',
    specs: ['Dedicated Racks', 'Movement Screening', 'Private Access'],
    image: GYM_IMAGES.chalkBarbell,
    objectPosition: '50% 50%',
    filter: 'contrast-[1.08]',
  },
  {
    id: 'locker-rooms',
    index: '05',
    name: 'Locker Rooms',
    area: '1,600 sq ft',
    tagline: 'Dark slate showers, keyless storage, and groomed essentials.',
    description:
      'Inspired by boutique architectural clubs. Expect matte-black fixtures, chilled towel service, full-height steel day lockers, and quiet vanity lighting.',
    specs: ['Keyless Lockers', 'Rain Showers', 'Towel Service'],
    image: GYM_IMAGES.heroAthlete,
    objectPosition: '15% 50%',
    filter: 'grayscale-[65%] brightness-90 contrast-115',
  },
  {
    id: 'recovery-zone',
    index: '06',
    name: 'Recovery Zone',
    area: '950 sq ft',
    tagline: 'Cedar thermal heat and mobility space for total reset.',
    description:
      'Wind down post-session inside our backlit cedar dry sauna and guided foam-rolling lounge designed to lower nervous system fatigue and protect tomorrow’s training.',
    specs: ['Cedar Dry Sauna', 'Mobility Deck', 'Hydration Bar'],
    image: GYM_IMAGES.cardioRecovery,
    objectPosition: '84% 55%',
  },
];

export interface TrainerItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  specialization: string;
  experience: string;
  bio: string;
  credentials: string[];
  image?: string;
}

export const TRAINERS: TrainerItem[] = [
  {
    id: 'sophia',
    name: 'Sophia Blake',
    initials: 'SB',
    role: 'Fitness & Nutrition',
    specialization: 'Strength Foundations & Body Recomposition',
    experience: '8 Years Experience',
    bio: 'Leads IronVault’s movement screening and sustainable nutrition coaching. Known for calm precision, joint-friendly programming, and long-term athletic durability.',
    credentials: ['CSCS Certified', 'Sports Nutritionist', 'Mobility Specialist'],
    image: GYM_IMAGES.coachPortrait,
  },
  {
    id: 'alex',
    name: 'Alex Morgan',
    initials: 'AM',
    role: 'Strength Coach',
    specialization: 'Barbell Powerlifting & Force Production',
    experience: '10 Years Experience',
    bio: 'Specializes in deadlift, squat, and pressing mechanics for competitive lifters and committed everyday athletes chasing lifetime strength milestones.',
    credentials: ['USAPL Coach', 'Biomechanics Cert', '12-Wk Peak Blocks'],
  },
  {
    id: 'ryan',
    name: 'Ryan Carter',
    initials: 'RC',
    role: 'Bodybuilding Expert',
    specialization: 'Hypertrophy Programming & Conditioning',
    experience: '9 Years Experience',
    bio: 'Crafts balanced muscular hypertrophy splits focusing on exercise selection, eccentric control, and clean progression without burnout.',
    credentials: ['Hypertrophy Specialist', 'Posing & Symmetry', 'Volume Periodization'],
  },
  {
    id: 'daniel',
    name: 'Daniel Brooks',
    initials: 'DB',
    role: 'Functional Training',
    specialization: 'Athletic Turf Conditioning & Agility',
    experience: '7 Years Experience',
    bio: 'Former sprint conditioning specialist leading IronVault’s small-group sled, kettlebell, and high-output endurance sessions.',
    credentials: ['CrossFit L2 Trainer', 'Speed & Agility', 'Kettlebell Conditioning'],
  },
];

export interface TransformationCase {
  id: string;
  label: string;
  focus: string;
  timeframe: string;
  summary: string;
  highlights: { label: string; value: string }[];
  image: string;
  objectPosition: string;
  note: string;
}

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: 'case-1',
    label: 'Case 01 · Strength Focus',
    focus: 'Barbell Progression',
    timeframe: '16-Week Demo Cycle',
    summary:
      'Consistent 4-day progressive overload combined with mobility prep and recovery tracking. Illustrative visual contrast demonstrating structured training progression.',
    highlights: [
      { label: 'Program Split', value: 'Upper / Lower' },
      { label: 'Session Cadence', value: '4 Days / Wk' },
      { label: 'Coaching Tier', value: 'Pro + Check-in' },
    ],
    image: GYM_IMAGES.heroAthlete,
    objectPosition: '70% 30%',
    note: 'Illustrative demo visualization — not a verified member claim.',
  },
  {
    id: 'case-2',
    label: 'Case 02 · Athletic Conditioning',
    focus: 'Metabolic Output',
    timeframe: '12-Week Demo Cycle',
    summary:
      'Pairing prowler sled drives with controlled aerobic base intervals inside the functional turf lane. Demonstrates contrast between baseline state and peak conditioned readiness.',
    highlights: [
      { label: 'Program Split', value: 'Turf + Strength' },
      { label: 'Session Cadence', value: '5 Days / Wk' },
      { label: 'Coaching Tier', value: 'Elite 1-on-1' },
    ],
    image: GYM_IMAGES.functionalSled,
    objectPosition: '58% 35%',
    note: 'Illustrative demo visualization — not a verified member claim.',
  },
  {
    id: 'case-3',
    label: 'Case 03 · Grip & Force',
    focus: 'Heavy Deadlift Block',
    timeframe: '20-Week Demo Cycle',
    summary:
      'Long-horizon strength cycle focused on hinge mechanics, posterior chain resilience, and disciplined rest intervals.',
    highlights: [
      { label: 'Program Split', value: 'Strength Block' },
      { label: 'Session Cadence', value: '4 Days / Wk' },
      { label: 'Coaching Tier', value: 'Elite 1-on-1' },
    ],
    image: GYM_IMAGES.chalkBarbell,
    objectPosition: '36% 45%',
    note: 'Illustrative demo visualization — not a verified member claim.',
  },
];

export interface MembershipTier {
  id: 'starter' | 'pro' | 'elite';
  name: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  subtitle: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'starter',
    name: 'STARTER',
    monthlyPrice: 999,
    annualMonthlyPrice: 849,
    subtitle: 'Essential floor access for focused self-guided lifters.',
    features: ['Gym Access', 'Standard Equipment', 'Locker Access'],
    ctaLabel: 'Select Starter',
  },
  {
    id: 'pro',
    name: 'PRO',
    monthlyPrice: 1999,
    annualMonthlyPrice: 1699,
    subtitle: 'Our complete club experience with coached classes and tracking.',
    recommended: true,
    features: [
      'Full Gym Access',
      'Group Classes',
      'Fitness Assessment',
      'Locker Access',
    ],
    ctaLabel: 'Select Pro',
  },
  {
    id: 'elite',
    name: 'ELITE',
    monthlyPrice: 2999,
    annualMonthlyPrice: 2499,
    subtitle: 'Dedicated personal coaching with priority floor scheduling.',
    features: [
      'All Pro Benefits',
      'Personal Training Sessions',
      'Priority Booking',
      'Premium Support',
    ],
    ctaLabel: 'Select Elite',
  },
];

export interface TestimonialItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  plan: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    initials: 'RK',
    name: 'Rohan Kulkarni',
    role: 'Product Designer · Fictional Demo Profile',
    plan: 'Pro Member',
    quote:
      'Walking into IronVault feels completely different from a crowded commercial gym. The lighting, calibrated bars, and calm focus make 6 AM training the sharpest hour of my day.',
  },
  {
    id: 't2',
    initials: 'AM',
    name: 'Ananya Mehta',
    role: 'Architect · Fictional Demo Profile',
    plan: 'Elite Member',
    quote:
      'Sophia rebuilt my squat and hinge fundamentals from the ground up without rushing weight. Six months later I move pain-free and feel stronger than I ever have.',
  },
  {
    id: 't3',
    initials: 'VS',
    name: 'Vikram Sharma',
    role: 'Software Engineer · Fictional Demo Profile',
    plan: 'Pro Member',
    quote:
      'No gimmicks, no broken machines, no waiting for a rack. The turf lane and cedar recovery zone turn a regular workout into a serious athletic ritual.',
  },
  {
    id: 't4',
    initials: 'NP',
    name: 'Neha Patel',
    role: 'Physiotherapist · Fictional Demo Profile',
    plan: 'Starter Member',
    quote:
      'The spatial layout and equipment spacing actually respect how athletes move. Clean locker rooms and disciplined coaching culture set a rare benchmark.',
  },
];

export const CONTACT_INFO = {
  addressLine1: 'Level 2, Obsidian Arcade, 100 Feet Road',
  addressLine2: 'Indiranagar, Bengaluru 560038 (Demo Address)',
  phone: '+91 98000 00000',
  email: 'hello@ironvault-demo.example',
  hours: [
    { day: 'Monday – Saturday', time: '05:30 AM – 11:00 PM' },
    { day: 'Sunday', time: '07:00 AM – 09:00 PM' },
  ],
  coordinates: '12.9716° N, 77.6412° E',
};
