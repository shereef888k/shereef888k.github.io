export const profile = {
  fullName: 'Muhammed Shereef K.',
  shortName: 'SHEREEF',
  monogram: 'MSK',
  headline: 'AI/ML & AI Full-Stack Developer | Healthcare AI',
  heroEyebrow: 'MUHAMMED SHEREEF K.',
  heroTitle: 'AI/ML & AI FULL-STACK DEVELOPER',
  heroSubtitle: 'HEALTHCARE AI & INTELLIGENT SYSTEMS.',
  heroDescription:
    'Entry-level AI/ML and AI Full-Stack Developer with a BCA specializing in Artificial Intelligence, Machine Learning, Robotics and IoT. Internship experience developing Python applications, RAG chatbots, Flask APIs and semantic search, complemented by training in NLP and medical coding.',
  positions: ['AI/ML Developer', 'AI Full-Stack Developer', 'Healthcare AI'],
  availableForOpportunities: true,
  availabilityText: 'Immediately Available · UAE Visit Visa · Dubai / UAE & International',
  availabilityDetail:
    'Immediately available | UAE Visit Visa | Willing to relocate · Preferred location: Dubai / UAE; open to international opportunities.',
  bioParagraphs: [
    'Entry-level AI/ML and AI Full-Stack Developer with a Bachelor of Computer Applications (BCA) specializing in Artificial Intelligence, Machine Learning, Robotics and IoT from Yenepoya (Deemed to be University).',
    'I have hands-on internship experience developing Python applications, retrieval-augmented generation (RAG) chatbots, Flask backend APIs, and semantic search with FAISS and Sentence Transformers, complemented by training in NLP and medical coding. I have built healthcare-focused projects for medical report analysis and patient triage and am seeking AI/ML, full-stack, and healthcare AI opportunities in Dubai, the UAE, and internationally.',
  ],
  problemSolvingApproach:
    'I start by clarifying the core clinical or user workflow, structure document ingestion and retrieval pipelines with clean Python APIs, pair them with focused frontend interfaces, and validate every flow in real deployment.',
  location: 'Kasaragod, Kerala, India',
  preferredLocation: 'Dubai / UAE & International',
  languages: ['English (Fluent)', 'Hindi (Fluent)', 'Malayalam (Native)'],
  email: 'shereef888k@gmail.com',
  phone: '+91 9207101461',
  links: {
    linkedin: 'https://www.linkedin.com/in/muhammed-shereef-k-0b3094292/',
    github: 'https://github.com/shereef888k',
    portfolio: 'https://shereef888k.github.io/',
    instagram: 'https://www.instagram.com/shereef_k_/',
  },
  resumePdf: './Muhammed-Shereef-K-Resume.pdf',
  portrait: {
    src: './assets/portrait-720.webp',
    srcSet: './assets/portrait-420.webp 420w, ./assets/portrait-720.webp 720w, ./assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Muhammed Shereef K.',
  },
  interests: [
    'Artificial Intelligence & Machine Learning',
    'Healthcare AI & Medical Coding',
    'AI Full-Stack Development',
    'Robotics and IoT',
  ],
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  certificates: { label: string; href: string }[];
};

export const experiences: ExperienceItem[] = [
  {
    id: 'shikshavertex',
    company: 'ShikshaVertex',
    role: 'Artificial Intelligence & Medical Coding Intern',
    period: 'May 2026 – Oct 2026',
    location: 'Remote',
    type: 'NLP, AI & Medical Coding',
    summary:
      'Dual-track internship combining Python data analysis and NLP classification projects with medical terminology, healthcare documentation, and medical coding workflows.',
    highlights: [
      'Used Python for data analysis and preprocessing during AI training and project work.',
      'Worked on NLP, text classification and sentiment analysis, including Netflix content analysis and IMDb review classification.',
      'Studied medical terminology, healthcare documentation and medical coding workflows.',
    ],
    technologies: [
      'Python',
      'NLP',
      'Text Classification',
      'Sentiment Analysis',
      'Data Preprocessing',
      'Medical Coding',
      'Healthcare Documentation',
    ],
    certificates: [
      {
        label: 'AI Completion Certificate',
        href: './Muhammed_Shereef_K_8592c7b4-136c-4bfe-b3e4-ddc185113c11.pdf',
      },
      {
        label: 'Medical Coding Certificate',
        href: './Muhammed_Shereef_K_e121e743-89c5-4112-87da-b4d15bf563a5.pdf',
      },
    ],
  },
  {
    id: 'qtest-solutions',
    company: 'QTest Solutions',
    role: 'AI Full Stack Intern',
    period: 'Mar 2026 – May 2026',
    location: 'Kozhikode, Kerala, India',
    type: 'RAG & Full-Stack Engineering',
    summary:
      'Developed an AI chatbot using retrieval-augmented generation (RAG), semantic search pipelines, and Flask backend APIs integrated with frontend services.',
    highlights: [
      'Developed an AI chatbot using retrieval-augmented generation (RAG).',
      'Implemented semantic search with FAISS and Sentence Transformers.',
      'Built Flask backend APIs and integrated the frontend with AI application services.',
    ],
    technologies: ['Python', 'RAG', 'FAISS', 'Sentence Transformers', 'Semantic Search', 'Flask', 'REST APIs'],
    certificates: [
      {
        label: 'QTest AI Internship Certificate',
        href: './Internship_Certificate_Muhammed_Shereef.pdf',
      },
    ],
  },
];

export const education = {
  degree: 'Bachelor of Computer Applications (BCA), Artificial Intelligence, Machine Learning, Robotics and IoT',
  institution: 'Yenepoya (Deemed to be University)',
  location: 'Mangaluru, Karnataka, India',
  collaboration: 'In collaboration with Microsoft',
  period: 'Jul 2023 – May 2026',
  specializations: ['Artificial Intelligence', 'Machine Learning', 'Robotics', 'IoT'],
  photo: './graduation.jpeg',
  photoWebp: './assets/graduation.webp',
  summary:
    'Completed Bachelor of Computer Applications (BCA) specializing in Artificial Intelligence, Machine Learning, Robotics and IoT in collaboration with Microsoft.',
};

export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: { name: string; tag: string; context: string; evidence?: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming-data',
    title: 'Programming & Data',
    subtitle: 'Core languages, relational queries, and structured data handling',
    accent: '#4D8DFF',
    skills: [
      { name: 'Python', tag: 'PY', context: 'AI pipelines, Flask/FastAPI backends & data analysis', evidence: 'QTest · ShikshaVertex · Healthcare AI' },
      { name: 'Java', tag: 'JV', context: 'Object-oriented programming & class libraries', evidence: 'Coursera Java OOP & Class Library' },
      { name: 'JavaScript', tag: 'JS', context: 'Full-stack web logic & Node.js services', evidence: 'Blood Support · React / Next.js Apps' },
      { name: 'TypeScript', tag: 'TS', context: 'Type-safe frontend & dashboard engineering', evidence: 'AI Admin Dashboard · Portfolio' },
      { name: 'SQL', tag: 'SQ', context: 'Relational queries & structured storage', evidence: 'Hospital AI (SQLite) · DBMS' },
      { name: 'HTML', tag: 'H5', context: 'Semantic, accessible web markup', evidence: 'Coursera HTML5 · Web Apps' },
      { name: 'CSS', tag: 'CS', context: 'Responsive layout & UI styling', evidence: 'All Deployed Web Apps' },
      { name: 'MySQL', tag: 'MY', context: 'Relational database design & management', evidence: 'BCA Database Systems' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Retrieval-augmented generation, semantic search, NLP, and ML models',
    accent: '#36D9E8',
    skills: [
      { name: 'Machine Learning', tag: 'ML', context: 'Supervised classification & scikit-learn models', evidence: 'Hospital AI (Random Forest) · IBM ML' },
      { name: 'NLP', tag: 'NL', context: 'Text classification, sentiment & clinical extraction', evidence: 'ShikshaVertex · Medical Report Analyzer' },
      { name: 'RAG', tag: 'RG', context: 'Retrieval-Augmented Generation chatbot pipelines', evidence: 'QTest Solutions AI Internship' },
      { name: 'FAISS', tag: 'FS', context: 'Vector similarity indexing for semantic retrieval', evidence: 'QTest Solutions RAG Chatbot' },
      { name: 'Sentence Transformers', tag: 'ST', context: 'Dense text embeddings for semantic search', evidence: 'QTest Solutions RAG Chatbot' },
      { name: 'Semantic Search', tag: 'SS', context: 'Context-aware knowledge base matching', evidence: 'QTest Solutions · RAG Pipelines' },
      { name: 'Text Classification', tag: 'TC', context: 'Sentiment and category prediction pipelines', evidence: 'IMDb Classifier · ShikshaVertex' },
      { name: 'Data Analysis', tag: 'DA', context: 'Exploratory analysis & structured insights', evidence: 'Netflix Content Explorer · IBM' },
      { name: 'Data Preprocessing', tag: 'DP', context: 'Text cleaning, OCR extraction & feature prep', evidence: 'Medical Report Analyzer · ShikshaVertex' },
    ],
  },
  {
    id: 'backend-fullstack',
    title: 'Backend & Full-Stack',
    subtitle: 'Python/Node.js backend APIs, document OCR, and modern React/Next.js UIs',
    accent: '#4D8DFF',
    skills: [
      { name: 'Flask', tag: 'FL', context: 'Python REST APIs & medical report ingestion', evidence: 'QTest Solutions · Medical Report Analyzer' },
      { name: 'FastAPI', tag: 'FA', context: 'High-speed Python API backend for triage', evidence: 'Hospital AI System' },
      { name: 'React', tag: 'RE', context: 'Interactive component-driven web frontends', evidence: 'Medical Report Analyzer · AI Admin Dashboard' },
      { name: 'Next.js', tag: 'NX', context: 'Modern React web apps & dashboards', evidence: 'Hospital AI System · AI Admin Dashboard' },
      { name: 'Node.js & Express', tag: 'NX', context: 'JavaScript backend APIs & routing', evidence: 'Blood Support System' },
      { name: 'MongoDB & SQLite', tag: 'DB', context: 'Document & embedded relational persistence', evidence: 'Blood Support (MongoDB) · Hospital AI (SQLite)' },
      { name: 'REST APIs', tag: 'AP', context: 'Frontend integration with AI & backend services', evidence: 'QTest · AI Admin Dashboard · Hospital AI' },
      { name: 'Tesseract OCR & pdfplumber', tag: 'OC', context: 'PDF and image document text extraction', evidence: 'Medical Report Analyzer' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Platforms',
    subtitle: 'Certified Microsoft Azure foundations and web deployment infrastructure',
    accent: '#36D9E8',
    skills: [
      { name: 'Microsoft Azure Fundamentals', tag: 'AZ', context: 'Azure AI, Data, Security & Power Platform', evidence: '5x Microsoft Certified (2025–2026)' },
      { name: 'AWS', tag: 'AW', context: 'Cloud services & deployment fundamentals', evidence: 'Cloud Foundations' },
      { name: 'Google Cloud Platform', tag: 'GC', context: 'Cloud compute & AI platform ecosystem', evidence: 'Cloud Foundations' },
      { name: 'Vercel', tag: 'VC', context: 'Production deployment for AI & Next.js apps', evidence: 'Medical Report Analyzer · Hospital AI · Dashboard' },
      { name: 'Netlify', tag: 'NL', context: 'CDN hosting for community web platforms', evidence: 'Blood Support System' },
    ],
  },
  {
    id: 'healthcare',
    title: 'Healthcare Technology',
    subtitle: 'Clinical terminology, medical coding standards, and health-tech workflows',
    accent: '#36D9E8',
    skills: [
      { name: 'Medical Terminology', tag: 'MT', context: 'Clinical vocabulary & diagnostic context', evidence: 'ShikshaVertex Medical Coding' },
      { name: 'Medical Coding Fundamentals', tag: 'MC', context: 'Healthcare classification & coding workflows', evidence: 'ShikshaVertex Certificate (Oct 2026)' },
      { name: 'Healthcare Documentation', tag: 'HD', context: 'Structured lab reports & triage records', evidence: 'Medical Report Analyzer · Hospital AI' },
    ],
  },
  {
    id: 'robotics-iot',
    title: 'Robotics & IoT',
    subtitle: 'Sensor-driven embedded prototypes and real-time motor control',
    accent: '#4D8DFF',
    skills: [
      { name: 'Arduino', tag: 'AR', context: 'Microcontroller programming & actuation', evidence: 'Human Following Robot' },
      { name: 'Ultrasonic Sensors', tag: 'US', context: 'Distance sensing & obstacle detection', evidence: 'Human Following Robot' },
      { name: 'IR Sensors', tag: 'IR', context: 'Infrared proximity & target tracking', evidence: 'Human Following Robot' },
      { name: 'IoT', tag: 'IO', context: 'Embedded sensor workflows & hardware control', evidence: 'BCA Specialization · Wingspan IoT' },
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    subtitle: 'Version control, repository collaboration, and frontend integration',
    accent: '#4D8DFF',
    skills: [
      { name: 'Git', tag: 'GT', context: 'Version control & collaborative workflows', evidence: 'All Projects & Internships' },
      { name: 'GitHub', tag: 'GH', context: 'Source hosting & GitHub Pages CI/CD', evidence: 'github.com/shereef888k' },
      { name: 'Frontend Integration', tag: 'FI', context: 'Connecting UIs with AI & REST backends', evidence: 'QTest Solutions · Full-Stack Projects' },
    ],
  },
];

export type ProjectVisualType =
  | 'medical-report'
  | 'hospital-triage'
  | 'blood-support'
  | 'admin-dashboard'
  | 'imdb-sentiment'
  | 'netflix-explorer'
  | 'robot-hardware';

export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  year: string;
  status: string;
  featuredHealthcare?: boolean;
  summary: string;
  problem: string;
  implementation: string;
  stack: string[];
  highlights: string[];
  live?: string;
  github?: string;
  visual: ProjectVisualType;
  accent: string;
  hasHardwareMedia?: boolean;
};

export const projects: Project[] = [
  {
    id: 'medical-report-analyzer',
    title: 'Medical Report Analyzer',
    shortTitle: 'Medical Report Analyzer',
    category: 'Healthcare AI · OCR & RAG',
    year: '2026',
    status: 'Live on Vercel',
    featuredHealthcare: true,
    summary:
      'Built PDF/image medical-report ingestion with Flask, pdfplumber and Tesseract OCR; extracted blood-test indicators and integrated report-context chat.',
    problem:
      'Patients and non-specialists often struggle to interpret unstructured lab PDFs and scanned blood-test reports filled with technical clinical abbreviations.',
    implementation:
      'Engineered a Flask backend combining pdfplumber for digital PDFs and Tesseract OCR for scanned images, extracting blood-test indicators and powering a React interface with report-context chat.',
    stack: ['Python', 'Flask', 'React', 'Tesseract OCR', 'pdfplumber'],
    highlights: [
      'PDF and scanned image medical-report ingestion via pdfplumber and Tesseract OCR',
      'Automated extraction of blood-test indicators and lab parameters',
      'Integrated report-context chat for structured clinical Q&A',
      'Responsive React frontend deployed live on Vercel',
    ],
    live: 'https://medical-report-analyzer-beta.vercel.app',
    github: 'https://github.com/shereef888k/medical-report-analyzer',
    visual: 'medical-report',
    accent: '#36D9E8',
  },
  {
    id: 'hospital-ai-system',
    title: 'Hospital AI System — Patient Triage & Department Guidance',
    shortTitle: 'Hospital AI Triage System',
    category: 'Healthcare AI · ML & Full-Stack',
    year: '2026',
    status: 'Live on Vercel',
    featuredHealthcare: true,
    summary:
      'Built a triage prototype combining emergency rules and urgency scoring with Random Forest department suggestions and SQLite patient history.',
    problem:
      'Manual hospital intake and initial department routing can slow down patient handling when prioritizing urgent symptoms across clinical departments.',
    implementation:
      'Developed a FastAPI backend pairing deterministic emergency rules and urgency scoring with a scikit-learn Random Forest department classifier, SQLite patient history storage, and a Next.js UI.',
    stack: ['Python', 'FastAPI', 'scikit-learn', 'Next.js', 'SQLite'],
    highlights: [
      'Emergency rules paired with structured urgency scoring',
      'Random Forest model for clinical department routing suggestions',
      'SQLite persistence for patient intake records and triage history',
      'Next.js frontend connected to FastAPI triage endpoints',
    ],
    live: 'https://hospital-ai-system-five.vercel.app',
    visual: 'hospital-triage',
    accent: '#4D8DFF',
  },
  {
    id: 'blood-support-system',
    title: 'Blood Support System',
    shortTitle: 'Blood Support System',
    category: 'Healthcare Web Platform',
    year: '2025',
    status: 'Live on Netlify',
    featuredHealthcare: true,
    summary:
      'Developed donor and emergency-request management with blood-group matching, donor availability and prefilled WhatsApp contact links.',
    problem:
      'Urgent community blood requirements depend on quickly finding available donors by blood group and initiating immediate contact on mobile devices.',
    implementation:
      'Built a full-stack donor and emergency-request platform using JavaScript, Node.js, Express, and MongoDB with blood-group matching, availability status tracking, and prefilled WhatsApp contact links.',
    stack: ['JavaScript', 'Node.js', 'Express', 'MongoDB'],
    highlights: [
      'Donor registration and emergency blood request management',
      'Blood-group matching and live donor availability filtering',
      'Prefilled WhatsApp contact links for immediate coordination',
      'Deployed live on Netlify',
    ],
    live: 'https://nationalclub-bloodsupport.netlify.app',
    visual: 'blood-support',
    accent: '#36D9E8',
  },
  {
    id: 'ai-admin-dashboard',
    title: 'AI Admin Dashboard',
    shortTitle: 'AI Admin Dashboard',
    category: 'AI Tooling · Full-Stack',
    year: '2026',
    status: 'Live on Vercel',
    summary:
      'Built an admin interface for document upload, file management, backend-status monitoring and chatbot testing through REST APIs.',
    problem:
      'AI chatbot and RAG backends need an operational console to upload knowledge documents, manage files, verify service health, and test responses.',
    implementation:
      'Created a typed Next.js, React, and TypeScript admin console wired to REST APIs for document ingestion, file management, backend status checks, and interactive chatbot testing.',
    stack: ['Next.js', 'React', 'TypeScript', 'REST APIs'],
    highlights: [
      'Knowledge-base document upload and file management controls',
      'Backend service status monitoring through REST APIs',
      'Interactive chatbot testing panel inside the admin console',
      'Built with Next.js, React, and TypeScript on Vercel',
    ],
    live: 'https://ai-admin-dashboard.vercel.app/dashboard',
    visual: 'admin-dashboard',
    accent: '#4D8DFF',
  },
  {
    id: 'imdb-sentiment-classifier',
    title: 'IMDb Review Sentiment Classifier',
    shortTitle: 'IMDb Sentiment Classifier',
    category: 'NLP · Text Classification',
    year: '2026',
    status: 'ShikshaVertex AI Project',
    summary:
      'Built a Python NLP sentiment classification workflow for IMDb movie reviews during the ShikshaVertex Artificial Intelligence internship.',
    problem:
      'Raw user-generated movie reviews contain noisy unstructured text that requires systematic preprocessing and feature engineering before classification.',
    implementation:
      'Applied Python text cleaning, preprocessing, and supervised NLP sentiment classification workflows to categorize positive and negative IMDb movie reviews.',
    stack: ['Python', 'NLP', 'Text Classification', 'Data Preprocessing'],
    highlights: [
      'Text preprocessing and normalization pipeline in Python',
      'Supervised sentiment classification on IMDb review datasets',
      'Completed during the ShikshaVertex Artificial Intelligence internship',
    ],
    visual: 'imdb-sentiment',
    accent: '#36D9E8',
  },
  {
    id: 'netflix-content-explorer',
    title: 'Netflix Content Explorer',
    shortTitle: 'Netflix Content Explorer',
    category: 'Python · Data Analysis',
    year: '2026',
    status: 'ShikshaVertex AI Project',
    summary:
      'Analyzed Netflix movies and TV shows catalog datasets using Python data preprocessing and exploratory analysis during the ShikshaVertex internship.',
    problem:
      'Large streaming catalog datasets require structured cleaning and exploratory analysis to uncover genre distributions, release trends, and content patterns.',
    implementation:
      'Used Python data analysis and preprocessing workflows to clean catalog metadata, explore movie/TV show distributions, and surface structured dataset insights.',
    stack: ['Python', 'Data Analysis', 'Data Preprocessing', 'NLP'],
    highlights: [
      'Dataset preprocessing and missing-value handling in Python',
      'Exploratory analysis across Netflix movies and TV shows metadata',
      'Completed during the ShikshaVertex Artificial Intelligence internship',
    ],
    visual: 'netflix-explorer',
    accent: '#4D8DFF',
  },
  {
    id: 'human-following-robot',
    title: 'Human Following Robot',
    shortTitle: 'Human Following Robot',
    category: 'Robotics · Embedded IoT',
    year: '2026',
    status: 'Hardware Prototype',
    summary:
      'Built a sensor-based robotic prototype to detect and follow a person using ultrasonic sensors, IR sensors, Arduino, and motor control.',
    problem:
      'An autonomous ground robot must continuously measure human target proximity and direction and steer safely without colliding with nearby obstacles.',
    implementation:
      'Integrated ultrasonic and infrared sensors onto an Arduino-controlled motor chassis to detect human movement and drive real-time steering and following behavior.',
    stack: ['Arduino', 'Ultrasonic Sensors', 'IR Sensors', 'IoT'],
    highlights: [
      'Ultrasonic distance sensing paired with infrared target detection',
      'Real-time motor control for autonomous human following',
      'Obstacle avoidance and chassis steering logic',
      'Documented with 4 hardware build photos and 5 demonstration videos',
    ],
    visual: 'robot-hardware',
    accent: '#36D9E8',
    hasHardwareMedia: true,
  },
];

export const robotMedia = {
  images: [
    { src: './1.jpeg', alt: 'Human Following Robot — Arduino controller & sensor wiring' },
    { src: './2.jpeg', alt: 'Human Following Robot — Ultrasonic assembly & chassis' },
    { src: './3.jpeg', alt: 'Human Following Robot — Sensor calibration & hardware frame' },
    { src: './4.jpeg', alt: 'Human Following Robot — Motor driver & power integration' },
  ],
  videos: [
    { src: './9.mp4', title: 'Target Tracking & Motion Following' },
    { src: './10.mp4', title: 'Ultrasonic Sensor Obstacle Detection' },
    { src: './6.mp4', title: 'Chassis Drive & Directional Steering' },
    { src: './7.mp4', title: 'Autonomous Following in Motion' },
    { src: './8.mp4', title: 'Prototype Speed & Response Test' },
  ],
};

export const nssAward = {
  title: 'University NSS Best Volunteer Award 2025–26',
  institution: 'Yenepoya (Deemed to be University)',
  presenter: 'Presented by Dr. Amitabh Ranjan (Registrar, Indian Institute of Public Administration)',
  summary:
    'Honoured with the University NSS Best Volunteer Award for 2025–26 at Yenepoya (Deemed to be University) in recognition of leadership, community service initiatives, and social impact contributions.',
  quote:
    'Grateful to everyone who supported me throughout this journey. Privileged to receive this honor from Dr. Amitabh Ranjan, Registrar, Indian Institute of Public Administration.',
  photos: [
    { src: './nss-award-2.jpeg', alt: 'Receiving the University NSS Best Volunteer Award 2025–26 from Dr. Amitabh Ranjan' },
    { src: './nss-award-1.jpeg', alt: 'University NSS Best Volunteer Awardees group photograph on stage' },
    { src: './nss-award-3.jpeg', alt: 'University NSS Award ceremony moment 3' },
    { src: './nss-award-4.jpeg', alt: 'University NSS Award ceremony moment 4' },
  ],
};

export const leadershipHighlights = [
  {
    title: 'University NSS Best Volunteer Award',
    period: '2025 – 2026',
    org: 'Yenepoya (Deemed to be University)',
    detail: 'Recognized for community leadership, health drives, and social awareness initiatives.',
  },
  {
    title: 'Global Youth Summit 2025 Volunteer',
    period: '2025',
    org: 'Global Youth Summit',
    detail: 'Assisted in international delegate coordination, event logistics, and operations.',
  },
  {
    title: 'Feedback Control in Mobile Robots',
    period: '2025',
    org: 'Yenepoya Technical Seminar',
    detail: 'Presented technical seminar on sensor feedback loops and PID control in autonomous robots.',
  },
  {
    title: 'Anti-Drug Awareness Walkathon Organizer',
    period: '2025',
    org: 'NSS Community Initiative',
    detail: 'Organized campus and community awareness walkathon focused on synthetic drug prevention.',
  },
];

export type Certification = {
  id: string;
  issuer: string;
  name: string;
  link: string;
  category: 'Resume Highlights' | 'Microsoft' | 'Internships' | 'AI & ML' | 'Robotics & IoT' | 'Core Tech';
  date: string;
  featured?: boolean;
  description: string;
};

export const certifications: Certification[] = [
  // Highlighted on New Master Resume (exact dates verified against PDFs)
  {
    id: 'ms-ai-900',
    issuer: 'Microsoft',
    name: 'Azure AI Fundamentals',
    link: './Azure AI Fundamentals.pdf',
    category: 'Microsoft',
    date: 'Mar 2026',
    featured: true,
    description: 'Issued March 2, 2026 · Machine learning, computer vision, and NLP workloads on Azure.',
  },
  {
    id: 'ms-az-900',
    issuer: 'Microsoft',
    name: 'Azure Fundamentals',
    link: './Azure Fundamentals.pdf',
    category: 'Microsoft',
    date: 'Feb 2026',
    featured: true,
    description: 'Issued February 13, 2026 · Core cloud concepts, Azure architecture, and governance.',
  },
  {
    id: 'ms-dp-900',
    issuer: 'Microsoft',
    name: 'Azure Data Fundamentals',
    link: './Azure Data Fundamentals.pdf',
    category: 'Microsoft',
    date: 'Jan 2025',
    featured: true,
    description: 'Issued January 15, 2025 · Relational, non-relational, and analytics concepts on Azure.',
  },
  {
    id: 'ms-pl-900',
    issuer: 'Microsoft',
    name: 'Power Platform Fundamentals',
    link: './Power Platform Fundamentals.pdf',
    category: 'Microsoft',
    date: 'Mar 2026',
    featured: true,
    description: 'Issued March 2, 2026 · Low-code app building, automation, and analytics.',
  },
  {
    id: 'ms-sc-900',
    issuer: 'Microsoft',
    name: 'Security, Compliance, and Identity Fundamentals',
    link: './Security Compliance and Identity Fundamentals.pdf',
    category: 'Microsoft',
    date: 'Feb 2026',
    featured: true,
    description: 'Issued February 10, 2026 · Cloud security, compliance, and identity management.',
  },
  {
    id: 'cs-sup-ml',
    issuer: 'IBM (Coursera)',
    name: 'Supervised Machine Learning: Classification',
    link: './Coursera WDUYDZMT2616.pdf',
    category: 'AI & ML',
    date: 'Apr 2025',
    featured: true,
    description: 'Issued April 4, 2025 · Classification algorithms, decision boundaries, and evaluation metrics.',
  },
  {
    id: 'shiksha-ai',
    issuer: 'ShikshaVertex',
    name: 'Certificate of Training Completion — Artificial Intelligence',
    link: './Muhammed_Shereef_K_8592c7b4-136c-4bfe-b3e4-ddc185113c11.pdf',
    category: 'Internships',
    date: 'Oct 2026',
    featured: true,
    description: '10 May 2026 – 28 Oct 2026 · Applied Artificial Intelligence training completion.',
  },
  {
    id: 'shiksha-med',
    issuer: 'ShikshaVertex',
    name: 'Certificate of Training Completion — Medical Coding',
    link: './Muhammed_Shereef_K_e121e743-89c5-4112-87da-b4d15bf563a5.pdf',
    category: 'Internships',
    date: 'Oct 2026',
    featured: true,
    description: '10 May 2026 – 28 Oct 2026 · Medical terminology and clinical coding completion.',
  },
  {
    id: 'omp-dubai',
    issuer: 'Dubai Future Foundation',
    name: 'One Million Prompters — Certificate of Completion',
    link: './One_Million_Prompters_Certificate.pdf',
    category: 'AI & ML',
    date: 'Verified PDF',
    featured: true,
    description: 'Prompt engineering for AI systems under the Dubai Centre for Artificial Intelligence initiative.',
  },
  {
    id: 'qtest-intern',
    issuer: 'QTest Solutions',
    name: 'AI Internship Certificate',
    link: './Internship_Certificate_Muhammed_Shereef.pdf',
    category: 'Internships',
    date: 'Apr 2026',
    featured: true,
    description: '2 Mar 2026 – 2 May 2026 · AI software development internship certificate.',
  },

  // Additional Verified Certificates (33 Total PDFs Preserved)
  {
    id: 'ws-ml-py',
    issuer: 'Wingspan (Infosys Springboard)',
    name: 'Explore Machine Learning using Python',
    link: './1-f1178325-04ad-4ebc-83df-8bb76acdb2c6.pdf',
    category: 'AI & ML',
    date: 'Mar 2025',
    description: 'Completed March 27, 2025 · Supervised ML model training and evaluation in Python.',
  },
  {
    id: 'cs-ai-everyone',
    issuer: 'DeepLearning.AI (Coursera)',
    name: 'AI For Everyone',
    link: './Coursera MP0EWFNWUEIO.pdf',
    category: 'AI & ML',
    date: 'Oct 2024',
    description: 'Issued October 9, 2024 · AI capabilities, project workflows, and practical AI strategy.',
  },
  {
    id: 'cs-intro-ai',
    issuer: 'IBM (Coursera)',
    name: 'Introduction to Artificial Intelligence (AI)',
    link: './Coursera KQEAFRFA586C.pdf',
    category: 'AI & ML',
    date: 'Oct 2024',
    description: 'Issued October 14, 2024 · Core concepts and real-world applications of artificial intelligence.',
  },
  {
    id: 'cs-unsup-ml',
    issuer: 'IBM (Coursera)',
    name: 'Unsupervised Machine Learning',
    link: './Coursera NTRNMJVIGZBW.pdf',
    category: 'AI & ML',
    date: 'Apr 2025',
    description: 'Issued April 4, 2025 · Clustering, dimensionality reduction, and anomaly detection.',
  },
  {
    id: 'cs-ml-cap',
    issuer: 'IBM (Coursera)',
    name: 'Machine Learning Capstone',
    link: './Coursera RU59ODG78DCT.pdf',
    category: 'AI & ML',
    date: 'Apr 2025',
    description: 'Issued April 4, 2025 · End-to-end machine learning pipeline implementation and validation.',
  },
  {
    id: 'cs-dl-rl',
    issuer: 'IBM (Coursera)',
    name: 'Deep Learning and Reinforcement Learning',
    link: './Coursera ME4JUH36CTZD.pdf',
    category: 'AI & ML',
    date: 'Apr 2025',
    description: 'Issued April 4, 2025 · Neural networks, deep representations, and reinforcement learning.',
  },
  {
    id: 'cs-dataviz',
    issuer: 'IBM (Coursera)',
    name: 'Data Visualization with Python',
    link: './Coursera HLWR8ZJYIV9X.pdf',
    category: 'AI & ML',
    date: 'Apr 2025',
    description: 'Issued April 12, 2025 · Analytical plotting and exploratory visualization using Python.',
  },
  {
    id: 'cs-rob-fund',
    issuer: 'Coursera',
    name: 'Fundamentals of Robotics & Industrial Automation',
    link: './Coursera NUBC3BZRFOIE.pdf',
    category: 'Robotics & IoT',
    date: 'Sep 2025',
    description: 'Robotic kinematics, actuators, and automated control systems.',
  },
  {
    id: 'cs-rob-eng',
    issuer: 'Coursera',
    name: 'Robotics Engineering & Applications',
    link: './Coursera E74B06YR612O.pdf',
    category: 'Robotics & IoT',
    date: 'Sep 2025',
    description: 'Sensor integration, control loops, and robotic hardware design.',
  },
  {
    id: 'cs-fluid',
    issuer: 'Coursera',
    name: 'Industrial Fluid Systems & Smart Factory Automation',
    link: './Coursera GW550I4MXQAZ.pdf',
    category: 'Robotics & IoT',
    date: 'Sep 2025',
    description: 'Pneumatic/hydraulic actuation and smart factory integration.',
  },
  {
    id: 'cs-cobot',
    issuer: 'Coursera',
    name: 'Collaborative Robotics in Industry (Specialization)',
    link: './Coursera NAVP7ZRHNWHG.pdf',
    category: 'Robotics & IoT',
    date: 'Sep 2025',
    description: 'Collaborative robotic systems, safety standards, and workflows.',
  },
  {
    id: 'cs-iot-intro',
    issuer: 'Coursera',
    name: 'Introduction to Internet of Things & Embedded Systems',
    link: './Coursera V6BP5VBPZYFS.pdf',
    category: 'Robotics & IoT',
    date: 'Feb 2025',
    description: 'Embedded microcontrollers, sensor telemetry, and IoT architecture.',
  },
  {
    id: 'ws-iot-201',
    issuer: 'Wingspan',
    name: 'Internet of Things 201',
    link: './ed5ec614-5de9-4f0e-80e9-548b18c54457.pdf',
    category: 'Robotics & IoT',
    date: 'Feb 2026',
    description: 'IoT hardware platforms and embedded sensor interfacing.',
  },
  {
    id: 'ws-iot-comm',
    issuer: 'Wingspan',
    name: 'IoT Communication Technologies',
    link: './e52b338b-901f-4be4-ac32-3f675b59b822.pdf',
    category: 'Robotics & IoT',
    date: 'Feb 2026',
    description: 'Wireless communication protocols, MQTT, and cloud telemetry.',
  },
  {
    id: 'ws-python',
    issuer: 'Wingspan (Infosys Springboard)',
    name: 'Basics of Python',
    link: './1-a9dcc8fc-0f62-44ef-8b9d-d7f339834013.pdf',
    category: 'Core Tech',
    date: 'Mar 2025',
    description: 'Issued March 27, 2025 · Python programming syntax, data structures, and algorithms.',
  },
  {
    id: 'cs-java-oop',
    issuer: 'LearnQuest (Coursera)',
    name: 'Intro to Object-Oriented Programming with Java',
    link: './Coursera KQSJGKEC6LDU.pdf',
    category: 'Core Tech',
    date: 'Feb 2024',
    description: 'Issued February 5, 2024 · Object-oriented principles, encapsulation, and class hierarchies.',
  },
  {
    id: 'cs-java-lib',
    issuer: 'Coursera',
    name: 'Java Class Library',
    link: './Coursera JJYFV6V866NX.pdf',
    category: 'Core Tech',
    date: 'Sep 2025',
    description: 'Java collections framework, I/O streams, and core utilities.',
  },
  {
    id: 'cs-html5',
    issuer: 'University of Michigan (Coursera)',
    name: 'Introduction to HTML5',
    link: './Coursera EOS6N1XOGTMA.pdf',
    category: 'Core Tech',
    date: 'Nov 2025',
    description: 'Issued November 3, 2025 · Modern semantic HTML5 markup and accessible web structure.',
  },
  {
    id: 'cs-net-fund',
    issuer: 'Akamai (Coursera)',
    name: 'Networking Fundamentals',
    link: './Coursera 92R6SQX5ZUXG.pdf',
    category: 'Core Tech',
    date: 'Apr 2024',
    description: 'Issued April 16, 2024 · TCP/IP model, subnetting, and modern network protocols.',
  },
  {
    id: 'cs-net-fwd',
    issuer: 'Coursera',
    name: 'Data Forwarding Across Computer Networks',
    link: './Coursera 5HV368DA44LM.pdf',
    category: 'Core Tech',
    date: 'Apr 2024',
    description: 'Routing algorithms, packet switching, and IP architecture.',
  },
  {
    id: 'ws-android',
    issuer: 'Wingspan',
    name: 'Online Android Course Training',
    link: './51a06a26-fc32-4143-9a0b-04a254055048.pdf',
    category: 'Core Tech',
    date: 'Feb 2026',
    description: 'Android mobile application development fundamentals.',
  },
  {
    id: 'cs-mkt',
    issuer: 'Google (Coursera)',
    name: 'Foundations of Digital Marketing & E-commerce',
    link: './Coursera PRT9XYNKBBS0.pdf',
    category: 'Core Tech',
    date: 'Oct 2024',
    description: 'Issued October 9, 2024 · Digital product strategy and web analytics fundamentals.',
  },
  {
    id: 'cs-canva',
    issuer: 'Coursera',
    name: 'Use Canva to Create Social Media Designs',
    link: './Coursera Q5M79BVZLAU4.pdf',
    category: 'Core Tech',
    date: 'Oct 2024',
    description: 'Visual hierarchy and presentation design principles.',
  },
];
