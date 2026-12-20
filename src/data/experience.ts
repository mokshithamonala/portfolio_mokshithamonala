export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  type: "Internship" | "Leadership" | "Open Source";
  projectLabel?: string;
  description: string;
  highlights: string[];
  techStack?: string[];
  link?: string;
  hasPrachuryaMark?: boolean;
}

export const experiences: ExperienceItem[] = [
  {
    id: "infosys-springboard",
    title: "Infosys Springboard Virtual Internship 7.0",
    role: "Virtual Intern",
    organization: "Infosys Springboard",
    type: "Internship",
    projectLabel:
      "Project: AI-Driven Smart Farming Assistant with Multilingual Agricultural Guidance and Farmer Support (AIAdvisory)",
    description:
      "Worked on the AIAdvisory team project, building a multilingual agricultural advisory platform that supports farmers through voice and text-based queries powered by Retrieval-Augmented Generation.",
    highlights: [
      "Contributed to the Progressive Web Application (PWA) frontend interface.",
      "Worked on multilingual localization supporting up to 5 languages.",
      "Supported integration between the React/TypeScript frontend and the FastAPI/RAG backend.",
    ],
    techStack: ["React.js", "TypeScript", "FastAPI", "LangChain", "ChromaDB", "Supabase"],
  },
  {
    id: "prachurya",
    title: "Prachurya Tech Community",
    role: "Tech Lead",
    organization: "Prachurya Tech Community",
    type: "Leadership",
    hasPrachuryaMark: true,
    description:
      "Serving as Tech Lead for Prachurya Tech Community, contributing to technical leadership and collaborative student developer community activities.",
    highlights: [
      "Leading technical direction and collaborative software initiatives within the community.",
      "Supporting peer learning and developer engagement across projects and events.",
    ],
  },
  {
    id: "gssoc-26",
    title: "GirlScript Summer of Code ’26",
    role: "Open Source Contributor",
    organization: "GirlScript Foundation",
    type: "Open Source",
    description:
      "Contributing to open-source repositories through collaborative Git and GitHub pull request workflows.",
    highlights: [
      "Implemented responsive frontend improvements and collaborative code contributions.",
      "Engaged with maintainers and contributors through structured issue and PR reviews.",
    ],
    techStack: ["Git", "GitHub", "Frontend Development", "Open Source"],
    link: "https://gssoc.girlscript.tech/",
  },
  {
    id: "cognifyz",
    title: "Cognifyz Technologies",
    role: "Frontend Development Intern",
    organization: "Cognifyz Technologies",
    type: "Internship",
    description:
      "Built responsive web pages using HTML, CSS and JavaScript, focusing on responsive layouts, usability and improved user experience across devices.",
    highlights: [
      "Developed web page layouts ensuring cross-device responsiveness.",
      "Implemented clean user interface transitions and interactive components.",
      "Followed web standard accessibility guidelines and clean markup practices.",
    ],
    techStack: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
];
