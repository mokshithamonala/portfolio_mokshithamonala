export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  typeLabel: string;
  scope: "Individual" | "Team";
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  liveUrl?: string;
  backendUrl?: string;
  primaryCardUrl: string;
  primaryCardLabel: string;
  note?: string;
}

export const projects: Project[] = [
  {
    id: "quickshow",
    index: "01",
    title: "QuickShow",
    subtitle: "Full-Stack Movie Ticket Booking Platform",
    typeLabel: "Individual Project",
    scope: "Individual",
    description:
      "QuickShow is a full-stack movie ticket booking platform that allows users to discover movies, explore movie details, check available showtimes and book movie tickets through a convenient interface.",
    highlights: [
      "Movie discovery and detailed cinema listings powered by the TMDB API",
      "Showtime browsing and seamless ticket booking workflow",
      "Secure user authentication and session handling with Clerk",
      "Event-driven background workflows powered by Inngest",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Clerk",
      "Inngest",
      "TMDB API",
    ],
    image: "/assets/aistudio/image_47f4a664.png",
    imageAlt: "QuickShow full-stack movie ticket booking platform preview",
    liveUrl: "https://quickshow-frontend-oh96.onrender.com/",
    githubUrl: "https://github.com/mokshithamonala/QUICKSHOW",
    primaryCardUrl: "https://quickshow-frontend-oh96.onrender.com/",
    primaryCardLabel: "Open Live Website",
  },
  {
    id: "smartroutes",
    index: "02",
    title: "SmartRoutes",
    subtitle: "AI Driving Intelligence Platform",
    typeLabel: "Individual Project",
    scope: "Individual",
    description:
      "SmartRoutes is an AI-powered driving intelligence platform designed to provide intelligent route planning, geographical exploration, interactive 3D digital-twin visualization, traffic insights and smarter journey experiences.",
    highlights: [
      "Intelligent route planning backed by OSRM, Nominatim, and Overpass API",
      "Interactive 3D digital-twin visualization built with React Three Fiber and Three.js",
      "AI-assisted journey and traffic insights powered by Gemini AI",
      "Real-time reactive state and backend architecture with Convex",
    ],
    technologies: [
      "React 19",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "Convex",
      "Gemini AI",
      "OSRM",
      "Nominatim",
      "Overpass API",
      "React Three Fiber",
      "Three.js",
    ],
    image: "/assets/aistudio/image_ed1d7bd1.png",
    imageAlt: "SmartRoutes AI driving intelligence and 3D digital twin preview",
    backendUrl: "https://smartroutes-backend.onrender.com/",
    githubUrl: "https://github.com/mokshithamonala/SmartRoutes",
    primaryCardUrl: "https://github.com/mokshithamonala/SmartRoutes",
    primaryCardLabel: "View Repository",
    note: "Backend API hosted separately on Render.",
  },
  {
    id: "agrivoice-ai",
    index: "03",
    title: "AgriVoice AI",
    subtitle: "AI-Powered Agriculture Platform",
    typeLabel: "Individual Project",
    scope: "Individual",
    description:
      "AgriVoice AI is an AI-powered voice-enabled agricultural assistance platform designed to provide farmers with accessible agricultural guidance through multilingual voice interactions. Farmers can interact using voice and receive audio-based responses.",
    highlights: [
      "Individual development project focused on voice-first agricultural accessibility",
      "Supports 5 languages with end-to-end voice interaction",
      "Integrated Gnani Prisma V3.0 for speech recognition",
      "Integrated Gnani Timbre for natural voice synthesis and audio responses",
      "Approximately 6–7 second end-to-end voice response time",
    ],
    technologies: [
      "Gnani Prisma V3.0",
      "Gnani Timbre",
      "React.js",
      "Python",
      "FastAPI",
      "REST APIs",
    ],
    image: "/assets/aistudio/image_c6c882a0.png",
    imageAlt: "AgriVoice AI voice-enabled smart agriculture platform preview",
    liveUrl: "https://ai-agri-voice-ai-t6tk.vercel.app/",
    githubUrl: "https://github.com/mokshithamonala/AIAgriVoiceAI",
    primaryCardUrl: "https://ai-agri-voice-ai-t6tk.vercel.app/",
    primaryCardLabel: "Open Live Website",
  },
  {
    id: "aiadvisory",
    index: "04",
    title: "AIAdvisory",
    subtitle: "AI-Driven Smart Farming Assistant",
    typeLabel: "Team Project · Infosys Springboard Virtual Internship 7.0",
    scope: "Team",
    description:
      "AIAdvisory is an AI-driven multilingual agricultural advisory platform developed as part of the Infosys Springboard Virtual Internship 7.0. It uses Retrieval-Augmented Generation (RAG) to provide relevant agricultural guidance through voice and text-based queries across multiple Indian languages.",
    highlights: [
      "Multilingual agricultural advisory platform supporting up to 5 languages",
      "Supports both voice and text queries for farmers",
      "Implemented RAG pipeline using LangChain and ChromaDB",
      "Built FastAPI backend integrated with a Progressive Web Application interface",
      "Contributed to multilingual localization and frontend-backend integration",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "LangChain",
      "RAG",
      "ChromaDB",
      "Supabase",
    ],
    image: "/assets/aistudio/image_3833ab31.png",
    imageAlt: "AIAdvisory smart farming digital advisory platform preview",
    githubUrl: "https://github.com/mokshithamonala/AgriAI-Assistant/tree/main",
    primaryCardUrl: "https://github.com/mokshithamonala/AgriAI-Assistant/tree/main",
    primaryCardLabel: "View Repository",
  },
];
