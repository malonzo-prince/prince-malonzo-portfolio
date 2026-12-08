export const profile = {
  name: "Prince Barachiel Malonzo",
  title: "Full Stack Developer",
  availability: "Open to freelance projects",
  email: "malonzo.princebarachiel31@gmail.com",
  location: "Manila, Philippines",
  github: "https://github.com/malonzo-prince",
  githubUsername: "malonzo-prince",
  linkedin: "https://www.linkedin.com/in/prince-barachiel-malonzo-614942389/",
  resume: "/resume/prince-barachiel-malonzo-resume.pdf",
  roles: ["Full Stack Developer", "Quality Assurance", "Project Manager"],
  summary:
    "I build web and mobile applications end to end, test them with Playwright automation and manual QA, and coordinate the people and timelines behind each release. IT graduate, magna cum laude, specializing in mobile and web applications.",
  description:
    "Full Stack Developer in Manila, Philippines. Builds web and mobile applications, integrates APIs, and automates end-to-end tests with Playwright.",
} as const;

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

export const highlights = [
  { value: "Magna Cum Laude", label: "BS Information Technology, 2026" },
  { value: "Led 17 interns", label: "During an 800-hour internship" },
  { value: "Full-time developer", label: "Junior Full Stack Developer at Microgenesis, 2026" },
  { value: "2 certifications", label: "Certiport ITS, JavaScript and HTML & CSS" },
] as const;

export type Role = {
  title: string;
  type: string;
  period: string;
  dateTime: string;
  details: string[];
};

export const experience: { company: string; roles: Role[] }[] = [
  {
    company: "Microgenesis Business Systems",
    roles: [
      {
        title: "Junior Full Stack Developer",
        type: "Full-time",
        period: "May 2026 – December 2026",
        dateTime: "2026-05",
        details: [
          "Joined the full-time development team after completing an 800-hour internship.",
          "Built and maintained frontend and backend features for internal systems and client applications.",
          "Automated end-to-end tests with Playwright, ran manual regression and integration tests, and tracked defects.",
          "Used AI-assisted tools to debug application code and develop automated tests.",
          "Worked with project teams on requirements, API integrations, databases, deployment, and documentation.",
        ],
      },
      {
        title: "Full-Stack Developer · Quality Assurance · Project Manager",
        type: "Internship",
        period: "December 2025 – April 2026",
        dateTime: "2025-12",
        details: [
          "Led 17 interns, assigned tasks, and tracked project timelines and deliverables.",
          "Built and tested web applications, executed test cases, and documented defects.",
        ],
      },
    ],
  },
  {
    company: "Independent Freelance Developer",
    roles: [
      {
        title: "Full-Stack Developer",
        type: "Remote",
        period: "February 2026 – Present",
        dateTime: "2026-02",
        details: [
          "Built websites and web applications for small businesses and academic capstone projects.",
          "Translated client requirements into features, integrated services, deployed releases, and provided technical support.",
        ],
      },
    ],
  },
];

export const skillGroups: { name: string; skills: string[] }[] = [
  {
    name: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java", "Kotlin", "Dart", "PHP", "C++", "C#"],
  },
  {
    name: "Frontend & mobile",
    skills: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Vue.js",
      "React Native",
      "Flutter",
      "Tailwind CSS",
      "shadcn/ui",
      "Responsive design",
    ],
  },
  {
    name: "Backend & APIs",
    skills: ["Node.js", "Express.js", "Django", "REST APIs", "Third-party API integration"],
  },
  {
    name: "QA & test automation",
    skills: [
      "Playwright",
      "Regression testing",
      "Functional testing",
      "Integration testing",
      "Manual testing",
      "UAT",
      "API testing (Postman)",
      "Test case design",
      "Defect tracking",
    ],
  },
  {
    name: "Databases & services",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Firebase", "Supabase", "Neon"],
  },
  {
    name: "Authentication & access",
    skills: ["Google SSO", "Microsoft SSO", "OAuth 2.0", "OIDC", "JWT", "RBAC"],
  },
  {
    name: "Cloud & DevOps",
    skills: [
      "Azure",
      "Google Cloud",
      "Vercel",
      "Render",
      "Git",
      "GitHub",
      "Azure DevOps",
      "GitHub Actions",
      "CI/CD",
    ],
  },
  {
    name: "AI-assisted development",
    skills: ["Claude Code", "OpenAI Codex", "ChatGPT", "Gemini", "OpenAI API", "Gemini API"],
  },
  {
    name: "Architecture & tools",
    skills: [
      "Microservices",
      "Monolithic architecture",
      "System design",
      "Database design",
      "Jira",
      "Notion",
      "Figma",
      "Canva",
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  tagline: string;
  platforms: ("Web" | "Mobile")[];
  description: string;
  features: string[];
  stack: string[];
  repository?: string;
  liveUrl?: string;
  mobileOnRequest?: boolean;
  image: string;
};

export const projects: Project[] = [
  {
    id: "immacare-clinic",
    name: "ImmaCare",
    tagline: "Clinic Management System",
    platforms: ["Web", "Mobile"],
    description:
      "A web and mobile clinic management system connecting appointment booking, doctor schedules, patient records, and day-to-day clinic operations.",
    features: ["Appointment booking", "Doctor schedules", "Patient records", "Clinic operations"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://immacare.site/",
    mobileOnRequest: true,
    image: "/images/projects/immacare-clinic.webp",
  },
  {
    id: "condoease",
    name: "CondoEase",
    tagline: "Condominium Management Platform",
    platforms: ["Web", "Mobile"],
    description:
      "A platform for condominium communities that brings tenants, units, payments, and maintenance together in one place.",
    features: ["Tenant management", "Unit tracking", "Payments", "Maintenance requests"],
    stack: [],
    liveUrl: "https://www.condoease.site/",
    mobileOnRequest: true,
    image: "/images/projects/condoease.webp",
  },
];

export const education = {
  school: "National University – Mall of Asia",
  location: "Philippines",
  degree: "BS in Information Technology",
  specialization: "Specialization in Mobile and Web Applications",
  period: "July 2022 – July 2026",
  award: "Magna Cum Laude",
} as const;

export const certifications = [
  {
    title: "Information Technology Specialist – JavaScript",
    issuer: "Certiport · Pearson VUE",
    date: "April 2026",
  },
  {
    title: "Information Technology Specialist – HTML and CSS",
    issuer: "Certiport · Pearson VUE",
    date: "April 2026",
  },
] as const;
