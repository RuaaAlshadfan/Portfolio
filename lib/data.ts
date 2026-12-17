export const profile = {
  name: "Rua'a Alshadfan",
  firstName: "Rua'a",
  lastName: "Alshadfan",
  role: "UI/UX & Visual Designer",
  location: "Amman, Jordan",
  phone: "+962 7 9263 0011",
  phoneHref: "tel:+962792630011",
  email: "ruaaalshadfan@gmail.com",
  resume: "/Ruaa_Alshadfan_Resume.pdf",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/ruaa-alshadfan" },
    { label: "Behance", href: "https://behance.net/ruaaalshadfan3" },
    { label: "GitHub", href: "https://github.com/ruaaalshaadfan" },
  ],
  summary:
    "Creative and detail-oriented UI/UX & Visual Designer with 2+ years of hands-on experience designing user interfaces, digital visuals, social media assets and advertising creatives — backed by a Bachelor's degree in Information and Network Security.",
  manifesto:
    "I design interfaces that feel effortless and visuals that people remember. Strong visual instinct meets a security-trained, detail-obsessed mind — from wireframes to QA, from campaign creatives to AI-assisted video.",
};

export const rotatingRoles = [
  "UI/UX Designer",
  "Visual Designer",
  "Brand & Social Creative",
  "AI-Assisted Creator",
];

export const stats = [
  { value: 2, suffix: "+", label: "Years designing" },
  { value: 5, suffix: "", label: "Platforms shipped" },
  { value: 3, suffix: "", label: "Degree & certifications" },
  { value: 6, suffix: "", label: "Core design tools" },
];

export type Project = {
  title: string;
  client: string;
  year: string;
  tags: string[];
  description: string;
  color: string;
  accent: string;
  visual: "vet" | "health" | "growth" | "corporate" | "clinic";
  /** Optional: drop a real screenshot in /public/projects and set e.g. "/projects/vetpro.png" to replace the mockup. */
  image?: string;
  /** Optional: link to the Behance case study. Falls back to the Behance profile. */
  link?: string;
};

export const projects: Project[] = [
  {
    title: "VetPro",
    client: "Freelance",
    year: "2026",
    tags: ["Homepage Redesign", "UI/UX", "QA Testing"],
    description:
      "Redesigned the VetPro homepage with a modern visual hierarchy, a cleaner layout structure and improved usability — then ran QA and UI/UX testing across the app to catch usability issues and layout inconsistencies.",
    color: "#1b2a24",
    accent: "#7ee2b8",
    visual: "vet",
    link: "https://www.behance.net/gallery/258837233/VetPro",
  },
  {
    title: "Hakeemna 360",
    client: "Nab'at Al-Mashreq",
    year: "2024 — 2026",
    tags: ["Product UI", "Social Campaigns", "Ad Creatives", "QA"],
    description:
      "End-to-end UI/UX for a healthcare platform, plus the social media campaigns, promotional visuals and advertising creatives behind it. Led QA and usability testing to surface bottlenecks and functional issues.",
    color: "#14223a",
    accent: "#8fb8ff",
    visual: "health",
    link: "https://www.behance.net/gallery/258836565/Hakeemna-360-Digital-Healthcare-Platform-Website",
  },
  {
    title: "Numuu",
    client: "Nab'at Al-Mashreq",
    year: "2024 — 2026",
    tags: ["UI/UX", "Responsive Web"],
    description:
      "Designed end-to-end interfaces and responsive web layouts for Numuu — clear flows, consistent components and a visual language built to scale across breakpoints.",
    color: "#2b1d12",
    accent: "#ffb26b",
    visual: "growth",
    link: "https://www.behance.net/gallery/259209193/Grow-Job-Platform-for-the-Arab-World-(UIUX-Design)",
  },
  {
    title: "Nab'at Al-Mashreq",
    client: "Company Website",
    year: "2024 — 2026",
    tags: ["Web Design", "Brand", "Responsive"],
    description:
      "The company's own web presence: a responsive corporate site translating an IT company's services into a clean, confident and trustworthy interface.",
    color: "#231633",
    accent: "#c9a8ff",
    visual: "corporate",
    link: "https://www.behance.net/gallery/258838131/Mashriqna-IT-Solutions-Company-Website-UI-Design",
  },
  {
    title: "Dr. Osama Al-Dahamsheh",
    client: "Personal Website",
    year: "2024 — 2026",
    tags: ["Web Design", "UI/UX", "Healthcare"],
    description:
      "A personal website for a medical professional — calm, credible and easy to navigate, designed to turn visitors into booked patients.",
    color: "#2e1418",
    accent: "#ff8f9b",
    visual: "clinic",
    link: "https://www.behance.net/gallery/258837029/Spine-Surgeon-Website-UI-Design",
  },
];

export const experience = [
  {
    role: "Freelance UI/UX & Visual Designer",
    company: "Independent Projects",
    location: "Amman, Jordan",
    period: "Nov 2026 — Dec 2026",
    current: true,
    points: [
      "Redesigned the homepage UI for VetPro, establishing a modern visual hierarchy, cleaner layout structure and improved usability.",
      "Conducted QA and UI/UX testing on the VetPro application to identify usability issues and layout inconsistencies.",
      "Designed cohesive social media graphics and digital marketing assets tailored to brand identity and audience engagement.",
      "Utilized AI-assisted design workflows to accelerate visual iteration and digital content production.",
    ],
  },
  {
    role: "UI/UX Designer",
    company: "Nab'at Al-Mashreq for Information Technology",
    location: "Amman, Jordan",
    period: "Nov 2024 — Oct 2026",
    current: false,
    points: [
      "Designed end-to-end UI/UX interfaces and responsive web layouts for Numuu, Hakeemna 360, Nab'at Al-Mashreq and the website for Dr. Osama Al-Dahamsheh.",
      "Created social media campaigns, promotional visuals and advertising creatives for Hakeemna 360.",
      "Produced short AI-assisted videos and visual content using Canva and generative AI tools.",
      "Led ERP system training sessions for end-users, ensuring smooth onboarding and system adoption.",
      "Conducted QA and UI/UX testing across Hakeemna 360 and affiliated platforms to identify usability bottlenecks.",
      "Supervised and guided team members on daily visual deliverables and workflow execution.",
    ],
  },
];

export const education = [
  {
    title: "Graphic Design Diploma",
    org: "ABC Academy",
    period: "Feb 2025 — Oct 2025",
    note: "Visual & brand identity, composition, typography",
  },
  {
    title: "UI/UX Design Internship",
    org: "The Hope International",
    period: "Mar 2024 — May 2024",
    note: "32 hours of hands-on UI/UX practice",
  },
  {
    title: "B.Sc. Security & Confidentiality of Information and Networks",
    org: "The World Islamic Sciences and Education University",
    period: "2019 — 2023",
    note: "Graduated with a Very Good GPA",
  },
];

export const services = [
  {
    title: "UI/UX Design",
    body: "End-to-end interfaces, user flows and responsive web layouts designed in Figma — clear hierarchy, usable by default.",
    items: ["UI Design", "Responsive Layouts", "User Flows", "Prototyping"],
  },
  {
    title: "Visual & Brand Identity",
    body: "Cohesive visual systems that keep a brand recognisable everywhere it shows up.",
    items: ["Brand Identity", "Visual Systems", "Typography"],
  },
  {
    title: "Social & Ad Creatives",
    body: "Campaigns, promotional visuals and ad creatives built for engagement.",
    items: ["Social Campaigns", "Ad Creatives", "Marketing Assets"],
  },
  {
    title: "AI-Assisted Visuals & Video",
    body: "Generative AI workflows for faster iteration — imagery and short-form video.",
    items: ["AI Imagery", "Short Videos", "Canva", "Premiere"],
  },
  {
    title: "QA & UI Testing",
    body: "Finding usability bottlenecks, layout inconsistencies and functional issues before users do.",
    items: ["Usability Testing", "UI QA", "Bug Reporting"],
  },
  {
    title: "Training & Leadership",
    body: "ERP system training for end-users and day-to-day supervision of visual deliverables.",
    items: ["ERP Training", "Team Supervision", "Collaboration"],
  },
];

export const tools = [
  "Figma",
  "Photoshop",
  "Illustrator",
  "Premiere Pro",
  "Canva",
  "AI Creative Tools",
  "HTML",
  "CSS",
  "Bootstrap",
  "JavaScript",
  "SQL Server",
  "OOP",
];

export const marqueeWords = [
  "UI Design",
  "UX Research",
  "Brand Identity",
  "Social Creatives",
  "Responsive Web",
  "Prototyping",
  "AI Visuals",
  "QA Testing",
];
