export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  year: string;
  badge: string;
  recognition?: string;
  description: string;
  problemStatement: string;
  architecture: string[];
  functionality: string[];
  technologies: string[];
  githubUrl?: string;
  accentColor: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  context: string;
  description: string;
  tags: string[];
  isGoal?: boolean;
}

export interface ToolkitPanel {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: { name: string; iconKey: string }[];
}

export const IDENTITY = {
  initials: 'PD',
  firstName: 'PRIYAL',
  lastName: 'DHOLAKIYA',
  fullName: 'Priyal Dholakiya',
  greeting: "HELLO, I'M PRIYAL.",
  roleLine: 'Mathematics and Computing Undergraduate | AI & Software Developer | Research Enthusiast',
  roleBadge: 'AI · ML · SOFTWARE ENGINEERING',
  heroShortIntro:
    'Building intelligent systems, exploring computational problems, and engineering research-oriented software with mathematical rigor.',
  locationLabel: 'L J UNIVERSITY · B.E. 2028',
  rightHeadline: 'Exploring Artificial Intelligence, Machine Learning & Computational Systems',
  rightSubtext:
    'Mathematics & Computing undergraduate focused on NLP, algorithmic problem solving, and full-stack software engineering.',
  email: 'priyaldholakiya21@gmail.com',
  github: 'https://github.com/priyaldholakiya21',
  linkedin: 'https://www.linkedin.com/in/priyal-dholakiya/',
  education: {
    institution: 'L J University',
    degree: 'Bachelor of Engineering',
    major: 'Mathematics and Computing',
    cgpa: '9.92',
    graduation: '2028',
  },
  heroStats: [
    { value: '9.92', label: 'Official CGPA' },
    { value: '2028', label: 'Expected Grad' },
    { value: 'ICRAET', label: '2026 Best Poster' },
  ],
};

export const HERO_TICKER_ITEMS = [
  'PYTHON',
  'JAVA',
  'REACT',
  'DJANGO',
  'AI',
  'ML',
  'SQL',
  'GITHUB',
];

export const TOOLKIT_TICKER_ITEMS = [
  'PYTHON',
  'JAVA',
  'REACT.JS',
  'DJANGO',
  'BERT',
  'NLP',
  'POSTGRESQL',
  'MYSQL',
  'REST APIS',
  'GIT & GITHUB',
];

export const ABOUT_PILLARS = [
  {
    code: '01',
    title: 'Academic Foundation',
    description:
      'Pursuing a Bachelor of Engineering in Mathematics and Computing at L J University (CGPA 9.92, expected 2028), pairing mathematical reasoning with Data Structures and Algorithms.',
  },
  {
    code: '02',
    title: 'Research Interests',
    description:
      'Focused on Artificial Intelligence, Machine Learning, and Natural Language Processing — applying transformer architectures and computational modeling to real-world credibility and analysis problems.',
  },
  {
    code: '03',
    title: 'Development Philosophy',
    description:
      'Approach engineering as disciplined problem-solving: clean backend architecture, clear modular abstractions, and research-oriented software built from first principles.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'trustscan',
    index: '01',
    name: 'TRUSTSCAN',
    subtitle: 'AI-Powered Fake Review Detection',
    year: '2026',
    badge: 'ICRAET 2026 BEST POSTER',
    recognition: 'Best Poster Presentation (In-Person), ICRAET 2026',
    description:
      'An intelligent fake review detection system using Natural Language Processing and machine learning to identify suspicious reviews and improve review credibility.',
    problemStatement:
      'Online marketplaces and platforms are increasingly affected by deceptive and manipulated reviews that distort user trust. TrustScan investigates linguistic and contextual cues to distinguish authentic feedback from suspicious review patterns.',
    architecture: [
      'Text preprocessing & normalization pipeline in Python for noisy user-generated reviews',
      'Contextual transformer embeddings via BERT combined with supervised ML classification',
      'Modular scoring pipeline outputting credibility signals and review inspection flags',
    ],
    functionality: [
      'Automated NLP preprocessing and semantic feature extraction on review text',
      'BERT-backed deep contextual analysis for deceptive pattern identification',
      'Credibility classification workflow designed for transparent review auditing',
    ],
    technologies: ['Python', 'NLP', 'BERT', 'Machine Learning'],
    accentColor: '#e11d2e',
  },
  {
    id: 'careersphere',
    index: '02',
    name: 'CAREERSPHERE',
    subtitle: 'AI Recruitment Platform',
    year: '2026',
    badge: 'FULL-STACK + AI/ML',
    description:
      'An AI-powered recruitment platform designed to support applicant evaluation, resume parsing, semantic matching and recruitment workflows.',
    problemStatement:
      'Manual resume screening struggles to evaluate alignment between candidate skill profiles and role requirements consistently. CareerSphere structures applicant evaluation around semantic understanding and streamlined recruitment workflows.',
    architecture: [
      'React.js frontend workspace for candidate and recruiter recruitment workflows',
      'Django REST Framework backend exposing structured API endpoints and evaluation pipelines',
      'PostgreSQL relational schema paired with AI/ML semantic matching & resume parsing modules',
    ],
    functionality: [
      'Structured resume parsing to extract candidate skills, education, and project experience',
      'AI/ML semantic matching between candidate resumes and job descriptions',
      'End-to-end applicant evaluation and recruitment workflow management',
    ],
    technologies: ['React.js', 'Django REST Framework', 'PostgreSQL', 'AI/ML'],
    accentColor: '#ff3b1f',
  },
  {
    id: 'edtube',
    index: '03',
    name: 'EDTUBE',
    subtitle: 'Educational Video Platform',
    year: '2025',
    badge: 'DJANGO PLATFORM',
    description:
      'An educational video platform developed using Django, supporting an organized online learning experience.',
    problemStatement:
      'General-purpose video platforms mix educational material with unrelated distractions. EdTube organizes academic video content around dedicated Teacher and Student learning workflows.',
    architecture: [
      'Modular Django architecture spanning accounts, video, teacher, student, notifications, and pages apps',
      'PostgreSQL relational data modeling with Cloudinary media asset integration',
      'Dedicated search utilities supporting regular text, hashtag (#python, #math), and Subject-by-Teacher queries',
    ],
    functionality: [
      'Separate Teacher and Student roles with authentication and profile management',
      'Structured educational video playback with hashtag organization and real-time search suggestions',
      'Theme toggle and responsive layout verified with automated pytest and search tests',
    ],
    technologies: ['Python', 'Django', 'PostgreSQL', 'Cloudinary'],
    githubUrl: 'https://github.com/priyaldholakiya21/EdTube',
    accentColor: '#e11d2e',
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2024',
    title: 'Engineering Journey',
    context: 'L J University · B.E. Mathematics & Computing',
    description:
      'Began my Bachelor of Engineering in Mathematics and Computing, building a strong foundation in discrete mathematics, linear algebra, programming fundamentals, and analytical problem-solving.',
    tags: ['Mathematics & Computing', 'Foundations', 'DSA'],
  },
  {
    year: '2025',
    title: 'Technical Development',
    context: 'Full-Stack Engineering & Core CS',
    description:
      'Expanded into full-stack web engineering and backend architectures using Python, Java, Django, React.js, REST APIs, and relational databases — including building EdTube with modular Django apps.',
    tags: ['Python', 'Django', 'React.js', 'PostgreSQL'],
  },
  {
    year: '2026',
    title: 'Research & Recognition',
    context: 'ICRAET 2026 · TrustScan & AI Systems',
    description:
      'Focused on NLP, BERT, and applied machine learning systems — developing TrustScan and receiving the Best Poster Presentation (In-Person) recognition at ICRAET 2026, alongside building CareerSphere.',
    tags: ['TrustScan', 'ICRAET 2026', 'BERT & NLP', 'CareerSphere'],
  },
  {
    year: '2027',
    title: 'Research Aspirations',
    context: 'Goal · Summer 2027 Research Internship',
    description:
      'Seeking Summer 2027 research opportunities under faculty mentors to deepen work in Artificial Intelligence, Natural Language Processing, and computational sciences.',
    tags: ['Aspiration / Goal', 'Summer 2027 Research', 'AI & Computational Science'],
    isGoal: true,
  },
];

export const TOOLKIT_PANELS: ToolkitPanel[] = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend Systems',
    summary:
      'Component-driven interfaces, semantic markup, responsive layouts, and interactive client-side architectures.',
    items: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend Engineering',
    summary:
      'Structured server architectures, relational database modeling, and modular RESTful API development.',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'Java', iconKey: 'java' },
      { name: 'Django', iconKey: 'django' },
      { name: 'REST APIs', iconKey: 'rest' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'MySQL', iconKey: 'mysql' },
    ],
  },
  {
    id: 'ai',
    index: '03',
    title: 'AI & Computational Tech',
    summary:
      'Applied machine learning, transformer-based NLP, algorithmic foundations, and version-controlled workflows.',
    items: [
      { name: 'Machine Learning', iconKey: 'ml' },
      { name: 'Natural Language Processing', iconKey: 'nlp' },
      { name: 'BERT', iconKey: 'bert' },
      { name: 'Data Structures & Algorithms', iconKey: 'dsa' },
      { name: 'SQL', iconKey: 'sql' },
      { name: 'Git & GitHub', iconKey: 'github' },
    ],
  },
];

export const RESUME_DATA = {
  headline: 'MATHEMATICS & COMPUTING | SOFTWARE ENGINEERING | AI/ML RESEARCH',
  phone: '+91 8347380146',
  location: 'L J University, Ahmedabad, Gujarat | 2024 – 2028',
  photoUrl: '/assets/professional.png',
  resumeHtmlUrl: '/resume.html',
  summary:
    'Third-year Mathematics and Computing undergraduate at L J University with an official CGPA of 9.92. Strong foundation in programming, data structures, algorithms, database systems, and mathematics. Hands-on software development experience using Python, Django, React.js, REST APIs, and PostgreSQL. Practical AI/ML experience includes independently implementing and training a BERT model for fake review detection using Natural Language Processing. Interested in software engineering and applied machine learning research.',
  coursework: [
    'Data Structures and Algorithms',
    'Database Management Systems',
    'Theory of Computation',
    'Computer Organization and Architecture',
    'Python Programming',
    'Mathematics',
  ],
  skillGroups: [
    { label: 'Programming Languages', values: 'Python, Java, C, C++' },
    {
      label: 'Artificial Intelligence & Machine Learning',
      values: 'Machine Learning, Natural Language Processing (NLP), BERT, Pandas, NumPy, Scikit-learn',
    },
    {
      label: 'Web Development',
      values: 'Django, Django REST Framework, React.js, HTML, CSS, JavaScript, REST APIs',
    },
    { label: 'Databases', values: 'PostgreSQL, MySQL, MongoDB' },
    {
      label: 'Computer Science Fundamentals',
      values:
        'Data Structures and Algorithms, Database Management Systems, Object-Oriented Programming, Theory of Computation, Computer Organization and Architecture',
    },
    { label: 'Developer Tools', values: 'Git, GitHub, VS Code, Postman, Jupyter Notebook' },
  ],
  projects: [
    {
      title: 'TrustScan – AI-Powered Fake Review Detection System',
      tech: 'Python | NLP | BERT | Machine Learning',
      bullets: [
        'Developed an AI-powered system to identify potentially fake online reviews using Natural Language Processing techniques.',
        'Independently implemented and trained a BERT model for fake review detection.',
        'Applied sentiment inconsistency and duplicate-content analysis to identify suspicious review patterns.',
        'Presented the research project at ICRAET-2026 and received Best Poster Presentation (In-Person) recognition.',
      ],
    },
    {
      title: 'CareerSphere – Smart Recruitment Platform',
      tech: 'React.js | Django REST Framework | PostgreSQL | AI/ML',
      bullets: [
        'Developed an AI-powered recruitment platform for job seekers, recruiters, and administrators.',
        'Designed features for resume analysis, ATS compatibility, skill normalization, candidate matching, and job recommendations.',
        'Built REST API-based backend architecture using Django REST Framework.',
      ],
    },
    {
      title: 'EdTube – Educational Video Platform',
      tech: 'Python | Django | PostgreSQL | Cloudinary',
      githubUrl: 'https://github.com/priyaldholakiya21/EdTube',
      bullets: [
        'Developed an educational video-sharing platform for students and tutors.',
        'Implemented video uploads, quizzes, points, rankings, and follower functionality.',
        'Designed database models and backend features using Django.',
      ],
    },
    {
      title: 'N J Jewellers – Jewellery E-commerce Platform',
      tech: 'Python | Django | PostgreSQL | HTML | CSS | JavaScript',
      githubUrl: 'https://github.com/priyaldholakiya21/N-J-Jewellars',
      bullets: [
        'Developed an e-commerce website for a 22K gold jewellery business to showcase product collections and support online shopping.',
        'Built application functionality using Django and PostgreSQL with a responsive user interface.',
        'Designed the platform around jewellery catalogues and custom manufacturing requirements.',
      ],
    },
  ],
  achievements: [
    {
      highlight: 'Best Poster Presentation (In-Person), ICRAET-2026',
      detail: '– TrustScan: An AI-Powered Fake Review Detection System Using Natural Language Processing.',
    },
    {
      highlight: 'Odoo Hackathon',
      detail: '– Participated in Odoo Hackathon.',
    },
    {
      highlight: 'National Highway Hackathon',
      detail: '– Participated in National Highway Hackathon.',
    },
  ],
};
