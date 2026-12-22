import mockupJobTracker from '../assets/mockup-job-tracker.jpg';
import mockupZyrafMate from '../assets/mockup-zyraf-mate.jpg';
import mockupNetguard from '../assets/mockup-netguard.jpg';
import mockupNetperf from '../assets/mockup-netperf.jpg';
import mockupCuaca from '../assets/mockup-cuaca.jpg';
import mockupJatahku from '../assets/mockup-jatahku.jpg';
import mockupSentiment from '../assets/mockup-sentiment.jpg';
import wisudaFamily from '../assets/wisuda-family.jpg';
import wisudaFriends from '../assets/wisuda-friends.jpg';
import wisudaSquad from '../assets/wisuda-squad.jpg';
import certOcnaRS from '../assets/cert-ocna-routing-switching.jpg';
import certOcnaWireless from '../assets/cert-ocna-wireless.jpg';
import certMyskillSql from '../assets/cert-myskill-sql.jpg';
import certMyskillDA from '../assets/cert-myskill-data-analysis.jpg';
import certDicodingSql from '../assets/cert-dicoding-sql.jpg';
import certDicodingJs from '../assets/cert-dicoding-js.jpg';

export const profile = {
  initials: 'SA',
  shortName: 'SALMAN',
  fullName: 'Salman Alfaris',
  marqueeText: 'SALMAN ALFARIS',
  role: 'Data Analyst · SQL, Python, Data Engineering & ML',
  email: 'salmanalfaris543@gmail.com',
  location: 'Bekasi, Jawa Barat, Indonesia',
  github: 'https://github.com/zyraf13',
  githubHandle: 'github.com/zyraf13',
  linkedin: 'https://www.linkedin.com/in/salman-alfaris-106557296',
  linkedinHandle: 'linkedin.com/in/salman-alfaris-106557296',
  driveCertsUrl: 'https://drive.google.com/drive/folders/1bnljQ9auwYsCQlI4dgLd2wcyaYsTV4vR?usp=sharing',
  cvUrl: '/CV_Salman_Alfaris.pdf',
  graduatedYear: '2024',
  campus: 'Universitas Amikom Yogyakarta',
  degree: 'B.Sc. in Informatics (GPA 3.00 / 4.00)',
};

export const marqueeKeywords = [
  'Data Analysis',
  'SQL & PostgreSQL',
  'Python ETL Pipelines',
  'Machine Learning',
  'BERT & NLP',
  'Power BI & Seaborn',
  'LLM Evaluation',
  'Network Infrastructure',
  'Intrusion Detection',
  'Cisco & MikroTik',
  'Omada OCNA',
  'React & Next.js',
];

export const featuredProjects = [
  {
    id: 'job-tracker',
    title: 'AI Job Application Tracker',
    category: 'AI & Full-Stack',
    year: '2026',
    image: mockupJobTracker,
    description:
      'Forward a job posting or recruiter email to a Telegram bot — an LLM extracts structured JSON data and syncs it straight onto a Next.js Kanban dashboard with inline status updates.',
    tags: ['TypeScript', 'Next.js', 'Telegram Bot', 'LLM Tool Calling', 'Supabase'],
    github: 'https://github.com/zyraf13/job-tracker',
    demo: 'https://job-tracker-puce-seven.vercel.app',
  },
  {
    id: 'zyraf-mate',
    title: 'Zyraf Mate — Local AI Side Panel',
    category: 'Chrome Extension · AI',
    year: '2026',
    image: mockupZyrafMate,
    description:
      'Chrome Manifest V3 side panel AI assistant that automatically reads active webpage context, captures screenshots for vision analysis, and streams responses locally via Hermes gateway.',
    tags: ['TypeScript', 'Manifest V3', 'Vision AI', 'SSE Streaming', 'Local LLM'],
    github: 'https://github.com/zyraf13/zyraf-mate',
    demo: null,
  },
  {
    id: 'netguard-ids',
    title: 'NetGuard IDS Web App',
    category: 'Machine Learning · Security',
    year: '2026',
    image: mockupNetguard,
    description:
      'Web-based Network Intrusion Detection System powered by FastAPI comparing KNN, Random Forest, and XGBoost across UNSW-NB15, NSL-KDD, and CICIDS 2019 datasets.',
    tags: ['Python', 'FastAPI', 'XGBoost', 'Scikit-learn', 'Joblib'],
    github: 'https://github.com/zyraf13/netguard-ids-webapp',
    demo: null,
  },
  {
    id: 'network-performance-analytics',
    title: 'ISP Network Reliability Dashboard',
    category: 'Data Analytics · Predictive ML',
    year: '2026',
    image: mockupNetperf,
    description:
      'End-to-end network observability dashboard built with SQLite, Streamlit, and Plotly. Monitors SLA uptime, latency, packet loss, and predicts next-interval incident risk using Random Forest.',
    tags: ['Python', 'Streamlit', 'Plotly', 'SQLite', 'Random Forest'],
    github: 'https://github.com/zyraf13/network-performance-analytics',
    demo: null,
  },
  {
    id: 'cuaca-indonesia',
    title: 'Cuaca Indonesia — 3D BMKG Dashboard',
    category: 'Interactive 3D · Frontend',
    year: '2026',
    image: mockupCuaca,
    description:
      'Real-time official BMKG weather forecast for 514 regencies and cities across Indonesia, rendered inside a reactive 3D diorama with pure CSS glassmorphism panels.',
    tags: ['JavaScript', 'Three.js', 'BMKG API', 'Glassmorphism'],
    github: 'https://github.com/zyraf13/cuaca-indonesia',
    demo: 'https://zyraf13.github.io/cuaca-indonesia/',
  },
  {
    id: 'jatahku',
    title: 'Jatahku — Daily Budget Planner',
    category: 'Full-Stack Web App',
    year: '2026',
    image: mockupJatahku,
    description:
      'Turns one periodic budget into a clear daily safe-to-spend number. Features recurring expense checklists, extra spending logs, period history, and Google OAuth.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
    github: 'https://github.com/zyraf13/jatahku',
    demo: 'https://jatahku-mu.vercel.app',
  },
  {
    id: 'sentiment-nlp',
    title: 'Sentiment Analysis — BERT & E-Commerce',
    category: 'NLP · Academic Research',
    year: '2024',
    image: mockupSentiment,
    description:
      'Natural language processing studies analyzing Indonesian Play Store reviews (Traveloka with BERT and Shopee comparing KNN vs. Naive Bayes, published in IJCS).',
    tags: ['Python', 'BERT', 'Naive Bayes', 'KNN', 'Matplotlib'],
    github: 'https://github.com/zyraf13/Sentimen-Analisis-Menggunakan-Algoritma-BERT',
    demo: null,
  },
];

export const techIcons = [
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg' },
  { name: 'NumPy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg' },
  { name: 'Scikit-learn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg' },
  { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
  { name: 'PyTorch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
  { name: 'Jupyter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg' },
  { name: 'Matplotlib', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg' },
  { name: 'Selenium', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/selenium/selenium-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
  { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
];

export const capabilities = [
  {
    number: '01',
    label: 'DATA & ENGINEERING',
    title: 'Data Analysis & ETL Pipelines',
    description:
      'Collecting, cleaning, transforming, and validating high-volume datasets using SQL, PostgreSQL, Python, and automated scraping/ETL workflows into clear analytical reports.',
    skills: [
      'SQL / PostgreSQL',
      'Python (Pandas, NumPy)',
      'ETL Pipelines',
      'Web Scraping',
      'Power BI',
      'Matplotlib & Seaborn',
      'Statistical Analysis',
      'Data QA',
    ],
  },
  {
    number: '02',
    label: 'ML, NLP & NETWORK',
    title: 'Machine Learning & Infrastructure',
    description:
      'Building classification and NLP models, conducting bilingual LLM evaluation, and monitoring enterprise routers, switches, firewalls, and fiber networks.',
    skills: [
      'Scikit-learn & XGBoost',
      'BERT / TensorFlow',
      'PyTorch',
      'LLM Evaluation',
      'Wireshark & IDS',
      'Cisco & MikroTik',
      'Omada OCNA',
      'Fiber Optic',
    ],
  },
];

export const aboutStats = [
  { value: 17, suffix: '', label: 'Public Repos' },
  { value: 7, suffix: '+', label: 'Certifications' },
  { value: 2024, suffix: '', label: 'Graduated' },
];

export const currentlyItems = [
  {
    label: 'WORKING AS',
    title: 'Network Infrastructure Engineer · PT Varnion',
  },
  {
    label: 'FREELANCING',
    title: 'Data Analysis, ML & AI Evaluation',
  },
  {
    label: 'LANGUAGES',
    title: 'Indonesian (Native) · English (AEPT)',
  },
];

export const traitCards = [
  {
    title: 'Problem Solver',
    detail: 'Root-cause thinking across noisy datasets, ML models, and live network incidents.',
    tag: '01 / 04',
  },
  {
    title: 'Detail-Oriented',
    detail: 'Strict QA discipline from bilingual AI rubric evaluation to data integrity checks.',
    tag: '02 / 04',
  },
  {
    title: 'Data-Driven',
    detail: 'Letting SQL queries, statistical evidence, and F1/accuracy scores guide decisions.',
    tag: '03 / 04',
  },
  {
    title: 'Full-Stack Curious',
    detail: 'Bridging enterprise networking, ETL pipelines, NLP research, and modern web UI.',
    tag: '04 / 04',
  },
];

export const graduationMoments = [
  { src: wisudaFamily, alt: 'Graduation with family at Universitas Amikom Yogyakarta' },
  { src: wisudaFriends, alt: 'Celebrating with classmates in front of Unit VII Amikom' },
  { src: wisudaSquad, alt: 'Post-defense celebration with friends at Amikom' },
];

export const awardsAndCertificates = [
  {
    title: 'OCNA Routing and Switching',
    issuer: 'Omada Certified Network Administrator (TP-Link)',
    year: '2026',
    image: certOcnaRS,
    pdf: '/certificates/ocna-routing-switching.pdf',
    badge: 'CERTIFIED',
  },
  {
    title: 'OCNA Wireless',
    issuer: 'Omada Certified Network Administrator (TP-Link)',
    year: '2026',
    image: certOcnaWireless,
    pdf: '/certificates/ocna-wireless.pdf',
    badge: 'CERTIFIED',
  },
  {
    title: 'Published Research Journal — IJCS',
    issuer: 'Indonesian Journal of Computer Science · KNN & Naive Bayes Sentiment Analysis',
    year: '2024',
    image: mockupSentiment,
    url: 'https://github.com/zyraf13/KomparasiKNN_dan_NaiveBayes',
    badge: 'PUBLICATION',
  },
  {
    title: 'SQL for Data Analysis',
    issuer: 'MySkill',
    year: '2023',
    image: certMyskillSql,
    pdf: '/certificates/myskill-sql.pdf',
    badge: 'DATA',
  },
  {
    title: 'Data Analysis Fundamental',
    issuer: 'MySkill',
    year: '2023',
    image: certMyskillDA,
    pdf: '/certificates/myskill-data-analysis.pdf',
    badge: 'DATA',
  },
  {
    title: 'Belajar Dasar Structured Query Language (SQL)',
    issuer: 'Dicoding Indonesia',
    year: '2023',
    image: certDicodingSql,
    pdf: '/certificates/dicoding-sql.pdf',
    badge: 'SQL',
  },
  {
    title: 'Belajar Dasar Pemrograman JavaScript',
    issuer: 'Dicoding Indonesia',
    year: '2023',
    image: certDicodingJs,
    pdf: '/certificates/dicoding-js.pdf',
    badge: 'CODE',
  },
  {
    title: 'Amikom English Proficiency Test (AEPT)',
    issuer: 'Universitas Amikom Yogyakarta',
    year: '2024',
    image: null,
    url: profile.driveCertsUrl,
    badge: 'ENGLISH',
  },
];

export const experiences = [
  {
    id: 'varnion',
    visual: 'network',
    role: 'Network Infrastructure Engineer',
    org: 'PT Varnion',
    location: 'Bali, Indonesia',
    period: 'Jan 2026 – Nov 2026',
    highlights: [
      'Proactive network performance monitoring, traffic diagnostics, and root-cause analysis for enterprise clients.',
      'Structured documentation of network configurations, maintenance logs, and technical incident reports.',
      'Installed, configured, and troubleshot enterprise routers, switches, firewalls, and fiber optic infrastructure.',
    ],
    tags: ['Enterprise Network', 'Cisco / MikroTik', 'Firewall', 'Fiber Optic'],
  },
  {
    id: 'data-ml-freelance',
    visual: 'pipeline',
    role: 'Data Analyst & ML Practitioner (Freelance)',
    org: 'Independent / Project-Based',
    location: 'Remote',
    period: '2023 – Present',
    highlights: [
      'End-to-end data cleaning, transformation, and validation on high-volume datasets using Python and SQL.',
      'Engineered automated web scraping and ETL pipelines with BeautifulSoup, Selenium, and Requests.',
      'Built and evaluated predictive classification and NLP models using BERT, TensorFlow, and PyTorch.',
    ],
    tags: ['Python', 'SQL', 'ETL Pipelines', 'BERT / PyTorch'],
  },
  {
    id: 'ai-eval',
    visual: 'eval',
    role: 'AI Evaluation & Data Quality Specialist (Freelance)',
    org: 'Independent / Project-Based',
    location: 'Remote',
    period: '2024 – Present',
    highlights: [
      'Systematic QA, factual verification, and structured annotation across bilingual Indonesian & English datasets.',
      'Evaluated and ranked LLM outputs against strict quantitative and qualitative rubrics with consistent accuracy.',
    ],
    tags: ['LLM Evaluation', 'Data QA', 'Bilingual ID/EN', 'Annotation'],
  },
  {
    id: 'research-analyst',
    visual: 'research',
    role: 'Research & Data Analyst (Freelance)',
    org: 'Independent / Project-Based',
    location: 'Remote',
    period: '2022 – 2024',
    highlights: [
      'E-Commerce sentiment analysis comparing BERT, KNN, Random Forest, and XGBoost with Matplotlib & Seaborn.',
      'Network traffic & packet anomaly analysis for ML-based IoT Intrusion Detection Systems (IDS).',
      'Benchmarked MQTT over TLS latency, packet size, and encryption overhead on ESP32 hardware.',
    ],
    tags: ['Sentiment Analysis', 'IoT IDS', 'MQTT / TLS', 'ESP32'],
  },
  {
    id: 'electrical-amikom',
    visual: 'electrical',
    role: 'Electrical Technician',
    org: 'Universitas Amikom Yogyakarta',
    location: 'Yogyakarta, Indonesia',
    period: 'Oct 2020 – Aug 2024',
    highlights: [
      'Performed diagnostics, preventive maintenance, and installation of campus electrical systems and hardware components.',
    ],
    tags: ['Diagnostics', 'Preventive Maintenance', 'Hardware'],
  },
  {
    id: 'telkom',
    visual: 'fiber',
    role: 'Teknisi Telkom (Internship)',
    org: 'Telkom Bima',
    location: 'Bima, Indonesia',
    period: 'Mar 2018 – Jul 2018',
    highlights: [
      'Installed customer network equipment and diagnosed on-site connectivity across modems, routers, and last-mile fiber optic lines.',
    ],
    tags: ['Fiber Optic', 'Modem / Router', 'Field Support'],
  },
];

export const archiveProjects = [
  {
    number: '01',
    title: 'zyraf-mate',
    description: 'Local AI assistant in Chrome side panel with auto-context page reading, screenshot + vision, and Hermes gateway.',
    stack: 'TypeScript · Chrome MV3 · Vision AI',
    year: '2026',
    url: 'https://github.com/zyraf13/zyraf-mate',
  },
  {
    number: '02',
    title: 'job-tracker',
    description: 'AI job application tracker combining a Telegram bot, LLM structured output/tool calling, and Next.js Kanban dashboard.',
    stack: 'TypeScript · Next.js · Supabase',
    year: '2026',
    url: 'https://github.com/zyraf13/job-tracker',
    demo: 'https://job-tracker-puce-seven.vercel.app',
  },
  {
    number: '03',
    title: 'network-performance-analytics',
    description: 'ISP network reliability analytics dashboard with SLA monitoring, telemetry pipeline, and Random Forest incident risk.',
    stack: 'Python · Streamlit · Plotly · SQLite',
    year: '2026',
    url: 'https://github.com/zyraf13/network-performance-analytics',
  },
  {
    number: '04',
    title: 'netguard-ids-webapp',
    description: 'ML-based network intrusion detection web app with FastAPI backend comparing KNN, Random Forest, and XGBoost.',
    stack: 'Python · FastAPI · XGBoost · Scikit-learn',
    year: '2026',
    url: 'https://github.com/zyraf13/netguard-ids-webapp',
  },
  {
    number: '05',
    title: 'Machine-Learning-Based-Network-Intrusion-Detection-System',
    description: 'Research benchmark evaluating KNN, Random Forest, and XGBoost on UNSW-NB15, NSL-KDD, and CICIDS 2019.',
    stack: 'Jupyter Notebook · Python · ML',
    year: '2026',
    url: 'https://github.com/zyraf13/Machine-Learning-Based-Network-Intrusion-Detection-System',
  },
  {
    number: '06',
    title: 'cuaca-indonesia',
    description: 'Official BMKG weather forecast for 514 Indonesian regencies/cities rendered over a reactive 3D diorama.',
    stack: 'JavaScript · 3D Diorama · BMKG API',
    year: '2026',
    url: 'https://github.com/zyraf13/cuaca-indonesia',
    demo: 'https://zyraf13.github.io/cuaca-indonesia/',
  },
  {
    number: '07',
    title: 'jatahku',
    description: 'Period-to-daily personal budget planner with recurring expenses, history logs, and Google OAuth.',
    stack: 'TypeScript · Next.js · Prisma · Neon',
    year: '2026',
    url: 'https://github.com/zyraf13/jatahku',
    demo: 'https://jatahku-mu.vercel.app',
  },
  {
    number: '08',
    title: 'nduyku-app',
    description: 'Full-stack couple app featuring photo galleries, interactive mini-games, and live score tracking.',
    stack: 'TypeScript · Next.js · Supabase',
    year: '2026',
    url: 'https://github.com/zyraf13/nduyku-app',
    demo: 'https://nduyku-app.vercel.app',
  },
  {
    number: '09',
    title: 'Sentimen-Analisis-Menggunakan-Algoritma-BERT',
    description: 'Deep learning sentiment analysis on scraped Indonesian Play Store reviews for Traveloka using BERT.',
    stack: 'Jupyter Notebook · Python · BERT',
    year: '2024',
    url: 'https://github.com/zyraf13/Sentimen-Analisis-Menggunakan-Algoritma-BERT',
  },
  {
    number: '10',
    title: 'KomparasiKNN_dan_NaiveBayes',
    description: 'Published IJCS journal comparing KNN and Naive Bayes for sentiment classification of Shopee app reviews.',
    stack: 'Jupyter Notebook · Python · NLP',
    year: '2023',
    url: 'https://github.com/zyraf13/KomparasiKNN_dan_NaiveBayes',
  },
  {
    number: '11',
    title: 'portofolio-data',
    description: 'Previous React + Vite + Supabase data analyst portfolio website.',
    stack: 'JavaScript · React · Tailwind',
    year: '2026',
    url: 'https://github.com/zyraf13/portofolio-data',
    demo: 'https://portofolio-data-eta.vercel.app',
  },
  {
    number: '12',
    title: 'Anomali-Deteksion',
    description: 'Exploratory anomaly detection experiments and analysis notebook.',
    stack: 'Python · Data Analysis',
    year: '2025',
    url: 'https://github.com/zyraf13/Anomali-Deteksion',
  },
];
