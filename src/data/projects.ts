export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  client: string;
  role: string;
  description: string;
  caseStudy: string;
  liveUrl: string;
  thumbnailSlot: string;
}

export interface MemoryRecord {
  id: string;
  author: string;
  note: string;
  coord: [number, number, number];
  timestamp: string;
}

export const ABOUT_COVER_COPY =
  "Hi, I'm Satrio Aril Pangestu—a maker who turns ideas into real, working products fast through vibe coding and AI-assisted workflows.";

export const ABOUT_OPENED_COPY =
  'Using Claude Code, Gemini, GitHub, and Figma, I focus on rapid prototyping, clean design, and real problem-solving—feel free to reach out for internships, freelance projects, or fun collaborations!';

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'project-01',
    index: '01',
    title: 'SignalNote',
    category: 'Web App / Prototype',
    year: '2026',
    client: 'Personal Study',
    role: 'Design & Engineering',
    description:
      'Lightweight structured scratchpad for capturing rough product specs, edge cases, and build checklists.',
    caseStudy:
      'Prototyped to replace scattered markdown tabs during late-night builds. Built with React and TypeScript using Claude Code for rapid state iteration.',
    liveUrl: 'https://github.com',
    thumbnailSlot: '/thumbnails/project-01.jpg',
  },
  {
    id: 'project-02',
    index: '02',
    title: 'Portfolio v1.0',
    category: 'Interactive Portfolio',
    year: '2026',
    client: 'Satrio',
    role: '3D & Frontend',
    description:
      'Three-act WebGL scrollytelling site pairing real-time GLSL shaders with restrained monospace typography.',
    caseStudy:
      'Engineered with React Three Fiber, Lenis smooth scroll, and custom FBM aura shaders calibrated for steady 60fps playback.',
    liveUrl: 'https://github.com',
    thumbnailSlot: '/thumbnails/project-02.jpg',
  },
  {
    id: 'project-03',
    index: '03',
    title: 'Karsa Grid UI',
    category: 'Figma to Code UI',
    year: '2025',
    client: 'Design Study',
    role: 'UI Engineer',
    description:
      'Minimalist layout primitives translating Figma spacing rules and hairline grids directly into Tailwind.',
    caseStudy:
      'Focused on strict zero-radius geometry, keyboard accessibility, and consistent typography scales across desktop and mobile.',
    liveUrl: 'https://figma.com',
    thumbnailSlot: '/thumbnails/project-03.jpg',
  },
  {
    id: 'project-04',
    index: '04',
    title: 'PromptDiff',
    category: 'AI Workflow Tool',
    year: '2025',
    client: 'Open Source',
    role: 'Creator',
    description:
      'Small terminal utility for comparing prompt iterations against TypeScript build and test outcomes.',
    caseStudy:
      'Created to keep AI-assisted coding workflows reproducible—logging diffs, build times, and verification checks per commit.',
    liveUrl: 'https://github.com',
    thumbnailSlot: '/thumbnails/project-04.jpg',
  },
  {
    id: 'project-05',
    index: '05',
    title: 'Motion Lab',
    category: 'Frontend Experiment',
    year: '2025',
    client: 'R&D',
    role: 'Frontend Developer',
    description:
      'Scroll-linked camera spline and particle shader experiments built to study WebGL frame pacing.',
    caseStudy:
      'Benchmarked damped Lenis scroll curves against GPU particle budgets to eliminate main-thread stutters.',
    liveUrl: 'https://github.com',
    thumbnailSlot: '/thumbnails/project-05.jpg',
  },
];

export const INITIAL_MEMORIES: MemoryRecord[] = [
  {
    id: 'm-1',
    author: 'Satrio',
    note: 'First working prototype pushed late at night.',
    coord: [-1.4, 1.25, -1.4],
    timestamp: '2026.12',
  },
  {
    id: 'm-2',
    author: 'Raka',
    note: 'Testing scroll timing and lighting balance.',
    coord: [1.6, 0.95, -2.0],
    timestamp: '2026.12',
  },
  {
    id: 'm-3',
    author: 'Nadia',
    note: 'Refined the mask rim light and camera arc.',
    coord: [0.2, 1.55, -2.4],
    timestamp: '2026.12',
  },
];
