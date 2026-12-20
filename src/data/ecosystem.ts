export type EcosystemLayerKey =
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'voice'
  | 'databases'
  | 'tools';

export interface EcosystemLayer {
  key: EcosystemLayerKey;
  title: string;
  accent: string;
  softBg: string;
  border: string;
}

export interface EcosystemTechNode {
  id: string;
  name: string;
  layer: EcosystemLayerKey;
  usage: string;
}

export interface EcosystemProjectNode {
  id: string;
  name: string;
  scope: 'Individual' | 'Team';
  scopeLabel: string;
  summary: string;
  href: string;
  techIds: string[];
  accent: string;
  softBg: string;
}

export const ecosystemLayers: EcosystemLayer[] = [
  {
    key: 'frontend',
    title: 'Frontend',
    accent: '#0369a1',
    softBg: '#e0f2fe',
    border: '#7dd3fc',
  },
  {
    key: 'backend',
    title: 'Backend and APIs',
    accent: '#0f766e',
    softBg: '#ccfbf1',
    border: '#5eead4',
  },
  {
    key: 'ai',
    title: 'AI and Intelligence',
    accent: '#6d28d9',
    softBg: '#ede9fe',
    border: '#c4b5fd',
  },
  {
    key: 'voice',
    title: 'Voice AI',
    accent: '#047857',
    softBg: '#d1fae5',
    border: '#6ee7b7',
  },
  {
    key: 'databases',
    title: 'Databases and Storage',
    accent: '#4338ca',
    softBg: '#e0e7ff',
    border: '#a5b4fc',
  },
  {
    key: 'tools',
    title: 'Tools and Deployment',
    accent: '#475569',
    softBg: '#f1f5f9',
    border: '#cbd5e1',
  },
];

export const ecosystemTechNodes: EcosystemTechNode[] = [
  // Frontend
  {
    id: 'react',
    name: 'React.js',
    layer: 'frontend',
    usage: 'Primary UI library powering QuickShow, SmartRoutes (React 19), AgriVoice AI, and AIAdvisory.',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    layer: 'frontend',
    usage: 'Modern React framework explored for SSR, routing, and full-stack web architecture.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    layer: 'frontend',
    usage: 'Used for type-safe frontend code across SmartRoutes and the AIAdvisory PWA.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    layer: 'frontend',
    usage: 'Core language for interactive web features, DOM handling, and full-stack apps.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    layer: 'frontend',
    usage: 'Utility-first styling used for responsive layouts in SmartRoutes and portfolio UI.',
  },
  {
    id: 'html5',
    name: 'HTML5',
    layer: 'frontend',
    usage: 'Semantic markup foundation across web interfaces and Cognifyz internship projects.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    layer: 'frontend',
    usage: 'Responsive layouts, custom animations, and accessible visual styling.',
  },
  {
    id: 'vite',
    name: 'Vite',
    layer: 'frontend',
    usage: 'Fast frontend build tool and dev server used in SmartRoutes.',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    layer: 'frontend',
    usage: 'Interactive 3D digital-twin visualization in SmartRoutes with React Three Fiber.',
  },

  // Backend & APIs
  {
    id: 'python',
    name: 'Python',
    layer: 'backend',
    usage: 'Core backend language for FastAPI services in AgriVoice AI and AIAdvisory.',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    layer: 'backend',
    usage: 'High-performance Python API framework powering AgriVoice AI and AIAdvisory.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    layer: 'backend',
    usage: 'Server runtime powering backend logic and API orchestration in QuickShow.',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    layer: 'backend',
    usage: 'REST API framework connecting QuickShow booking workflows with MongoDB.',
  },
  {
    id: 'rest',
    name: 'REST APIs',
    layer: 'backend',
    usage: 'Designed and integrated HTTP endpoints connecting frontends, voice pipelines, and databases.',
  },
  {
    id: 'clerk',
    name: 'Clerk',
    layer: 'backend',
    usage: 'User authentication and session management integrated into QuickShow.',
  },
  {
    id: 'inngest',
    name: 'Inngest',
    layer: 'backend',
    usage: 'Event-driven background workflow orchestration in QuickShow.',
  },
  {
    id: 'tmdb',
    name: 'TMDB API',
    layer: 'backend',
    usage: 'External movie metadata, posters, and listing API powering QuickShow.',
  },
  {
    id: 'osrm',
    name: 'OSRM',
    layer: 'backend',
    usage: 'Open-source routing engine used for route calculations in SmartRoutes.',
  },
  {
    id: 'nominatim',
    name: 'Nominatim',
    layer: 'backend',
    usage: 'Geocoding and location search service integrated into SmartRoutes.',
  },
  {
    id: 'overpass',
    name: 'Overpass API',
    layer: 'backend',
    usage: 'OpenStreetMap geospatial queries for road and point-of-interest data in SmartRoutes.',
  },

  // AI & Intelligence
  {
    id: 'genai',
    name: 'Generative AI',
    layer: 'ai',
    usage: 'Building practical AI-assisted user workflows across agricultural and mobility apps.',
  },
  {
    id: 'llms',
    name: 'LLMs',
    layer: 'ai',
    usage: 'Integrating large language models for contextual guidance and natural-language queries.',
  },
  {
    id: 'langchain',
    name: 'LangChain',
    layer: 'ai',
    usage: 'Orchestrates the Retrieval-Augmented Generation pipeline in AIAdvisory.',
  },
  {
    id: 'rag',
    name: 'RAG',
    layer: 'ai',
    usage: 'Grounds AIAdvisory responses in retrieved agricultural knowledge across 5 languages.',
  },
  {
    id: 'gemini',
    name: 'Gemini AI',
    layer: 'ai',
    usage: 'Powers intelligent route insights and driving assistance inside SmartRoutes.',
  },
  {
    id: 'chromadb',
    name: 'ChromaDB',
    layer: 'ai',
    usage: 'Vector database storing and retrieving embedded documents for AIAdvisory RAG.',
  },

  // Voice AI
  {
    id: 'prisma-v3',
    name: 'Gnani Prisma V3.0',
    layer: 'voice',
    usage: 'Speech-to-text recognition supporting 5 languages inside AgriVoice AI.',
  },
  {
    id: 'timbre',
    name: 'Gnani Timbre',
    layer: 'voice',
    usage: 'Voice synthesis generating audio responses in AgriVoice AI (~6–7s round-trip).',
  },
  {
    id: 'speech-rec',
    name: 'Speech Recognition',
    layer: 'voice',
    usage: 'Enables accessible spoken-query input for farmers in multilingual agriculture apps.',
  },
  {
    id: 'voice-synth',
    name: 'Voice Synthesis',
    layer: 'voice',
    usage: 'Converts AI guidance into clear spoken audio feedback for voice-first UX.',
  },

  // Databases & Storage
  {
    id: 'mongodb',
    name: 'MongoDB',
    layer: 'databases',
    usage: 'Document database storing movies, showtimes, and booking records in QuickShow.',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    layer: 'databases',
    usage: 'Managed database and backend data services integrated into AIAdvisory.',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    layer: 'databases',
    usage: 'Relational database design and SQL querying for structured application data.',
  },
  {
    id: 'convex',
    name: 'Convex',
    layer: 'databases',
    usage: 'Reactive backend and database layer supporting SmartRoutes.',
  },

  // Tools & Deployment
  {
    id: 'git',
    name: 'Git',
    layer: 'tools',
    usage: 'Version control, branching, and collaborative commit workflows across projects.',
  },
  {
    id: 'github',
    name: 'GitHub',
    layer: 'tools',
    usage: 'Repository hosting, pull requests, and open-source collaboration in GSSoC ’26.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    layer: 'tools',
    usage: 'Primary code editor for full-stack TypeScript, React, and Python development.',
  },
  {
    id: 'postman',
    name: 'Postman',
    layer: 'tools',
    usage: 'Testing and debugging REST API endpoints during backend integration.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    layer: 'tools',
    usage: 'Frontend deployment hosting for web applications including AgriVoice AI.',
  },
  {
    id: 'render',
    name: 'Render',
    layer: 'tools',
    usage: 'Cloud hosting for QuickShow frontend and the SmartRoutes backend API service.',
  },
];

// STRICT, ACCURATE project-to-technology connections (only technologies actually used in each project!)
export const ecosystemProjects: EcosystemProjectNode[] = [
  {
    id: 'quickshow',
    name: 'QuickShow',
    scope: 'Individual',
    scopeLabel: 'Individual Project',
    summary:
      'Full-stack movie ticket booking platform with movie discovery, showtimes, authentication, and event-driven workflows.',
    href: '#projects',
    techIds: [
      'react',
      'nodejs',
      'expressjs',
      'mongodb',
      'clerk',
      'inngest',
      'tmdb',
    ],
    accent: '#be123c',
    softBg: '#ffe4e6',
  },
  {
    id: 'smartroutes',
    name: 'SmartRoutes',
    scope: 'Individual',
    scopeLabel: 'Individual Project',
    summary:
      'AI-powered driving intelligence platform featuring route planning, geospatial lookup, and interactive 3D digital-twin views.',
    href: '#projects',
    techIds: [
      'react',
      'typescript',
      'vite',
      'tailwind',
      'convex',
      'gemini',
      'osrm',
      'nominatim',
      'overpass',
      'threejs',
    ],
    accent: '#0369a1',
    softBg: '#e0f2fe',
  },
  {
    id: 'agrivoice-ai',
    name: 'AgriVoice AI',
    scope: 'Individual',
    scopeLabel: 'Individual Project',
    summary:
      'Voice-enabled multilingual agricultural assistant supporting 5 languages with Gnani Prisma V3.0 STT and Timbre TTS (~6–7s response time).',
    href: '#projects',
    techIds: [
      'react',
      'python',
      'fastapi',
      'rest',
      'prisma-v3',
      'timbre',
    ],
    accent: '#047857',
    softBg: '#d1fae5',
  },
  {
    id: 'aiadvisory',
    name: 'AIAdvisory',
    scope: 'Team',
    scopeLabel: 'Team Project · Infosys Springboard 7.0',
    summary:
      'Multilingual smart farming assistant supporting voice and text queries in up to 5 languages with a LangChain + ChromaDB RAG pipeline.',
    href: '#projects',
    techIds: [
      'react',
      'typescript',
      'python',
      'fastapi',
      'langchain',
      'rag',
      'chromadb',
      'supabase',
    ],
    accent: '#0f766e',
    softBg: '#ccfbf1',
  },
];

export interface JourneyMilestone {
  step: string;
  title: string;
  detail: string;
  period?: string;
}

export const developmentJourney: JourneyMilestone[] = [
  {
    step: '01',
    title: 'Computer Science & Engineering at Amrita Vishwa Vidyapeetham',
    detail: 'Building core foundations in algorithms, databases, operating systems, and software engineering.',
    period: '2024–2028',
  },
  {
    step: '02',
    title: 'Full-Stack Application Development',
    detail: 'Growing from responsive frontend interfaces into complete API, database, and cloud-deployed systems.',
  },
  {
    step: '03',
    title: 'Infosys Springboard Virtual Internship 7.0',
    detail: 'Collaborating in a structured internship cohort focused on practical software engineering.',
  },
  {
    step: '04',
    title: 'AIAdvisory Team Project',
    detail: 'Contributing to frontend/PWA development, multilingual localization, and RAG backend integration.',
  },
  {
    step: '05',
    title: 'Individual AgriVoice AI Development',
    detail: 'Built a voice-first agricultural assistant integrating Gnani Prisma V3.0 and Gnani Timbre across 5 languages.',
  },
  {
    step: '06',
    title: 'SmartRoutes Development',
    detail: 'Engineered an AI driving intelligence platform with Convex, Gemini AI, OpenStreetMap APIs, and Three.js.',
  },
  {
    step: '07',
    title: 'QuickShow Development',
    detail: 'Built a full-stack movie ticket booking platform using React.js, Node.js, Express.js, MongoDB, Clerk, and Inngest.',
  },
  {
    step: '08',
    title: 'Prachurya Tech Community – Tech Lead',
    detail: 'Leading technical community initiatives, collaborative projects, and peer developer learning.',
  },
  {
    step: '09',
    title: 'GSSoC ’26 Participation',
    detail: 'Contributing to open-source software through collaborative Git and GitHub pull request workflows.',
  },
  {
    step: '10',
    title: 'HackerRank Orchestrate Participation',
    detail: 'Participating in the December 2026 HackerRank Orchestrate event.',
    period: 'December 2026',
  },
];
