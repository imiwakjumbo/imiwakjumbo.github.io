/** Education page copy. Awards, institutions and dates follow the final CV. */
export const educationPage = {
  h1: "Education",
  introduction:
    "My M.Sc. in Computer Engineering underpins the software engineering work I do: architecture, services, testing and application integration. The PGD in Bioinformatics and B.Sc. in Microbiology are academic foundations that inform how I read healthcare requirements, laboratory information and interoperability constraints. They are not clinical qualifications, and my professional identity is software engineering.",
  certificationsHeading: "Professional certifications",
  backLabel: "Back to Home",
} as const;

export type EducationEntry = {
  award: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  sortKey: string;
};

export type CertificationEntry = {
  title: string;
  provider: string;
  start: string;
  end: string;
  sortKey: string;
};

export const education: EducationEntry[] = [
  {
    award: "M.Sc. in Computer Engineering",
    institution: "University of Essex",
    location: "Colchester, United Kingdom",
    start: "Oct 2025",
    end: "Sep 2026",
    sortKey: "2025-10",
  },
  {
    award: "Postgraduate Diploma (PGD) in Bioinformatics",
    institution: "University of Abuja",
    location: "FCT, Nigeria",
    start: "Jan 2022",
    end: "May 2023",
    sortKey: "2022-01",
  },
  {
    award: "B.Sc. in Microbiology",
    institution: "University of Port Harcourt",
    location: "Port Harcourt, Nigeria",
    start: "Dec 2016",
    end: "Nov 2021",
    sortKey: "2016-12",
  },
];

export const certifications: CertificationEntry[] = [
  {
    title: "IBM Full Stack Software Developer Professional Certificate",
    provider: "IBM (Coursera)",
    start: "Jan 2025",
    end: "Jul 2025",
    sortKey: "2025-01",
  },
  {
    title: "AI in Healthcare Specialization",
    provider: "Stanford University (Coursera)",
    start: "May 2024",
    end: "Oct 2024",
    sortKey: "2024-05",
  },
  {
    title: "Introduction to Programming with Python and Java Specialization",
    provider: "University of Pennsylvania (Coursera)",
    start: "Apr 2022",
    end: "Nov 2022",
    sortKey: "2022-04",
  },
  {
    title: "Google IT Automation with Python Professional Certificate",
    provider: "Google (Coursera)",
    start: "Jan 2021",
    end: "Aug 2021",
    sortKey: "2021-01",
  },
];
