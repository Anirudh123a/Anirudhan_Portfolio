import { Project, Skill, Experience, Education, Certification, Language, Hobby } from './types';

export const PERSONAL_INFO = {
  name: 'ANIRUDHAN ANANDHAN',
  firstName: 'Anirudhan',
  lastName: 'Anandhan',
  titles: ['Frontend Developer', 'React Developer', 'MERN Stack Enthusiast', 'QA Specialist'],
  bio: 'I am a passionate Frontend Developer who enjoys building responsive, interactive, and user-friendly web applications. I focus on creating modern UI experiences using React, JavaScript, HTML, and CSS. I love learning new technologies and continuously improving my development skills.',
  email: 'anirudhjb2003@gmail.com',
  phone: '+91 9345567535',
  portfolioUrl: 'https://anirudh123a.github.io/react-portfolio/',
  githubUrl: 'https://github.com/anirudh123a',
  linkedinUrl: 'https://www.linkedin.com/in/anirudhan-anandhan/',
  instagramUrl: 'https://www.instagram.com/',
  location: 'Tamil Nadu, India',
  resumeUrl: '#', // Handled via responsive resume generator / custom printing in the app!
};

export const COUNTERS = [
  { value: 12, suffix: '+', label: 'Projects Completed' },
  { value: 1, suffix: '+ Year', label: 'Tech Experience' },
  { value: 5, suffix: '+', label: 'Certifications' },
  { value: 15, suffix: '+', label: 'Core Skills' },
];

export const TECHNICAL_SKILLS: Skill[] = [
  { name: 'HTML5', level: 95, category: 'technical' },
  { name: 'CSS3 / Tailwind', level: 90, category: 'technical' },
  { name: 'JavaScript (ES6+)', level: 85, category: 'technical' },
  { name: 'React.js', level: 88, category: 'technical' },
  { name: 'Node.js / Express', level: 75, category: 'technical' },
  { name: 'MongoDB', level: 70, category: 'technical' },
  { name: 'Git', level: 85, category: 'technical' },
  { name: 'GitHub', level: 88, category: 'technical' },
];

export const SOFT_SKILLS: Skill[] = [
  { name: 'Time Management', level: 90, category: 'soft' },
  { name: 'Teamwork', level: 95, category: 'soft' },
  { name: 'Critical Thinking', level: 85, category: 'soft' },
  { name: 'Problem Solving', level: 88, category: 'soft' },
];

export const EXPERIENCES: Experience[] = [
  {
    company: 'SAB IT Space',
    role: 'Senior Service Technician',
    location: 'Coimbatore, India',
    duration: 'Nov 2024 – Present',
    responsibilities: [
      'Providing enterprise-grade technical support and network operations maintenance.',
      'Performing advanced system troubleshooting and critical IT infrastructure diagnostics.',
      'Optimizing software environments and hardware interfaces for high-performance enterprise workloads.',
      'Documenting operational SOPs, enhancing internal ticket resolution speeds by over 30%.'
    ],
    isInternship: false,
    technologies: ['Systems Diagnostics', 'Network Optimization', 'Infrastructure Troubleshooting', 'Environment Setup']
  },
  {
    company: 'CRESCCOWORKS',
    role: 'Software Testing Intern',
    location: 'Coimbatore, India',
    duration: 'June 2024 – October 2024',
    responsibilities: [
      'Conducted end-to-end manual testing across responsive web applications, identifying over 50 major UI/UX defects.',
      'Authored clear bug reports with detailed replication steps, helping speed up patch development cycles.',
      'Enforced comprehensive Software Quality Assurance (SQA) methodologies and sanity testing suites.',
      'Executed functional validation testing, user acceptance criteria verification, and cross-browser consistency checks.'
    ],
    isInternship: true,
    technologies: ['Manual Testing', 'Bug Reporting', 'SQA', 'Validation Testing', 'Chrome DevTools', 'Jira']
  }
];

export const EDUCATION_LIST: Education[] = [
  {
    school: 'KGiSL Institute of Information Management',
    degree: 'Master of Computer Applications (MCA)',
    duration: '2025 – 2027',
    cgpa: '6.52',
    details: 'Specializing in Advanced Software Engineering, Cloud Computing Databases, and Modern Web Architectures.'
  },
  {
    school: 'Kongunadu Arts and Science College',
    degree: 'B.Sc. Computer Science',
    duration: '2021 – 2024',
    cgpa: '7.89',
    details: 'Completed core curriculum covering Data Structures, OOPs in C++/Java, Relational Database Management Systems, and Software Testing.'
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'CyberSecurity Essentials',
    issuer: 'Cisco Networking Academy',
    year: '2024',
    description: 'Foundational certification covering threat intelligence, endpoint security, cryptography, and network defense architectures.'
  },
  {
    name: 'Test Engineer',
    issuer: 'ITC Infotech STEM Program',
    year: '2024',
    description: 'Professional validation program centering on robust test planning, test case designs, defect life cycles, and manual verification methodologies.'
  },
  {
    name: 'Python with Data Science',
    issuer: 'SWAYAM NPTEL',
    year: '2023',
    description: 'NPTEL certified program covering exploratory data analysis, mathematical modeling, pandas, numpy, and regression implementations in Python.'
  }
];

export const LANGUAGES: Language[] = [
  { name: 'Tamil', level: 100, fluency: 'Native' },
  { name: 'English', level: 90, fluency: 'Professional' },
  { name: 'Malayalam', level: 75, fluency: 'Conversational' }
];

export const HOBBIES: Hobby[] = [
  {
    name: 'Travel',
    iconName: 'Compass',
    description: 'Exploring scenic landscapes, driving route networks, and discovering architectural landmarks.'
  },
  {
    name: 'Exploring New Cultures',
    iconName: 'Globe',
    description: 'Connecting with people, learning historical regional insights, and experiencing diverse culinary arts.'
  },
  {
    name: 'Learning Technology',
    iconName: 'Cpu',
    description: 'Experimenting with bleeding-edge libraries, configuring custom automation, and hosting side-projects.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'bookstore',
    title: 'Online Bookstore Using MERN',
    category: 'Full Stack',
    description: 'Developed a comprehensive full-stack e-commerce bookstore featuring secure JWT authentication, reactive catalog searches, a persistent user shopping cart, automated order processing, an advanced admin inventory dashboard, and standardized REST API endpoints.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS', 'Redux Toolkit', 'JWT'],
    demoUrl: 'https://github.com/anirudh123a/mern-bookstore',
    githubUrl: 'https://github.com/anirudh123a/mern-bookstore',
    image: 'bg-gradient-to-br from-blue-600 via-indigo-900 to-slate-950'
  },
  {
    id: 'interactive-portfolio',
    title: 'Awwwards-Style Developer Portfolio',
    category: 'Frontend',
    description: 'Designed a fully interactive, responsive developer portfolio utilizing cutting-edge WebGL canvas physics, real-time cursor physics tracking, glassmorphism UI/UX details, and robust scroll-triggered layout transitions.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'HTML5 Canvas'],
    demoUrl: '#',
    githubUrl: 'https://github.com/anirudh123a/react-portfolio',
    image: 'bg-gradient-to-br from-teal-500 via-blue-900 to-black'
  },
  {
    id: 'qa-sanity-suite',
    title: 'Automated E-commerce SQA Sanity Suite',
    category: 'QA / Testing',
    description: 'Built a customized suite of manual and automated regression checklists, test logs, and sanity tests targeting complex shopping workflows. Documented test metrics, traceability matrices, and comprehensive bug logs.',
    technologies: ['Manual Testing', 'QA Metrics', 'Sanity Suites', 'Defect Life-cycle', 'Jira Tracking'],
    demoUrl: '#',
    githubUrl: 'https://github.com/anirudh123a/qa-sanity-testing',
    image: 'bg-gradient-to-br from-purple-600 via-blue-950 to-slate-950'
  }
];
