export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  details: string;
  highlight?: boolean;
}

export const educationList: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Amrita Vishwa Vidyapeetham",
    period: "2024–2028",
    highlight: true,
    details:
      "Core coursework includes Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Cryptography.",
  },
  {
    degree: "Intermediate — MPC (Maths, Physics, Chemistry)",
    institution: "Narayana Junior College",
    period: "2022–2024",
    details:
      "Strong foundational grounding in Higher Mathematics, Physics, and analytical problem solving.",
  },
  {
    degree: "SSC (Secondary School Certificate)",
    institution: "Narayana Group of Schools",
    period: "2021–2022",
    details:
      "Completed secondary education across core science and mathematics disciplines.",
  },
];
