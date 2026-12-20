export interface CertificationItem {
  name: string;
  issuer: string;
  category: string;
}

export const certificationsList: CertificationItem[] = [
  {
    name: "Design and Analysis of Algorithms",
    issuer: "NPTEL",
    category: "Algorithms",
  },
  {
    name: "Python Certification",
    issuer: "HackerRank",
    category: "Programming",
  },
  {
    name: "SQL (Basic) Certification",
    issuer: "HackerRank",
    category: "Databases",
  },
  {
    name: "MongoDB Atlas Certification",
    issuer: "MongoDB",
    category: "Databases",
  },
  {
    name: "Microsoft AI Skills Fest",
    issuer: "Microsoft",
    category: "AI & Cloud",
  },
  {
    name: "Generative AI Workshop",
    issuer: "NxtWave",
    category: "Generative AI",
  },
];
