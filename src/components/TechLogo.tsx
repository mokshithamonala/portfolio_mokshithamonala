import React from 'react';
import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siHtml5,
  siCss,
  siVite,
  siPython,
  siFastapi,
  siNodedotjs,
  siExpress,
  siMongodb,
  siPostgresql,
  siSupabase,
  siLangchain,
  siGooglegemini,
  siThreedotjs,
  siGit,
  siGithub,
  siPostman,
  siVercel,
  siRender,
  siClerk,
  siConvex,
  siThemoviedatabase,
  siOpenstreetmap,
  siOpenjdk,
} from 'simple-icons';

interface SimpleIconDef {
  path: string;
  hex: string;
  title: string;
}

const simpleIconMap: Record<string, SimpleIconDef> = {
  'React.js': siReact,
  'React 19': siReact,
  'Next.js': siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  'Tailwind CSS': siTailwindcss,
  HTML5: siHtml5,
  CSS3: siCss,
  Vite: siVite,
  Python: siPython,
  FastAPI: siFastapi,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  Supabase: siSupabase,
  LangChain: siLangchain,
  'Gemini AI': siGooglegemini,
  'Three.js': siThreedotjs,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Vercel: siVercel,
  Render: siRender,
  Clerk: siClerk,
  Convex: siConvex,
  'TMDB API': siThemoviedatabase,
  OSRM: siOpenstreetmap,
  Nominatim: siOpenstreetmap,
  'Overpass API': siOpenstreetmap,
  Java: siOpenjdk,
};

// Accurate brand accent colors for all technologies (including custom marks)
export const techAccentColors: Record<string, string> = {
  'React.js': '#0891b2',
  'React 19': '#0891b2',
  'Next.js': '#111827',
  TypeScript: '#3178C6',
  JavaScript: '#ca8a04',
  'Tailwind CSS': '#06B6D4',
  HTML5: '#E34F26',
  CSS3: '#663399',
  Vite: '#7c3aed',
  Python: '#3776AB',
  FastAPI: '#009688',
  'Node.js': '#3c873a',
  'Express.js': '#1f2937',
  MongoDB: '#47A248',
  PostgreSQL: '#4169E1',
  Supabase: '#16a34a',
  ChromaDB: '#ea580c',
  LangChain: '#0f766e',
  'Gemini AI': '#6d28d9',
  'Three.js': '#111827',
  Git: '#F03C2E',
  GitHub: '#181717',
  'VS Code': '#007ACC',
  Postman: '#FF6C37',
  Vercel: '#0f172a',
  Render: '#111827',
  Clerk: '#6C47FF',
  Convex: '#EE342F',
  Inngest: '#4f46e5',
  'TMDB API': '#01B4E4',
  OSRM: '#2563eb',
  Nominatim: '#15803d',
  'Overpass API': '#0d9488',
  Java: '#d97706',
  SQL: '#0369a1',
  'REST APIs': '#0f766e',
  'Generative AI': '#7c3aed',
  LLMs: '#0891b2',
  RAG: '#0d9488',
  'AI Integration': '#2563eb',
  'Gnani Prisma V3.0': '#15803d',
  'Gnani Timbre': '#059669',
  'Speech Recognition': '#0f766e',
  'Voice Synthesis': '#047857',
};

interface TechLogoProps {
  name: string;
  size?: number;
  className?: string;
}

export const TechLogo: React.FC<TechLogoProps> = ({
  name,
  size = 22,
  className = '',
}) => {
  const si = simpleIconMap[name];
  if (si) {
    // Keep very light yellows legible on white card backgrounds
    const fill =
      name === 'JavaScript'
        ? '#d4a906'
        : name === 'React.js' || name === 'React 19'
          ? '#0ea5c6'
          : name === 'Supabase'
            ? '#16a34a'
            : name === 'Java'
              ? '#EA580C'
              : `#${si.hex}`;
    return (
      <svg
        role="img"
        aria-label={`${name} logo`}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={fill}
        className={`shrink-0 ${className}`}
      >
        <path d={si.path} />
      </svg>
    );
  }

  // Recognizable custom SVG marks for tools not bundled in simple-icons
  switch (name) {
    case 'ChromaDB':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} aria-label="ChromaDB logo">
          <circle cx="8" cy="12" r="5" fill="#F97316" opacity="0.9" />
          <circle cx="14" cy="9" r="5" fill="#EAB308" opacity="0.9" />
          <circle cx="14" cy="15" r="5" fill="#3B82F6" opacity="0.9" />
        </svg>
      );
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} aria-label="VS Code logo">
          <path d="M17.5 2L8 10.7 3.8 7.5 2 8.7v6.6l1.8 1.2L8 13.3 17.5 22l4.5-2.1V4.1L17.5 2z" fill="#007ACC" />
          <path d="M17.5 7.2v9.6L11 12l6.5-4.8z" fill="#fff" />
        </svg>
      );
    case 'Inngest':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} aria-label="Inngest logo">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#18181B" />
          <path d="M13 5L7 13h5l-1 6 6-8h-5l1-6z" fill="#818CF8" />
        </svg>
      );
    case 'SQL':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="#0369a1" strokeWidth="1.9" className={`shrink-0 ${className}`} aria-label="SQL icon">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="#e0f2fe" />
          <path d="M4.5 5.5v13c0 1.5 3.36 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
          <path d="M4.5 12c0 1.5 3.36 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
        </svg>
      );
    case 'REST APIs':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" className={`shrink-0 ${className}`} aria-label="REST APIs icon">
          <path d="M7 8L3 12l4 4" />
          <path d="M17 8l4 4-4 4" />
          <path d="M14 5l-4 14" />
        </svg>
      );
    case 'Gnani Prisma V3.0':
    case 'Speech Recognition':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="#0f766e" strokeWidth="2" strokeLinecap="round" className={`shrink-0 ${className}`} aria-label={`${name} icon`}>
          <rect x="9" y="3" width="6" height="10" rx="3" fill="#ccfbf1" />
          <path d="M5 11a7 7 0 0 0 14 0" />
          <path d="M12 18v3M8 21h8" />
        </svg>
      );
    case 'Gnani Timbre':
    case 'Voice Synthesis':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="#059669" strokeWidth="2.1" strokeLinecap="round" className={`shrink-0 ${className}`} aria-label={`${name} icon`}>
          <path d="M4 12v0M8 8v8M12 4v16M16 9v6M20 12v0" />
        </svg>
      );
    case 'RAG':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="#0d9488" strokeWidth="1.9" strokeLinecap="round" className={`shrink-0 ${className}`} aria-label="RAG icon">
          <circle cx="6" cy="12" r="2.5" fill="#ccfbf1" />
          <circle cx="18" cy="6" r="2.5" fill="#ccfbf1" />
          <circle cx="18" cy="18" r="2.5" fill="#ccfbf1" />
          <path d="M8.5 11L15.5 7.2M8.5 13l7 3.8" />
        </svg>
      );
    case 'LLMs':
    case 'Generative AI':
    case 'AI Integration':
    default:
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={techAccentColors[name] || '#0f766e'} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-label={`${name} icon`}>
          <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z" fill="#e0f2fe" />
        </svg>
      );
  }
};
