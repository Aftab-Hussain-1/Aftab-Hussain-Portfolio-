export interface SkillItem {
  id: string;
  name: string;
  category: 'security' | 'development';
  level: number;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'security' | 'web';
  year: string;
  role: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  technologies: string[];
  illustration: 'phishing' | 'booking' | 'student-db';
  repoUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  details: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  period?: string;
  credentialId?: string;
  imagePath?: string;
}

export const PROFILE = {
  brandName: 'Aftab Hussain',
  fullName: 'Aftab Hussain',
  designation: 'Cyber Security & Front-End Developer',
  kicker: 'Lahore, Pakistan · BS Digital Forensics & Cyber Security',
  introduction:
    'Cyber security professional with a strong foundation in digital forensics, threat analysis, and phishing defense, sharpened through a government internship with Punjab Police in cybercrime investigation and digital evidence handling. Complements this with 3+ years of front-end development experience delivering clean, responsive, user-focused web interfaces — bringing a security-first mindset to every build.',
  portraitPath: '/assets/aistudio/Cybersecurity_Professional_in_Neon_Blue_69c661c9.png',
  cvPdfPath: '/assets/aistudio/Aftab_Hussain_Professional-1_e7ffd7f6.pdf',
  email: 'syedaftabhussainshah55@gmail.com',
  phone: '03016589918',
  location: 'Lahore, Pakistan',
  githubUrl: 'https://github.com/Aftab-Hussain-1',
  linkedinUrl: 'https://www.linkedin.com/in/aftab-hussain-1ab5bb304',
  portfolioUrl: 'https://aftabhussainportfolio.netlify.app',
  metrics: [
    { value: '3+ Yrs', label: 'Front-End Experience' },
    { value: '05', label: 'Roles & Internships' },
    { value: '09', label: 'Verified Credentials' },
    { value: 'BS DFCS', label: 'Lahore Garrison University' },
  ],
};

export const ABOUT = {
  summary:
    'I bridge defensive cyber security with clean front-end engineering. Having handled chain-of-custody digital evidence and cybercrime investigation procedures during my internship with the Government of Punjab — Punjab Police, alongside production web interface work at OOGLOO Software and Code Alpha, I approach every digital product with both usability and security integrity in mind.',
  interests: [
    'SOC Analyst',
    'Web Development',
    'Ethical Hacking',
    'Cyber Security',
    'Programming',
    'Blogging',
    'Food Tasting',
  ],
  languages: [
    { name: 'Urdu', level: 'Native / Full Professional Proficiency' },
    { name: 'English', level: 'Working Proficiency' },
  ],
  coreCompetencies: [
    'Digital Forensics',
    'Cybercrime Investigation',
    'Threat & Vulnerability Analysis',
    'Phishing Defense',
    'Front-End Development (HTML/CSS/JS)',
    'Responsive UI Design',
    'Two-Factor Authentication',
    'SEO',
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'zynvex-analyst',
    role: 'Cybersecurity Analyst Intern',
    organization: 'Zynvex Solutions',
    period: 'Oct 2026 – Nov 2026',
    location: '6-Week Program · Verified',
    bullets: [
      'Completed the 6-week Cybersecurity Analyst internship program (20th October to 28th November 2026).',
      'Applied threat analysis, incident monitoring, and defensive security fundamentals across practical analyst tasks (Credential ID: ZYNVEX-CERT-2053).',
    ],
  },
  {
    id: 'punjab-police',
    role: 'Cybercrime & Digital Forensics Intern',
    organization: 'Government of Punjab — Punjab Police',
    period: 'Feb 2026 – Mar 2026',
    location: 'Lahore, Pakistan',
    bullets: [
      'Supported active law enforcement operations by assisting with cybercrime investigation procedures and chain-of-custody digital evidence handling.',
      'Documented case findings in accordance with public security protocols, ensuring investigative records met departmental standards.',
      'Translated academic digital forensics training into practical support for real-world investigative processes.',
    ],
  },
  {
    id: 'code-alpha-fe',
    role: 'Front-End Developer Intern',
    organization: 'Code Alpha (Virtual Internship Program)',
    period: 'Jan 2025 – Feb 2025',
    location: 'Remote',
    bullets: [
      'Engineered and optimized front-end components using HTML, CSS, and JavaScript for a virtual client program.',
      'Delivered responsive, performance-optimized user interfaces, tightening load times and improving usability.',
    ],
  },
  {
    id: 'code-alpha-sec',
    role: 'Cyber Security Intern',
    organization: 'Code Alpha (Virtual Internship Program)',
    period: 'Nov 2024',
    location: 'Remote',
    bullets: [
      'Applied core cybersecurity principles to conduct vulnerability assessments and enforce security protocols.',
      'Executed phishing simulation exercises, translating theoretical threat-analysis knowledge into applied defense practice.',
    ],
  },
  {
    id: 'oogloo',
    role: 'Front-End Developer',
    organization: 'OOGLOO Software',
    period: 'May 2023 – Jul 2023',
    location: 'Lahore, Pakistan',
    bullets: [
      'Delivered responsive, cross-browser-consistent web interfaces for live client projects.',
      'Partnered with a cross-functional team to ship clean, efficient, and maintainable production code.',
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'digital-forensics',
    name: 'Digital Forensics & Evidence Handling',
    category: 'security',
    level: 92,
    summary: 'Chain-of-custody evidence preservation, artifact analysis, and investigative case documentation.',
  },
  {
    id: 'cybercrime-investigation',
    name: 'Cybercrime Investigation',
    category: 'security',
    level: 90,
    summary: 'Law-enforcement investigative procedures, incident tracing, and public security protocol compliance.',
  },
  {
    id: 'threat-analysis',
    name: 'Threat & Vulnerability Analysis',
    category: 'security',
    level: 88,
    summary: 'Vulnerability assessments, risk evaluation, and proactive defensive hardening.',
  },
  {
    id: 'phishing-defense',
    name: 'Phishing Defense & Two-Factor Auth',
    category: 'security',
    level: 91,
    summary: 'Phishing simulation exercises, credential protection workflows, and 2FA enforcement.',
  },
  {
    id: 'frontend-core',
    name: 'HTML5, CSS3 & JavaScript',
    category: 'development',
    level: 94,
    summary: 'Semantic markup, modern Grid/Flexbox layouts, and interactive client-side engineering.',
  },
  {
    id: 'responsive-ui',
    name: 'Responsive Web & UI Design',
    category: 'development',
    level: 92,
    summary: 'Cross-browser-consistent interfaces, mobile-first breakpoints, and usability optimization.',
  },
  {
    id: 'seo',
    name: 'SEO (Search Engine Optimization)',
    category: 'development',
    level: 85,
    summary: 'Technical search optimization, semantic structure, and discoverability best practices.',
  },
  {
    id: 'design-productivity',
    name: 'Graphic Design & Productivity Tools',
    category: 'development',
    level: 84,
    summary: 'Visual asset preparation, technical reporting, and cross-functional team documentation.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'phishing-training',
    title: 'Social Engineering & Phishing Awareness Training',
    category: 'security',
    year: '2025',
    role: 'Security & Extension Developer',
    shortDescription:
      'A Chrome-extension-based phishing awareness training system that teaches users to identify fake login pages and phishing emails, featuring a behavior- and quiz-based risk score calculator.',
    fullDescription:
      'Engineered an interactive Chrome extension designed to build practical user resilience against social engineering attacks. Users analyze realistic spoofed login pages and suspicious emails while receiving instant behavior- and quiz-based risk score calculations.',
    highlights: [
      'Real-time detection prompts highlighting URL spoofing and credential harvesting cues',
      'Interactive quiz and behavior-based risk score calculator for learner feedback',
      'Built directly in browser-native JavaScript for lightweight Chrome deployment',
    ],
    technologies: ['Chrome Extension', 'JavaScript', 'Phishing Defense', 'HTML/CSS'],
    illustration: 'phishing',
    repoUrl: 'https://github.com/Aftab-Hussain-1',
  },
  {
    id: 'ticket-booking',
    title: 'Event, Concert & Theater Ticket Booking System',
    category: 'web',
    year: '2024',
    role: 'Full-Stack Web Developer',
    shortDescription:
      'A full-featured ticket booking platform for events, concerts, and theater performances, including interactive seat selection and an end-to-end booking flow.',
    fullDescription:
      'Architected a responsive web platform enabling attendees to browse upcoming concerts and theater performances, inspect venue layouts, select individual seats, and complete a validated end-to-end reservation workflow.',
    highlights: [
      'Interactive seat map selection with real-time availability and pricing summary',
      'Structured multi-step reservation and ticket confirmation flow',
      'Responsive HTML5/CSS3 front-end integrated with backend booking logic',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Backend'],
    illustration: 'booking',
    repoUrl: 'https://github.com/Aftab-Hussain-1',
  },
  {
    id: 'student-records',
    title: 'Student Record Keeping Software',
    category: 'web',
    year: '2024',
    role: 'Software & Database Developer',
    shortDescription:
      'A comprehensive desktop student management system covering record-keeping, attendance tracking, and academic performance monitoring.',
    fullDescription:
      'Developed a structured desktop management application backed by a relational database to streamline student enrollment records, daily attendance logs, and semester academic performance monitoring.',
    highlights: [
      'Centralized student profile and enrollment database management',
      'Daily attendance tracking with structured reporting views',
      'Academic grade recording and performance monitoring across terms',
    ],
    technologies: ['Desktop App', 'Database', 'Data Management'],
    illustration: 'student-db',
    repoUrl: 'https://github.com/Aftab-Hussain-1',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'lgu',
    degree: 'BS, Digital Forensics & Cyber Security',
    institution: 'Lahore Garrison University',
    period: '2021 – 2026',
    location: 'Lahore, Pakistan',
    details:
      'Undergraduate specialization in digital forensics, cybercrime investigation, threat analysis, network defense, and software security engineering.',
  },
  {
    id: 'pgc',
    degree: 'ICS Computer Science',
    institution: 'Punjab Group of Colleges',
    period: '2019 – 2021',
    location: 'Burewala, Pakistan',
    details:
      'Intermediate in Computer Science covering programming fundamentals, database concepts, and mathematics.',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'zynvex-cert',
    title: 'Cybersecurity Analyst (6-Week Internship)',
    issuer: 'Zynvex Solutions',
    period: '20 Oct – 28 Nov 2026',
    credentialId: 'ZYNVEX-CERT-2053',
    imagePath: '/assets/aistudio/ChatGPT_Image_Dec_11__2026__10_18_24_AM_080913f3.webp',
  },
  {
    id: 'punjab-police-cert',
    title: 'Punjab Police Certificate',
    issuer: 'Government of Punjab',
    period: '23 Feb – 27 Mar 2026',
    imagePath: '/assets/aistudio/1777314199002_6971ad05.jpg',
  },
  {
    id: 'ccfa',
    title: 'Certified Computer Forensic Analyst (CCFA)',
    issuer: 'Lahore Garrison University · DFRSC',
    period: '15 Sep 2025',
    imagePath: '/assets/aistudio/1774347962558_34842195.jpg',
  },
  {
    id: 'cwhh',
    title: 'Certified White Hat Hacker (CWHH)',
    issuer: 'Lahore Garrison University · DFRSC',
    period: '15 Sep 2025',
    imagePath: '/assets/aistudio/1774347666916_0c9dfbff.jpg',
  },
  {
    id: 'ca-web',
    title: 'Web Development',
    issuer: 'Code Alpha, Virtual Internship Program',
  },
  {
    id: 'ca-sec',
    title: 'Cyber Security',
    issuer: 'Code Alpha, Virtual Internship Program',
    period: '1 Nov – 30 Nov 2024',
    credentialId: 'CA/N1/4778',
    imagePath: '/assets/aistudio/Aftab_Hussain_Cyber_Security_e701f3a3.jpg',
  },
  {
    id: 'ca-fe',
    title: 'Front-End Developer',
    issuer: 'Code Alpha, Virtual Internship Program',
    period: '1 Jan – 30 Jan 2025',
    credentialId: 'CA/D1/4496',
    imagePath: '/assets/aistudio/Aftab_Hussain_Frontend_Development_4eedcb83.jpg',
  },
  {
    id: 'digiskills-seo',
    title: 'SEO (Search Engine Optimization)',
    issuer: 'DigiSkills.pk',
    period: 'Apr – Jul 2026',
    credentialId: '7XGMWXYMK',
    imagePath: '/assets/aistudio/1785952328091_5c47478c.jpg',
  },
  {
    id: 'digiskills-graphic-design',
    title: 'Graphic Design',
    issuer: 'DigiSkills.pk',
    period: 'Apr – Jul 2026',
    credentialId: 'P5YRSSZMK',
    imagePath: '/assets/aistudio/76_b316c604.jpg',
  },
];
