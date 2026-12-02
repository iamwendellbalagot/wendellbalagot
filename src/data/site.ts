export const identity = {
  name: 'Wendell Balagot',
  fullName: 'John Wendell Balagot',
  role: 'Senior Software Engineer',
  location: 'Taiwan',
  origin: 'Tarlac City, Philippines',
  timezone: 'Asia/Taipei',
  email: 'wendellbalagotjwb@gmail.com',
  phone: '+63 976 285 8674',
  github: 'https://github.com/iamwendellbalagot',
  linkedin: 'https://www.linkedin.com/in/iamwendellbalagot',
  kaggle: 'https://www.kaggle.com/delllectron',
  resumePdf: '/Wendell_Balagot_Resume.pdf',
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

export type AdventureTone = 'alpine' | 'coast' | 'night' | 'transit' | 'bench';

export interface AdventureSlide {
  frame: string;
  tag: string;
  tone: AdventureTone;
  stamp: string;
  title: string;
  caption: string;
  location: string;
  image?: string;
  /** Primary silhouette path in 240x320 portrait viewBox (also shown in miniature contact strip) */
  motif: string;
  /** Secondary depth contours / architectural highlights in 240x320 portrait viewBox */
  detail: string;
}

export const adventures: ReadonlyArray<AdventureSlide> = [
  {
    frame: '01',
    tag: 'TRAIL // SUMMIT',
    tone: 'alpine',
    stamp: '3:4 · HIGHLAND',
    title: 'Mountain ridge summit',
    caption: 'Misty green volcanic ridges and stone steps high above Taipei.',
    location: 'Yangmingshan · Taiwan',
    image: '/assets/adventures/01.webp',
    motif:
      'M16 232 68 148l34 38 46-88 42 74 34-26v86M16 232h208M174 62a18 18 0 1 0 36 0 18 18 0 1 0-36 0',
    detail:
      'M40 250q44-16 86 0t74-6M148 98l-16 42 18 22-14 36M52 104h38m12-18h28M16 266h208',
  },
  {
    frame: '02',
    tag: 'TRAIL // RIDGE',
    tone: 'alpine',
    stamp: '3:4 · RIDGE LINE',
    title: 'Highland trail descent',
    caption: 'Narrow ridge trail winding through silvergrass toward the city skyline.',
    location: 'Taipei Basin · Taiwan',
    image: '/assets/adventures/02.webp',
    motif:
      'M16 232 68 148l34 38 46-88 42 74 34-26v86M16 232h208M174 62a18 18 0 1 0 36 0 18 18 0 1 0-36 0',
    detail:
      'M40 250q44-16 86 0t74-6M148 98l-16 42 18 22-14 36M52 104h38m12-18h28M16 266h208',
  },
  {
    frame: '03',
    tag: 'COAST // GEOPARK',
    tone: 'coast',
    stamp: '3:4 · NORTHERN CAPE',
    title: 'Yehliu coastal formation',
    caption: 'Sunlit sandstone hoodoo and coastal boardwalk along the northern cape.',
    location: 'Yehliu · Taiwan',
    image: '/assets/adventures/03.webp',
    motif:
      'M20 128h200M88 128a32 32 0 0 1 64 0M24 252c46-32 82-46 58-76-18-22-10-38 22-48M204 252c-52-36-78-54-56-82 14-18 8-32-12-42',
    detail:
      'M34 152q44-12 88 0t84 0M28 178q48-10 92 0t92 0M116 142v106',
  },
  {
    frame: '04',
    tag: 'RIDE // RIVERSIDE',
    tone: 'transit',
    stamp: '3:4 · CYCLING',
    title: 'Riverside YouBike ride',
    caption: 'Clear blue-sky morning cycling along the elevated riverfront path.',
    location: 'Taipei · Cycling',
    image: '/assets/adventures/04.webp',
    motif:
      'M56 58h128a24 24 0 0 1 24 24v124a24 24 0 0 1-24 24H56a24 24 0 0 1-24-24V82a24 24 0 0 1 24-24ZM32 172c46-22 84-20 116-4 28 14 44 8 60 0',
    detail:
      'M52 106q68-22 136-10M78 192l34-30M158 192l-28-26M64 252h112',
  },
  {
    frame: '05',
    tag: 'ALPINE // DAWN',
    tone: 'alpine',
    stamp: '3:4 · FIRST LIGHT',
    title: 'Sea of clouds at dawn',
    caption: 'Early morning mist settling across mountain peaks before sunrise.',
    location: 'Alishan · Taiwan',
    image: '/assets/adventures/05.webp',
    motif:
      'M16 232 68 148l34 38 46-88 42 74 34-26v86M16 232h208M174 62a18 18 0 1 0 36 0 18 18 0 1 0-36 0',
    detail:
      'M40 250q44-16 86 0t74-6M148 98l-16 42 18 22-14 36',
  },
  {
    frame: '06',
    tag: 'ALPINE // MORNING',
    tone: 'coast',
    stamp: '3:4 · CLOUD LINE',
    title: 'Cloud-line village',
    caption: 'Crisp blue morning light over timber stairs and low-hanging mountain clouds.',
    location: 'Alishan · Taiwan',
    image: '/assets/adventures/06.webp',
    motif:
      'M56 58h128a24 24 0 0 1 24 24v124a24 24 0 0 1-24 24H56a24 24 0 0 1-24-24V82a24 24 0 0 1 24-24ZM32 172c46-22 84-20 116-4 28 14 44 8 60 0',
    detail:
      'M52 106q68-22 136-10M64 252h112m-84 14h56',
  },
  {
    frame: '07',
    tag: 'FOREST // TRAIL',
    tone: 'transit',
    stamp: '3:4 · WOODLAND',
    title: 'Cedar forest sunbeams',
    caption: 'Warm morning light filtering through tall cypress and mossy stone steps.',
    location: 'Highland · Forest',
    image: '/assets/adventures/07.webp',
    motif:
      'M16 232 68 148l34 38 46-88 42 74 34-26v86M16 232h208',
    detail:
      'M40 250q44-16 86 0t74-6M16 266h208',
  },
  {
    frame: '08',
    tag: 'STUDIO // SOUND',
    tone: 'night',
    stamp: '3:4 · SESSION',
    title: 'After-hours band jam',
    caption: 'Late-night rehearsal session on guitars, keys, and drums.',
    location: 'Studio · Music',
    image: '/assets/adventures/08.webp',
    motif:
      'M52 82h136a14 14 0 0 1 14 14v64a14 14 0 0 1-14 14H52a14 14 0 0 1-14-14V96a14 14 0 0 1 14-14Zm46 0 8-16h28l8 16M96 128a24 24 0 1 0 48 0 24 24 0 1 0-48 0',
    detail:
      'M108 128a12 12 0 1 0 24 0 12 12 0 1 0-24 0M56 206h128v46H56z',
  },
  {
    frame: '09',
    tag: 'TRAVEL // HARBOR',
    tone: 'coast',
    stamp: '3:4 · WATERFRONT',
    title: 'Lakeside dome',
    caption: 'Afternoon light beside the turquoise dome and waterfront promenade.',
    location: 'Kota Kinabalu · Malaysia',
    image: '/assets/adventures/09.webp',
    motif:
      'M24 250V74l58-20v196M216 250V66l-56 22v162M104 250l12-136h10l12 136',
    detail:
      'M54 236h132',
  },
  {
    frame: '10',
    tag: 'COAST // ISLAND',
    tone: 'coast',
    stamp: '3:4 · SHORELINE',
    title: 'Clear bay shoreline',
    caption: 'Calm turquoise cove, white coral sand, and boats anchored offshore.',
    location: 'Island · Malaysia',
    image: '/assets/adventures/10.webp',
    motif:
      'M20 128h200M88 128a32 32 0 0 1 64 0M24 252c46-32 82-46 58-76-18-22-10-38 22-48M204 252c-52-36-78-54-56-82 14-18 8-32-12-42',
    detail:
      'M34 152q44-12 88 0t84 0M28 178q48-10 92 0t92 0',
  },
  {
    frame: '11',
    tag: 'WATER // CANYON',
    tone: 'bench',
    stamp: '3:4 · FALLS',
    title: 'Behind the falls',
    caption: 'Tucked under the rock ledge right behind the cascading waterfall.',
    location: 'Falls · Outdoor',
    image: '/assets/adventures/11.webp',
    motif:
      'M20 128h200M88 128a32 32 0 0 1 64 0M24 252c46-32 82-46 58-76-18-22-10-38 22-48',
    detail:
      'M34 152q44-12 88 0t84 0M28 178q48-10 92 0t92 0',
  },
  {
    frame: '12',
    tag: 'TRAVEL // PAVILION',
    tone: 'bench',
    stamp: '3:4 · SANCTUARY',
    title: 'Elephant pavilion stop',
    caption: 'Morning visit under the carved wooden eaves at the elephant pavilion.',
    location: 'Thailand · Travel',
    image: '/assets/adventures/12.webp',
    motif:
      'M56 58h128a24 24 0 0 1 24 24v124a24 24 0 0 1-24 24H56a24 24 0 0 1-24-24V82a24 24 0 0 1 24-24Z',
    detail:
      'M52 106q68-22 136-10M64 252h112',
  },
  {
    frame: '13',
    tag: 'TRAVEL // TEMPLE',
    tone: 'night',
    stamp: '3:4 · COURTYARD',
    title: 'Golden temple spires',
    caption: 'Bright afternoon sunlight across the golden spires and temple courtyard.',
    location: 'Thailand · Travel',
    image: '/assets/adventures/13.webp',
    motif:
      'M24 250V74l58-20v196M216 250V66l-56 22v162M104 250l12-136h10l12 136',
    detail:
      'M54 236h132',
  },
  {
    frame: '14',
    tag: 'LAKE // BOARDWALK',
    tone: 'coast',
    stamp: '3:4 · LAKESIDE',
    title: 'Sun Moon Lake boardwalk',
    caption: 'Crisp blue skies and mountain reflections along the lakeside promenade.',
    location: 'Sun Moon Lake · Taiwan',
    image: '/assets/adventures/14.webp',
    motif:
      'M20 128h200M88 128a32 32 0 0 1 64 0M24 252c46-32 82-46 58-76',
    detail:
      'M34 152q44-12 88 0t84 0',
  },
];

export const resumeData = {
  summary:
    'Senior Software Engineer with 7+ years of experience building AI-driven systems, cybersecurity R&D platforms, and distributed cloud applications. Currently engineering threat detection infrastructure and applied AI workflows at TrendAI (Trend Micro) in Taiwan.',
  skillGroups: [
    {
      label: 'AI & Applied ML',
      items: ['LLM Integration', 'RAG', 'Agentic Workflows', 'PyTorch', 'TensorFlow', 'ComfyUI', 'Computer Vision (CNNs)'],
    },
    {
      label: 'Languages',
      items: ['TypeScript', 'Python', 'Java', 'JavaScript', 'C++', 'Kotlin', 'PHP'],
    },
    {
      label: 'Systems & Full-Stack',
      items: ['React', 'Next.js', 'Node.js', 'Spring Boot', 'FastAPI / Flask', 'Elasticsearch', 'PWAs'],
    },
    {
      label: 'Cloud & Infrastructure',
      items: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'GitHub Actions', 'Apache Superset'],
    },
  ],
  roles: [
    {
      company: 'TrendAI (Trend Micro)',
      legalEntity: 'Trend Micro Philippines, Inc. · Taiwan R&D',
      title: 'Senior Software Engineer, Research & Development',
      dates: 'May 2025 — Present',
      location: 'Taiwan / Philippines',
      current: true,
      bullets: [
        'Engineer threat detection services and AI-assisted security workflows within a research-driven Threat Detection Team in Taiwan.',
        'Own and enhance an Advanced Persistent Threat (APT) dashboard delivering attack intelligence, vulnerability reporting, and client risk posture.',
        'Architect and operate cloud infrastructure, backend services, and frontend dashboards for high reliability, scalability, and security.',
      ],
    },
    {
      company: 'Samsung Research',
      legalEntity: 'Server Solutions Lab · Global R&D',
      title: 'Senior Software Engineer, System Structure Design',
      dates: 'Aug 2023 — May 2025',
      location: 'Philippines & Korea',
      current: false,
      bullets: [
        'Built AI proof-of-concept systems with global R&D teams (Korea, US, Russia, Ukraine, India), including ComfyUI and open-source LLM pipelines for ADHD video/audio generation.',
        'Co-developed an Apache Superset executive analytics platform for Bixby and Samsung products featuring Samsung SSO, custom visualizations, and automated reporting.',
        'Engineered an internal Elasticsearch + React code search platform across Samsung Research, alongside distributed Spring Boot and Flask microservices on AWS/GCP.',
        'Automated infrastructure monitoring and GitHub Actions CI/CD pipelines for the Samsung Open Source Conference (SOSCON).',
      ],
    },
    {
      company: 'QuadX Inc. (GoGo Xpress)',
      legalEntity: 'Promoted from Junior to Senior Software Engineer (Mar 2022)',
      title: 'Senior Software Engineer',
      dates: 'Feb 2021 — Aug 2023',
      location: 'Philippines',
      current: false,
      bullets: [
        'Scaled the nationwide GoGo Xpress delivery PWA, leading payment (GCash) and partner (foodpanda) integrations and merchant storefront features.',
        'Delivered cross-platform finance and KYC compliance systems, helped launch the GoGo Xpress Shopify COD app, and mentored junior engineers.',
      ],
    },
    {
      company: 'Independent / Freelance Engineer',
      legalEntity: 'Hardware × Software Systems',
      title: 'Embedded & Full-Stack Software Engineer',
      dates: 'Nov 2018 — Jan 2021',
      location: 'Philippines',
      current: false,
      bullets: [
        'Built hardware-integrated telemetry and diagnostic software (Arduino/Raspberry Pi, Python/Flask, Plotly.js) for real-time industrial sensor analysis and a Wi-Fi-controlled land drone.',
      ],
    },
  ],
  selectedWork: [
    {
      name: 'Rook & Laplace',
      tag: 'Agent Systems · IDE',
      detail: 'Codebase-aware coding agent with long-horizon context and an interactive workspace for human–agent software engineering.',
    },
    {
      name: 'PLYTH',
      tag: 'Applied Probability',
      detail: 'Mathematical decision engine applying probability theory for structured reasoning and uncertainty-aware action selection in AI agents.',
    },
    {
      name: 'RastJS',
      tag: 'Rendering Internals',
      detail: 'JavaScript UI library implementing interruptible fiber-style rendering, reusable components, and a custom Webpack CLI.',
    },
    {
      name: 'Fire Detection with CNNs (Kaggle)',
      tag: 'Cited in 2022 Paper · 40k+ Views',
      detail: 'Computer vision notebook on Kaggle (@delllectron) referenced in a 2022 published research paper.',
    },
    {
      name: 'Pneumonia Detection App',
      tag: 'React · Flask · TensorFlow',
      detail: 'Diagnostic web tool backed by a multi-layer CNN trained on 7,000+ chest X-ray images.',
    },
  ],
  education: {
    degree: 'B.S. in Electronics Engineering',
    school: 'Tarlac State University',
    location: 'Tarlac City, Philippines',
    dates: '2014 — 2019',
  },
  certifications: [
    { name: 'Practical Machine Learning', issuer: 'Johns Hopkins University' },
    { name: 'Full-Stack Web & Mobile Development (React, Angular, React Native, Node.js)', issuer: 'HKUST' },
    { name: 'Advanced Linux · DevOps CI/CD · GCP & BigQuery', issuer: 'Udemy' },
  ],
} as const;
