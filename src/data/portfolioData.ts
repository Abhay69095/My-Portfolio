export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'WEB' | 'FULL STACK' | 'SAP' | 'IOT';
  categoryLabel: string;
  description: string;
  technologies: string[];
  year: string;
  image: string;
  highlights: string[];
  challenge: string;
  solution: string;
  architecture: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface SkillItem {
  name: string;
  tooltip: string;
}

export interface SkillCategory {
  number: string;
  name: string;
  skills: SkillItem[];
}

export interface TimelineItem {
  year: string;
  title: string;
  type: 'EDUCATION' | 'SIMULATION' | 'SPECIALIZATION';
  institution: string;
  description: string;
}

export interface CertificationItem {
  number: string;
  title: string;
  issuer: string;
  year: string;
  credentialType: string;
}

export const PORTRAIT_OPTIONS = [
  {
    id: 'transparent-portrait',
    name: 'Transparent Studio Portrait',
    badge: 'TRANSPARENT SPEC',
    path: '/assets/images/abhay_transparent_portrait.png',
    description: 'Crisp studio portrait with transparent background, seamlessly blending with light and dark themes with zero borders.',
  },
  {
    id: 'navy-desk',
    name: 'Executive Desk Portrait (Navy)',
    badge: 'STUDIO DESK',
    path: '/assets/images/abhay_navy_desk_1791020706019.jpg',
    description: 'Executive portrait at workstation in dark navy shirt and glasses with laptop, pure white background.',
  },
  {
    id: 'navy-headshot',
    name: 'Studio Navy Headshot (1:1)',
    badge: 'AVATAR SPEC',
    path: '/assets/images/abhay_navy_headshot_1791020721293.jpg',
    description: 'Crisp studio headshot with dark glasses, neat beard and navy collared shirt on white background.',
  },
  {
    id: 'face-portrait',
    name: 'Studio Face Portrait (1:1)',
    badge: 'NEUTRAL STUDIO',
    path: '/assets/images/abhay_face_portrait_1791012620693.jpg',
    description: 'Crisp editorial headshot with balanced studio lighting and neutral architectural background.',
  },
  {
    id: 'original-photo',
    name: 'Original Profile Headshot',
    badge: 'CLASSIC',
    path: '/assets/images/abhay_sonone_real_photo.png',
    description: 'Classic professional headshot photography.',
  },
];

export const PORTRAIT_ASSET = '/assets/images/abhay_transparent_portrait.png';
export const AVATAR_ASSET = '/assets/images/abhay_transparent_portrait.png';
export const BLUEPRINT_ASSET = '/assets/images/hero_architectural_code_1791008401928.jpg';
export const OG_IMAGE_ASSET = '/assets/images/og_social_preview_1791012895485.jpg';
export const HERO_ASSET = PORTRAIT_ASSET;

export const PROFILE_DATA = {
  name: 'Abhay Sonone',
  role: 'Web Developer & SAP ABAP Developer',
  eyebrow: 'WEB DEVELOPER / SAP ABAP DEVELOPER',
  headline: 'BUILDING DIGITAL EXPERIENCES THAT WORK.',
  bio: "Hi, I'm Abhay — a BSc IT graduate and developer focused on modern web applications, SAP ABAP on S/4HANA, and building practical digital products.",
  location: 'Palghar, Maharashtra, India',
  availability: 'OPEN TO OPPORTUNITIES',
  timeframe: '2025 — PRESENT',
  email: 'sononeabhay6@gmail.com',
  github: 'https://github.com/Abhay69095',
  linkedin: 'https://www.linkedin.com/in/abhay-sonone-4a79312b4/',
  youtube: 'https://www.youtube.com/@itsabhay004',
  college: 'Sonopant Dandekar Arts, Commerce & Science College, Palghar',
  degree: 'BSc Information Technology',
  graduationYear: '2025',
  portrait: PORTRAIT_ASSET,
  avatar: AVATAR_ASSET,
};

export const PROJECTS: Project[] = [
  {
    id: 'freshmart',
    number: '01',
    title: 'FRESHMART',
    subtitle: 'Online Fresh Produce & Local Vendor E-Commerce Platform',
    category: 'FULL STACK',
    categoryLabel: 'FULL STACK / E-COMMERCE',
    description: 'A full-stack marketplace concept designed to help local fruit and vegetable vendors sell directly to nearby customers.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS', 'JWT', 'Cloudinary', 'Razorpay'],
    year: '2025',
    image: '/assets/images/freshmart_mockup_1791008421359.jpg',
    highlights: [
      'Direct farm-to-door catalog with real-time stock updates',
      'Geolocated vendor storefronts with custom inventory management',
      'Razorpay payment gateway & secure JWT session authentication',
      'Cloudinary media storage pipeline for vendor product photography'
    ],
    challenge: 'Local agricultural vendors struggle with middleman margins and lack a clean, low-friction digital storefront to sell perishable goods quickly.',
    solution: 'Designed an intuitive vendor-first catalog system with instant neighborhood dispatch scheduling, automated inventory thresholds, and single-click checkout.',
    architecture: 'React SPA on Vite, Node.js/Express REST microservice, MongoDB document store with geospacial queries, secure payment webhook listeners.',
    githubUrl: 'https://github.com/Abhay69095',
  },
  {
    id: 'skillswap',
    number: '02',
    title: 'SKILLSWAP',
    subtitle: 'Student Skill Exchange Platform',
    category: 'WEB',
    categoryLabel: 'WEB APP / COMMUNITY',
    description: 'A platform concept where students can exchange knowledge, skills and mentorship with each other.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    year: '2025',
    image: '/assets/images/skillswap_mockup_1791008438015.jpg',
    highlights: [
      'Reciprocal barter algorithm matching skills sought vs skills offered',
      'Direct peer messaging & scheduled mentorship session calendar',
      'Verified peer review and skill endorsement trust graph',
      'Minimalist distraction-free dashboard with dark and light aesthetic'
    ],
    challenge: 'Students possess complementary skills (e.g. one excels at React, another at Data Structures) but have no trusted campus-wide exchange medium without monetary barriers.',
    solution: 'Engineered a credit-free peer-to-peer knowledge barter model with matching queues, time-banking mechanics, and transparent student verification.',
    architecture: 'TypeScript client with modular hook state, Node.js API orchestrating matching trees and calendar availability slots.',
    githubUrl: 'https://github.com/Abhay69095',
  },
  {
    id: 'attendance',
    number: '03',
    title: 'STUDENT ATTENDANCE SYSTEM',
    subtitle: 'Attendance Management Platform',
    category: 'FULL STACK',
    categoryLabel: 'FULL STACK / EDUCATION',
    description: 'A web-based attendance system designed to simplify student attendance management.',
    technologies: ['HTML', 'Tailwind CSS', 'Flask', 'MySQL'],
    year: '2024',
    image: '/assets/images/attendance_mockup_1791008480900.jpg',
    highlights: [
      'Role-based access control for professors, department heads, and students',
      'Automated aggregate attendance computation with shortage warning flags',
      'One-click export of official institutional roll sheets to CSV/Excel',
      'Responsive mobile interface for fast lecture-hall roll marking'
    ],
    challenge: 'Manual paper roll calls waste 10–15 minutes per lecture and result in human transcription errors and slow compliance audits.',
    solution: 'Created an instantaneous lecture-level digital roll-call portal with batch marking, percentage deficit warnings, and zero latency.',
    architecture: 'Python Flask backend, MySQL normalized schema with indexing on roll numbers and course dates, lightweight Tailwind UI.',
    githubUrl: 'https://github.com/Abhay69095',
  },
  {
    id: 'ecounity',
    number: '04',
    title: 'ECOUNITY',
    subtitle: 'Smart Recycling Rewards System',
    category: 'IOT',
    categoryLabel: 'IOT / WEB',
    description: 'An IoT-focused recycling concept that combines smart waste collection with a points-based reward system.',
    technologies: ['ESP32', 'IoT', 'Web', 'Database'],
    year: '2024',
    image: '/assets/images/ecounity_iot_1791008465681.jpg',
    highlights: [
      'ESP32 microcontroller integration with ultrasonic fill-level sensors',
      'Automated weight sensing & recyclable material verification',
      'Gamified green points ledger redeemable for campus perks',
      'Centralized municipal collection route optimization map'
    ],
    challenge: 'Recycling participation drops when individuals lack tangible incentives and collection bins overflow unpredictably.',
    solution: 'Combined physical IoT smart bin telemetry with a transparent rewards ledger that immediately deposits points to user wallets upon disposal.',
    architecture: 'ESP32 Wi-Fi firmware sending telemetry over HTTP/MQTT to a web server, live dashboard rendering bin fill thresholds.',
    githubUrl: 'https://github.com/Abhay69095',
  },
  {
    id: 'sap-invoice',
    number: '05',
    title: 'SAP INVOICE FRAUD DETECTION',
    subtitle: 'Enterprise-focused SAP ABAP Application Concept',
    category: 'SAP',
    categoryLabel: 'SAP / ENTERPRISE',
    description: 'A RAP-based SAP S/4HANA project concept for identifying suspicious invoices and supporting approval workflows.',
    technologies: ['ABAP Cloud', 'RAP', 'CDS', 'S/4HANA', 'Fiori Elements', 'EML'],
    year: '2025',
    image: '/assets/images/sap_invoice_rap_1791008450536.jpg',
    highlights: [
      'RESTful Application Programming (RAP) business object modeling',
      'Core Data Services (CDS) entity views with risk parameter calculations',
      'Entity Manipulation Language (EML) for programmatic transactional control',
      'SAP Fiori Elements List Report & Object Page interface for compliance officers'
    ],
    challenge: 'Enterprise procurement departments face massive financial leakage from duplicate, modified, or irregular vendor invoices across high-volume ERP cycles.',
    solution: 'Architected an automated risk assessment pipeline directly on SAP S/4HANA, evaluating historical variance, duplicate invoice numbers, and unusual approval paths.',
    architecture: 'Clean Core ABAP Cloud implementation on SAP S/4HANA, CDS projection views, behavioral definitions (BDEF), and Fiori Elements UI.',
    githubUrl: 'https://github.com/Abhay69095',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    name: 'FRONTEND',
    skills: [
      { name: 'React', tooltip: 'Component-driven UI architecture, custom hooks, and modern client-side state management.' },
      { name: 'JavaScript', tooltip: 'ESNext standards, asynchronous event loops, DOM manipulation, and functional patterns.' },
      { name: 'TypeScript', tooltip: 'Static typing, interface contracts, generics, and compile-time correctness.' },
      { name: 'Tailwind CSS', tooltip: 'Utility-first styling, architectural grid systems, and custom design tokenization.' },
      { name: 'HTML', tooltip: 'Semantic document structure, accessible ARIA roles, and standard DOM hierarchy.' },
      { name: 'CSS', tooltip: 'Modern flexbox, CSS Grid layouts, custom variables, and fluid typography.' },
    ],
  },
  {
    number: '02',
    name: 'BACKEND',
    skills: [
      { name: 'Node.js', tooltip: 'Asynchronous event-driven runtime for microservices, servers, and backend logic.' },
      { name: 'Express', tooltip: 'Fast, unopinionated routing, middleware pipelines, and REST API design.' },
      { name: 'Flask', tooltip: 'Lightweight Python WSGI micro-framework for practical backend services and ML endpoints.' },
      { name: 'REST APIs', tooltip: 'Resource-oriented endpoint architecture, HTTP verbs, status codes, and schema design.' },
    ],
  },
  {
    number: '03',
    name: 'DATABASE',
    skills: [
      { name: 'MongoDB', tooltip: 'Document-oriented NoSQL database with dynamic JSON schemas and aggregation pipelines.' },
      { name: 'MySQL', tooltip: 'Relational database management, ACID transactions, foreign keys, and normalized schemas.' },
      { name: 'SQL', tooltip: 'Structured query language for data extraction, joins, indexing, and transactional operations.' },
    ],
  },
  {
    number: '04',
    name: 'SAP',
    skills: [
      { name: 'ABAP', tooltip: 'Advanced Business Application Programming — enterprise language powering SAP systems.' },
      { name: 'ABAP Cloud', tooltip: 'Modern cloud-ready development model for SAP S/4HANA adhering strictly to Clean Core.' },
      { name: 'RAP', tooltip: 'RESTful Application Programming Model for building transactional SAP applications.' },
      { name: 'CDS Views', tooltip: 'Core Data Services defining rich semantic data models directly on SAP HANA database.' },
      { name: 'OData', tooltip: 'Open Data Protocol for RESTful access to SAP business objects and services.' },
      { name: 'S/4HANA', tooltip: "SAP's flagship in-memory ERP suite for enterprise business process execution." },
      { name: 'Fiori Elements', tooltip: 'Metadata-driven UI framework for generating standard SAP enterprise web apps.' },
      { name: 'BTP', tooltip: 'SAP Business Technology Platform for building cloud extensions and integration services.' },
      { name: 'Clean Core', tooltip: 'Architectural methodology keeping the ERP core untouched via decoupled extensions.' },
      { name: 'EML', tooltip: 'Entity Manipulation Language for programmatic manipulation of RAP business objects.' },
      { name: 'AMDP', tooltip: 'ABAP Managed Database Procedures for executing native SQLScript inside SAP HANA.' },
    ],
  },
  {
    number: '05',
    name: 'TOOLS',
    skills: [
      { name: 'Git', tooltip: 'Distributed version control for change tracking, branching, and commit integrity.' },
      { name: 'GitHub', tooltip: 'Collaborative code hosting, pull requests, automated actions, and repositories.' },
      { name: 'VS Code', tooltip: 'Extensible modern code editor with language servers, linters, and debuggers.' },
      { name: 'Postman', tooltip: 'API testing platform for contract verification, automated collections, and debugging.' },
      { name: 'Figma', tooltip: 'Interface design tool for layout wireframes, typography scales, and component prototypes.' },
    ],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: '2020',
    title: 'SSC — Secondary School Certificate',
    type: 'EDUCATION',
    institution: 'Maharashtra State Board',
    description: 'Foundational education completed with high academic distinction in mathematics and science.',
  },
  {
    year: '2022',
    title: 'HSC — Higher Secondary Certificate',
    type: 'EDUCATION',
    institution: 'Maharashtra State Board (Science Stream)',
    description: 'Specialized in computer fundamentals, physical sciences, and analytical problem-solving.',
  },
  {
    year: '2025',
    title: 'BSc Information Technology',
    type: 'EDUCATION',
    institution: 'Sonopant Dandekar Arts, Commerce & Science College, Palghar',
    description: 'Graduating with extensive coursework in web development, database management systems, software engineering, and network architectures.',
  },
  {
    year: '2025',
    title: 'Deloitte Australia Data Analytics Simulation',
    type: 'SIMULATION',
    institution: 'Deloitte (via Forage)',
    description: 'Completed practical corporate simulation analyzing client telemetry, uncovering telemetry trends, and delivering data-driven executive briefings.',
  },
  {
    year: '2025 — Present',
    title: 'Web Engineering & SAP ABAP / S/4HANA Focus',
    type: 'SPECIALIZATION',
    institution: 'Independent & Enterprise Study',
    description: 'Dedicated focus on bridging modern React/TypeScript web engineering with enterprise SAP ABAP Cloud, RAP, and Clean Core methodologies.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    number: '01',
    title: 'Python Programming',
    issuer: 'Infosys Springboard',
    year: '2024',
    credentialType: 'Technical Certification',
  },
  {
    number: '02',
    title: 'Data Analytics',
    issuer: 'Infosys Springboard',
    year: '2024',
    credentialType: 'Analytical Specialization',
  },
  {
    number: '03',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia',
    year: '2025',
    credentialType: 'Industry Simulation',
  },
  {
    number: '04',
    title: 'MS-CIT (Information Technology)',
    issuer: 'Maharashtra Knowledge Corporation',
    year: '2021',
    credentialType: 'State IT Credential',
  },
  {
    number: '05',
    title: 'Web Designing Competition',
    issuer: 'Inter-College Tech Symposium',
    year: '2023',
    credentialType: 'Design & Code Award',
  },
];
