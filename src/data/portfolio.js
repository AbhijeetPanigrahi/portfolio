export const PROFILE = {
  name: 'Abhijeet Panigrahi',
  role: 'Software Engineer',
  availability: 'Open to Full-time Roles & Internships',
  avatar: '/assets/avatar.jpg',
  about:
    'Computer Science graduate interested in building scalable applications, exploring AI engineering, and solving real-world problems through technology.',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/AbhijeetPanigrahi',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abhijeet-panigrahi/',
    },
    {
      id: 'x',
      label: 'X',
      href: 'https://x.com/A_Panigrahi23',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/abhijeet.codes/',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      href: 'https://www.youtube.com/@AbhijeetPanigrahi26/shorts',
    },
    {
      id: 'mail',
      label: 'Mail',
      href: 'mailto:abhijeetpanigrahi912@gmail.com',
    },
  ],
};

export const SKILLS = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'Node.js', 'Express.js'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Supabase'],
  },
  {
    category: 'AI Engineering',
    items: ['LLM APIs', 'AI integration', 'Gemini API'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Docker', 'Postman'],
  },
  {
    category: 'Testing',
    items: ['Vitest', 'Playwright'],
  },
];

export const PROJECTS = [
  {
    id: 'recallbridge-ai',
    title: 'RecallBridge AI',
    badge: 'Featured Project',
    category: 'AI + Full Stack',
    subtitle: 'AI + Full Stack',
    tags: ['AI + Full Stack', 'FastAPI'],
    image: '/assets/recallbridge-cover.jpg',
    year: '2025',
    summary:
      'An AI-powered recognition and memory companion connecting enrolled faces with rich personal profiles and live conversational context during real-time interactions.',
    problem:
      'Remembering faces, names, and personal context across meetups, events, and fast-paced introductions is difficult — fragmented notes rarely surface when you actually need them.',
    solution:
      'RecallBridge AI links enrolled facial embeddings with structured profiles and personal context, surfacing who someone is, where you met, and recent conversation topics the moment they appear.',
    features: [
      {
        title: 'Face Enrollment',
        description:
          'Multi-angle face capture and embedding pipeline that encodes facial landmarks into normalized vectors paired with a person profile.',
      },
      {
        title: 'Face Recognition',
        description:
          'Real-time frame sampling and cosine-similarity matching against stored embeddings with tuned confidence thresholds to prevent false matches.',
      },
      {
        title: 'Profile & Context Management',
        description:
          'Structured contact cards capturing relationship tags, where you met, shared interests, and editable conversation notes.',
      },
      {
        title: 'Live Context Retrieval',
        description:
          'Low-latency lookup that surfaces relevant memory snippets immediately upon recognition during live interactions.',
      },
    ],
    deepDive: [
      {
        title: 'Architecture & Frontend–Backend Communication',
        description:
          'The React client captures camera frames at adaptive intervals and streams lightweight payloads to a FastAPI backend. FastAPI runs face detection, embedding extraction, and vector similarity lookup against PostgreSQL storage, returning matched profile details and context in a single round trip.',
      },
      {
        title: 'Challenges & How They Were Solved',
        description:
          'Streaming unthrottled frames caused bandwidth spikes and UI flicker. I added client-side face-presence gating, adaptive frame throttling, and confidence hysteresis so context cards stay responsive and stable across changing lighting and angles.',
      },
    ],
    screenshots: [
      {
        src: '/assets/recallbridge-live.jpg',
        title: 'Live Face Recognition & Context Overlay',
        caption:
          'Real-time camera frame detection paired with an instant memory card showing meeting origin, shared interests, and last conversation notes.',
      },
      {
        src: '/assets/recallbridge-enroll.jpg',
        title: 'Multi-Angle Face Enrollment Studio',
        caption:
          'Guided enrollment workflow capturing front and side angles to compute stable facial embeddings alongside structured context tags.',
      },
      {
        src: '/assets/recallbridge-directory.jpg',
        title: 'People & Context Memory Directory',
        caption:
          'Searchable contact memory vault allowing fast filtering by relationship tags, topics, and recent interaction timelines.',
      },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL', 'AI / Vision'],
    links: {
      liveDemo: 'https://recallbridge-demo.example.com',
      youtubeDemo: 'https://youtube.com',
      github: null,
      githubNote: 'Private repo — public release in progress',
    },
  },
  {
    id: 'dsa-os',
    title: 'DSA_OS',
    badge: 'Full-Stack Application',
    category: 'Full-Stack Application',
    subtitle: 'Full-Stack Application',
    tags: ['Next.js', 'Supabase'],
    image: '/assets/dsaos-cover.jpg',
    year: '2025',
    summary:
      'A structured operating system for Data Structures & Algorithms mastery — replacing ad-hoc spreadsheets with pattern-based learning, spaced-repetition revisions, and measurable progress tracking.',
    problem:
      'Maintaining consistency with LeetCode practice over months is tough; plain checklists go stale quickly and never tell you which algorithmic patterns actually need timed revision.',
    solution:
      'A purpose-built full-stack workspace engineered around spaced-repetition queues, pattern mastery analytics, and structured problem reflections rather than basic CRUD tracking.',
    features: [
      {
        title: 'Problem Tracking',
        description:
          'Log solved problems with difficulty, time spent, intuition notes, edge cases, and direct references.',
      },
      {
        title: 'Revision Management',
        description:
          'Automated review scheduling driven by solve confidence so tricky problems resurface right before recall fades.',
      },
      {
        title: 'Pattern-Based Learning',
        description:
          'Groups problems by underlying algorithmic patterns (Sliding Window, Monotonic Stack, DP, Graphs) rather than isolated IDs.',
      },
      {
        title: 'Progress Tracking',
        description:
          'Visual daily streaks, pattern-level mastery ratios, and consistent readiness metrics for interview prep.',
      },
      {
        title: 'Authentication',
        description:
          'Protected personal workspaces powered by Supabase Auth with strict per-user data isolation.',
      },
    ],
    deepDive: [
      {
        title: 'Technical Architecture',
        description:
          'Built with Next.js App Router and TypeScript for end-to-end type safety across Server Components, route handlers, and interactive Tailwind CSS client views.',
      },
      {
        title: 'Database Design',
        description:
          'Normalized PostgreSQL schema on Supabase connecting users, canonical problems, pattern taxonomies, and revision logs enforced by Row-Level Security (RLS).',
      },
      {
        title: 'Authentication Implementation',
        description:
          'Supabase SSR session cookies paired with Next.js middleware guard protected routes and enforce tenant isolation at both the route and database layers.',
      },
      {
        title: 'Testing & Development Decisions',
        description:
          'Spaced-repetition interval math and state reducers are unit-tested with Vitest, while end-to-end authentication, problem-logging, and revision flows are verified in Playwright.',
      },
    ],
    screenshots: [
      {
        src: '/assets/dsaos-dashboard.jpg',
        title: 'Pattern Mastery & Streak Dashboard',
        caption:
          'High-signal overview tracking solved counts, daily streaks, due revisions, and mastery percentages across core DSA patterns.',
      },
      {
        src: '/assets/dsaos-queue.jpg',
        title: 'Spaced-Repetition Revision Queue',
        caption:
          'Structured problem tracker surfacing confidence ratings, algorithmic pattern tags, and scheduled next-review intervals.',
      },
      {
        src: '/assets/dsaos-patterns.jpg',
        title: 'Pattern-Based Learning & Notes Workspace',
        caption:
          'Split-pane algorithm pattern templates with complexity annotations, pointer diagrams, TypeScript solutions, and Supabase sync.',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vitest', 'Playwright'],
    links: {
      liveDemo: 'https://dsaos-demo.example.com',
      youtubeDemo: null,
      github: 'https://github.com',
      githubNote: null,
    },
  },
];
