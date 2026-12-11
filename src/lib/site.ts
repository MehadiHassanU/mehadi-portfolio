/**
 * Single source of truth for everything that is not a project.
 *
 * One list, many consumers: the cover, Practice, the letter, the CV and the
 * command palette all read from here so the site cannot drift into two
 * versions of the same facts. `practice` deliberately carries both the long
 * home description and the short CV summary — flattening them would either
 * pad the home or blow the A4 print budget.
 */

export const profile = {
  name: "MD. Mehadi Hassan",
  shortName: "MD. MEHADI HASSAN",
  headline: ["COMPUTER SCIENCE", "STUDENT EXPLORING", "AI, DATA &", "BUSINESS."],
  statement:
    "I build to understand — software, data, and the businesses that make them matter.",
  location: "Dhaka, Bangladesh",
  timezone: "Asia/Dhaka",
  availability: "Open to internships, collaborations, and research conversations for 2026.",
  email: "utshomehedihasan@gmail.com",
  phoneDisplay: "+880 1870 200 163",
  phoneHref: "tel:+8801870200163",
  github: "https://github.com/MehadiHassanU",
  linkedin: "https://linkedin.com/in/mehadihassanu",
  degree: "B.Sc. Computer Science & Engineering",
  major: "Data Science",
  institution: "East West University",
  graduation: "Expected 2027",
  gpa: "4.92 / 5.00",
  ielts: "IELTS 7.5 — no band below 6.5",
} as const;

export const issue = {
  title: "A Working Portrait",
  number: "ISSUE 01",
  year: "2026",
  setIn: "SET IN INTER · INSTRUMENT SERIF · IBM PLEX MONO",
} as const;

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/background", label: "Background" },
  { href: "/#beyond", label: "Beyond Code" },
  { href: "/cv", label: "CV" },
  { href: "/contact", label: "Contact" },
] as const;

export interface NowItem {
  label: string;
  value: string;
  note: string;
}

export const nowItems: NowItem[] = [
  {
    label: "Studying",
    value: "Data Science",
    note: "B.Sc. CS&E, East West University — graduating 2027, GPA 4.92 / 5.00.",
  },
  {
    label: "Building",
    value: "ApparelSync",
    note: "A POS & CRM in production at a Bangladeshi apparel retailer.",
  },
  {
    label: "Exploring",
    value: "AI agents",
    note: "Automation and the space where technology meets business.",
  },
  {
    label: "Based",
    value: "Dhaka, Bangladesh",
    note: "Local time, updated live. Everything else can be remote.",
  },
];

export interface PracticeRole {
  role: string;
  company: string;
  period: string;
  /** Long copy for the homepage. */
  description: string;
  /** Short copy for the CV tear-out. */
  summary: string;
  highlights: string[];
}

export const practice: PracticeRole[] = [
  {
    role: "Founder / Entrepreneur",
    company: "Synistic Media LTD",
    period: "Present",
    description:
      "An entrepreneurial venture exploring the intersection of digital marketing, technology, and data-driven customer acquisition.",
    summary:
      "Technology venture working across digital marketing, data-driven customer acquisition and the commercial application of software.",
    highlights: [
      "Business strategy",
      "Marketing",
      "Customer acquisition",
      "Digital advertising",
      "Entrepreneurship",
      "Connecting technology with commercial outcomes",
    ],
  },
  {
    role: "IT Executive",
    company: "Farabi General Hospital LTD",
    period: "Feb 2024 – Present",
    description:
      "Part-time IT Executive supporting the hospital’s digital infrastructure: maintaining hardware and software functionality, troubleshooting for staff to minimise downtime, and contributing to data security, system updates and IT protocol compliance.",
    summary:
      "Maintain hardware and software functionality, troubleshoot for clinical and administrative staff to minimise downtime, and support data security, system updates and IT protocol compliance.",
    highlights: [
      "System support",
      "Technical troubleshooting",
      "Software configuration",
      "Data security",
      "System updates",
      "IT protocol compliance",
    ],
  },
];

export const letter = {
  heading: ["HAVE AN IDEA?", "LET'S TALK."] as const,
  paragraphs: [
    "If you’ve read this far, you already know what I care about: systems that work, ideas that survive contact with reality, and the space where technology meets business.",
    "I’m a Computer Science student at East West University building software that runs in production and models that hold up to a metric — and always open to a good conversation about any of it.",
  ],
  signature: "— Mehadi",
  ps: "P.S. The fastest way to reach me is email. I read everything.",
} as const;

export const colophon = {
  builtWith: "BUILT WITH NEXT.JS · SET LIKE PRINT",
  rights: "© {year} MD. Mehadi Hassan",
} as const;
