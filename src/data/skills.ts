export interface SkillCardItem {
  name: string;
  category:
    | 'Frontend'
    | 'Backend'
    | 'Programming Languages'
    | 'Databases'
    | 'AI & Generative AI'
    | 'Voice AI'
    | 'Tools & Platforms';
  usage: string;
}

export const skillFilterCategories = [
  'All',
  'Frontend',
  'Backend',
  'Programming Languages',
  'Databases',
  'AI & Generative AI',
  'Voice AI',
  'Tools & Platforms',
] as const;

export const skillCards: SkillCardItem[] = [
  // Programming Languages
  {
    name: 'Python',
    category: 'Programming Languages',
    usage: 'Powers FastAPI backends, RAG pipelines, and AI integrations in AgriVoice AI and AIAdvisory.',
  },
  {
    name: 'Java',
    category: 'Programming Languages',
    usage: 'Core language for object-oriented programming and computer science coursework.',
  },
  {
    name: 'JavaScript',
    category: 'Programming Languages',
    usage: 'Drives interactive web experiences and Node.js backend logic across full-stack projects.',
  },
  {
    name: 'TypeScript',
    category: 'Programming Languages',
    usage: 'Ensures type-safe UI architecture in SmartRoutes and the AIAdvisory PWA.',
  },
  {
    name: 'SQL',
    category: 'Programming Languages',
    usage: 'Used for relational schema design, queries, and database fundamentals.',
  },

  // Frontend
  {
    name: 'React.js',
    category: 'Frontend',
    usage: 'Primary UI framework across QuickShow, SmartRoutes, AgriVoice AI, and AIAdvisory.',
  },
  {
    name: 'Next.js',
    category: 'Frontend',
    usage: 'Full-stack React framework explored for structured routing and modern web apps.',
  },
  {
    name: 'Vite',
    category: 'Frontend',
    usage: 'Fast build tooling and dev server configured for SmartRoutes and this portfolio.',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    usage: 'Utility-first CSS styling for responsive, clean UI systems in SmartRoutes.',
  },
  {
    name: 'Three.js',
    category: 'Frontend',
    usage: 'Powers interactive 3D digital-twin visualization inside SmartRoutes.',
  },
  {
    name: 'HTML5',
    category: 'Frontend',
    usage: 'Accessible semantic document structure across web projects.',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    usage: 'Responsive layout grids, transitions, and polished cross-device styling.',
  },

  // Backend
  {
    name: 'FastAPI',
    category: 'Backend',
    usage: 'Builds high-speed Python API endpoints for AgriVoice AI and AIAdvisory.',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    usage: 'Runtime environment powering the QuickShow booking platform backend.',
  },
  {
    name: 'Express.js',
    category: 'Backend',
    usage: 'Structures REST endpoints and MongoDB integration inside QuickShow.',
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    usage: 'Connects React frontends cleanly to backend services, voice APIs, and databases.',
  },

  // Databases
  {
    name: 'MongoDB',
    category: 'Databases',
    usage: 'Stores movie listings, showtimes, and booking records for QuickShow.',
  },
  {
    name: 'Supabase',
    category: 'Databases',
    usage: 'Managed database and backend data layer supporting AIAdvisory.',
  },
  {
    name: 'PostgreSQL',
    category: 'Databases',
    usage: 'Relational database engine for structured data modeling and SQL practice.',
  },
  {
    name: 'ChromaDB',
    category: 'Databases',
    usage: 'Vector store enabling semantic retrieval inside the AIAdvisory RAG pipeline.',
  },
  {
    name: 'Convex',
    category: 'Databases',
    usage: 'Reactive backend and real-time data layer powering SmartRoutes.',
  },

  // AI & Generative AI
  {
    name: 'Generative AI',
    category: 'AI & Generative AI',
    usage: 'Applied to build practical user guidance across agriculture and mobility apps.',
  },
  {
    name: 'LLMs',
    category: 'AI & Generative AI',
    usage: 'Language models powering contextual Q&A and smart driving insights.',
  },
  {
    name: 'RAG',
    category: 'AI & Generative AI',
    usage: 'Grounds AIAdvisory answers using retrieved multilingual agricultural documents.',
  },
  {
    name: 'LangChain',
    category: 'AI & Generative AI',
    usage: 'Connects prompt workflows and ChromaDB retrieval inside AIAdvisory.',
  },
  {
    name: 'Gemini AI',
    category: 'AI & Generative AI',
    usage: 'Provides intelligent route and journey assistance inside SmartRoutes.',
  },

  // Voice AI
  {
    name: 'Gnani Prisma V3.0',
    category: 'Voice AI',
    usage: 'Speech recognition supporting 5 languages inside AgriVoice AI.',
  },
  {
    name: 'Gnani Timbre',
    category: 'Voice AI',
    usage: 'Voice synthesis delivering audio responses in AgriVoice AI (~6–7s round-trip).',
  },
  {
    name: 'Speech Recognition',
    category: 'Voice AI',
    usage: 'Enables farmers to ask questions naturally using spoken audio.',
  },
  {
    name: 'Voice Synthesis',
    category: 'Voice AI',
    usage: 'Returns spoken responses for accessible, voice-first user experiences.',
  },

  // Tools & Platforms
  {
    name: 'Git',
    category: 'Tools & Platforms',
    usage: 'Branching, version control, and collaborative commits across all projects.',
  },
  {
    name: 'GitHub',
    category: 'Tools & Platforms',
    usage: 'Hosts repositories, pull requests, and GSSoC ’26 open-source collaboration.',
  },
  {
    name: 'VS Code',
    category: 'Tools & Platforms',
    usage: 'Primary development environment for React, TypeScript, and Python.',
  },
  {
    name: 'Postman',
    category: 'Tools & Platforms',
    usage: 'API testing and payload debugging during backend development.',
  },
  {
    name: 'Vercel',
    category: 'Tools & Platforms',
    usage: 'Hosts deployed frontend builds including AgriVoice AI.',
  },
  {
    name: 'Render',
    category: 'Tools & Platforms',
    usage: 'Cloud hosting for QuickShow frontend and the SmartRoutes backend API.',
  },
];
