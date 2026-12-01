export const identity = {
  name: 'Wendell Balagot',
  role: 'Senior Software Engineer',
  location: 'Taiwan',
  timezone: 'Asia/Taipei',
  email: 'wendellbalagotjwb@gmail.com',
  github: 'https://github.com/iamwendellbalagot',
  linkedin: 'https://www.linkedin.com/in/iamwendellbalagot',
  kaggle: 'https://www.kaggle.com/delllectron',
};

export const navigation = [
  { slug: 'home', href: '/', label: 'Home', icon: 'home', index: '01' },
  { slug: 'projects', href: '/projects/', label: 'Projects', icon: 'grid', index: '02' },
  { slug: 'experiments', href: '/experiments/', label: 'Experiments', icon: 'flask', index: '03' },
  { slug: 'experience', href: '/experience/', label: 'Experience', icon: 'briefcase', index: '04' },
  { slug: 'about', href: '/about/', label: 'About', icon: 'person', index: '05' },
] as const;

export type PageSlug = (typeof navigation)[number]['slug'];

export const highlights = [
  {
    value: '7+ yrs',
    label: 'Engineering & shipping',
    href: '/experience/',
  },
  {
    value: '40k+',
    label: 'Kaggle notebook views',
    href: '/experiments/',
  },
  {
    value: '2022 Paper',
    label: 'Published citation',
    href: '/experiments/',
  },
] as const;

export const projects = [
  {
    name: 'Rook',
    slug: 'rook',
    category: 'Agent systems',
    tag: 'Long-horizon context',
    description: 'A coding agent that grows with your codebase.',
    focus: 'Codebase-aware coding agents',
    drawing:
      'M130 130h100v13H130zM142 130v-14l13-15V61h-13V29h19v15h19V29h19v15h19V29h19v32h-13v40l13 15v14M155 61h69M142 116h95M105 29v114m-5-114h10m-10 114h10',
  },
  {
    name: 'Laplace',
    slug: 'laplace',
    category: 'Developer tools',
    tag: 'IDE × Agent workflow',
    description: 'A workspace for engineering software alongside AI agents.',
    focus: 'Human–agent software development',
    drawing:
      'M65 30h230v110H65zM65 48h230M106 48v92M235 48v92M76 39h4m6 0h4m6 0h4M120 65h65m-58 13h85m-85 13h44m-44 13h73M247 66h34m-34 13h24m-24 34h34',
  },
  {
    name: 'PLYTH',
    slug: 'plyth',
    category: 'Decision systems',
    tag: 'Applied probability',
    description: 'A mathematical decision engine for AI agents.',
    focus: 'Mathematical decision-making for agents',
    drawing:
      'M45 20v120h275M50 130c55 0 75-102 130-102s75 102 135 102M50 65c75 0 130 45 265 65M222 69a4 4 0 1 0 8 0a4 4 0 1 0-8 0M226 79v61',
  },
  {
    name: 'RastJS',
    slug: 'rastjs',
    category: 'Rendering internals',
    tag: 'Scheduler & fibers',
    description: 'A JavaScript UI library exploring reusable components and interruptible rendering.',
    focus: 'Interruptible UI rendering',
    drawing:
      'M161 20h38v23h-38zM85 80h38v23H85zM237 80h38v23h-38zM180 43v17h-76v20m76-20h76v20M104 103v18H65v17m39-17h39v17m113-35v18h-39v17m39-17h39v17M55 138h20v14H55zM133 138h20v14h-20zM207 138h20v14h-20zM285 138h20v14h-20z',
  },
];

export const experiments: ReadonlyArray<{
  title: string;
  description: string;
  category: string;
  href: string;
  badge?: string;
  drawing: string;
}> = [
  {
    title: 'Seeing the warning signs',
    description: 'Image-based fire detection with CNNs — referenced in a 2022 published research paper.',
    category: 'Computer vision',
    badge: 'Cited in 2022 Paper',
    href: 'https://www.kaggle.com/code/delllectron/fire-detection-computer-vision',
    drawing: 'M43 69c-18-17 3-29 10-47 3 14 15 16 14 30 9-5 11-12 11-17 20 26 9 39-18 39-7 0-12-1-17-5Z',
  },
  {
    title: 'Finding a face in the noise',
    description: 'Classical face detection with Haar cascades.',
    category: 'Pattern recognition',
    href: 'https://www.kaggle.com/delllectron',
    drawing:
      'M60 15a22 29 0 1 0 0 58a22 29 0 1 0 0-58M46 36h8m12 0h8M60 38v12l4 2M50 60q10 5 20 0M22 17v-7h10m56 0h10v7m0 56v7H88m-56 0H22v-7',
  },
  {
    title: 'What a sound is made of',
    description: 'Feature extraction and the structure hidden in audio.',
    category: 'Signal processing',
    href: 'https://www.kaggle.com/delllectron',
    drawing:
      'm8 45 5-4 5 10 5-17 5 23 5-36 5 48 5-39 5 29 5-48 5 61 5-51 5 40 5-29 5 19 5-14 5 9 5-6 5 4 5-2',
  },
];

export const archiveArtifacts = [
  {
    code: 'HW-01',
    stack: 'C++ · MCU',
    name: 'g4-pressure-transducer',
    summary: 'Microcontroller firmware sampling high-speed pipe pressure transients.',
    href: 'https://github.com/iamwendellbalagot/g4-pressure-transducer',
  },
  {
    code: 'FD-02',
    stack: 'Python · Telemetry',
    name: 'water-hammer-app',
    summary: 'Desktop analyzer for water hammer surge waves in fluid pipelines.',
    href: 'https://github.com/iamwendellbalagot/water-hammer-app',
  },
  {
    code: 'GT-03',
    stack: 'Python · Sensors',
    name: 'PlateLoadTest & sieve-machine',
    summary: 'Soil bearing capacity curves and aggregate mesh retention analysis.',
    href: 'https://github.com/iamwendellbalagot/PlateLoadTest',
  },
  {
    code: 'CV-04',
    stack: 'CNN · React · Python',
    name: 'pneumonia-detection',
    summary: 'Chest X-ray convolutional classifier with decoupled inference backend.',
    href: 'https://github.com/iamwendellbalagot/pneumonia-detection-frontend',
  },
  {
    code: 'KG-05',
    stack: 'Kaggle · @delllectron',
    name: 'mykagglenotebooks',
    summary: '40k+ views across vision & signal notebooks; fire detection referenced in 2022 research.',
    href: 'https://www.kaggle.com/delllectron',
  },
] as const;

export const experience = [
  {
    company: 'Trend AI',
    dates: 'MAY 2025 — PRESENT',
    current: true,
    domain: 'Cybersecurity',
    role: 'Senior Software Engineer · Research & Development',
    note: 'Trend Micro Philippines, Inc., as listed in my 2025 CV.',
    description:
      'Working on distributed systems, cloud infrastructure, and AI integration in cybersecurity, alongside threat researchers in Taiwan.',
  },
  {
    company: 'Samsung Research',
    dates: 'AUG 2023 — MAY 2025',
    current: false,
    domain: 'AI & systems',
    role: 'Senior Software Engineer · System Structure Design',
    description:
      'Joined the Server Solutions Lab and worked on distributed systems and AI prototypes with engineering and research teams in the Philippines, United States, South Korea, Russia, Ukraine, and India.',
  },
  {
    company: 'QuadX',
    dates: 'FEB 2021 — AUG 2023',
    current: false,
    domain: 'Commerce & logistics',
    role: 'Junior → Senior Software Engineer',
    description:
      'Joined the early engineering team behind GoGo Xpress. Built and maintained commerce and delivery software, including payment, fulfillment, finance, rider operations, and identity workflows.',
  },
  {
    company: 'Independent',
    dates: 'NOV 2018 — JAN 2021',
    current: false,
    domain: 'Hardware × software',
    role: 'Freelance Engineer',
    description:
      'Connected software to the physical world: real-time sensor visualizations, soil-testing tools, pressure-monitoring applications, and a remotely controlled land drone.',
  },
];

export interface AdventureSlide {
  frame: string;
  tag: string;
  title: string;
  caption: string;
  location: string;
  image?: string;
  motif: string;
}

export const adventures: ReadonlyArray<AdventureSlide> = [
  {
    frame: '01',
    tag: 'TRAIL // HIGHLAND',
    title: 'Mountain ridge slot',
    caption: 'Drop a favorite summit, trail run, or ridge-line photo here.',
    location: 'Mountains · Outdoor',
    motif:
      'M24 148 92 78l44 42 58-68 62 72 48-34 56 58M24 148h336M284 44a16 16 0 1 0 32 0a16 16 0 1 0-32 0',
  },
  {
    frame: '02',
    tag: 'COAST // HORIZON',
    title: 'Coastline & road slot',
    caption: 'Built for coastal rides, sea views, and open-road stops.',
    location: 'Coast · Ride',
    motif:
      'M24 96h336M44 118q46-14 92 0t92 0 92 0M64 140q42-10 84 0t84 0 84 0M150 96a30 30 0 0 1 60 0',
  },
  {
    frame: '03',
    tag: 'CITY // AFTER HOURS',
    title: 'Late-night street slot',
    caption: 'Alleys, rain reflections, ramen counters, and quiet city walks.',
    location: 'Taiwan · Night',
    motif:
      'M48 148V74h48v74M112 148V48h64v100M194 148V64h54v84M266 148V88h56v60M130 74h28m-28 20h28m-28 20h28M212 88h18m-18 20h18M24 148h336',
  },
  {
    frame: '04',
    tag: 'TRANSIT // ISLAND',
    title: 'Train & travel slot',
    caption: 'Tickets, window seats, and weekends out of the city.',
    location: 'Rail · Transit',
    motif:
      'M40 132h300M64 132l18-16M296 132l-18-16M92 52h176a16 16 0 0 1 16 16v48H76V68a16 16 0 0 1 16-16Zm16 20h52v28h-52V72Zm72 0h52v28h-52V72Zm72 0h28v28h-28V72Z',
  },
  {
    frame: '05',
    tag: 'BENCH // OFF-CLOCK',
    title: 'Workbench & craft slot',
    caption: 'Hardware builds, field cameras, coffee, and weekend experiments.',
    location: 'Bench · Craft',
    motif:
      'M86 50h188v90H86zM118 50V30m32 20V30m32 20V30m32 20V30m32 20V30M118 140v20m32-20v20m32-20v20m32-20v20m32-20v20M144 80h72v30h-72z',
  },
];
