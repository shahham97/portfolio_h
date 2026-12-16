export const PROFILE = {
  name: 'Huda Saif',
  initials: 'HS',
  role: 'BS Artificial Intelligence Undergraduate',
  university: 'University of Engineering & Technology (UET), Lahore',
  shortUniversity: 'UET Lahore',
  location: 'Lahore, Punjab, Pakistan',
  email: 'hudasaif558@gmail.com',
  tagline: 'Architecting thoughtful intelligence from raw data, mathematical intuition, and human-centered design.',
  heroSubtitle:
    'Pursuing a Bachelor of Science in Artificial Intelligence at UET Lahore — exploring machine learning architectures, statistical modeling, and intelligent systems built to solve meaningful real-world problems.',
  introHeadline: 'Where Analytical Rigor Meets Quiet Creative Vision.',
  introParagraphs: [
    'Hello — I am Huda Saif, an Artificial Intelligence undergraduate at the University of Engineering & Technology (UET), Lahore. My work lives at the intersection of mathematical clarity and applied machine intelligence: transforming noisy, complex datasets into interpretable models, visual narratives, and dependable decision systems.',
    'From exploratory data science with NumPy and Pandas to academic research in supervised learning and neural representation, I approach every problem with curiosity, discipline, and an eye for elegance. I am actively expanding my expertise through research papers, technical certifications, and hands-on AI builds — eager to collaborate with researchers, engineers, and forward-thinking teams.'
  ],
  storyTitle: 'A Curiosity That Grew Into a Craft',
  storyBody:
    'What began as a fascination with how patterns quietly govern the world around us evolved into a clear ambition: mastering the science of Artificial Intelligence. Earning my place in the BS Artificial Intelligence program at UET Lahore marked the beginning of a focused journey — turning theoretical foundations in calculus, probability, and algorithms into living intelligent systems.',
  highlights: [
    { label: 'Degree Program', value: 'BS Artificial Intelligence' },
    { label: 'Institution', value: 'UET Lahore' },
    { label: 'Primary Focus', value: 'Machine Learning & Data Science' },
    { label: 'Availability', value: 'Research, Internships & AI Projects' },
  ],
};

export const AI_PILLARS = [
  {
    number: '01',
    title: 'Machine Learning Systems',
    description:
      'Designing end-to-end predictive pipelines — from feature engineering and cross-validation to interpretable evaluation metrics.',
    tags: ['Scikit-learn', 'Supervised ML', 'Model Evaluation'],
  },
  {
    number: '02',
    title: 'Data Intelligence & Visualization',
    description:
      'Distilling high-dimensional environmental and empirical datasets into publication-grade statistical stories.',
    tags: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
  },
  {
    number: '03',
    title: 'Deep Learning & Neural Research',
    description:
      'Investigating neural architectures, representation learning, and computer vision workflows grounded in academic rigor.',
    tags: ['PyTorch', 'CNNs', 'Transformers'],
  },
  {
    number: '04',
    title: 'Technical Writing & Synthesis',
    description:
      'Translating dense algorithmic research into lucid papers, visual reports, and reproducible analytical documentation.',
    tags: ['Research Papers', 'LaTeX', 'Jupyter'],
  },
];

export const PROJECTS = [
  {
    id: 'multan-weather-intelligence',
    category: 'Data Science & Predictive Analytics',
    year: '2025',
    featured: true,
    title: 'Multan Weather Intelligence Report',
    summary:
      'An analytical and visual study of Multan’s climate dynamics built with Python, NumPy, and Pandas — transforming raw meteorological records into clear statistical graphs, seasonal trend curves, and explanatory insights.',
    metrics: [
      { label: 'Core Stack', value: 'NumPy · Pandas' },
      { label: 'Focus', value: 'EDA & Forecasting' },
    ],
    tags: ['Python', 'NumPy', 'Pandas', 'Data Visualization', 'Time Series'],
    abstract:
      'This project systematically cleans, aggregates, and visualizes multi-season meteorological observations for Multan. Using vectorized NumPy computations and Pandas time-series pipelines, it uncovers temperature volatility, humidity correlations, and extreme-heat anomalies — presented through clean, publication-ready charts with structured analytical commentary.',
    deliverables: [
      'Automated data cleaning & missing-value imputation pipeline',
      'Multi-variable correlation heatmaps & seasonal distribution plots',
      'Executive narrative explaining climatic patterns and baseline forecasting',
    ],
  },
  {
    id: 'book-store-management',
    category: 'Object-Oriented Programming',
    year: '2025',
    featured: true,
    title: 'Book Store Management System',
    summary:
      'An Object-Oriented Programming project for managing a bookstore’s book inventory, customer records, and everyday store operations through a clear, organized interface.',
    metrics: [
      { label: 'Course', value: 'Object-Oriented Programming' },
      { label: 'Domain', value: 'Bookstore Management' },
    ],
    tags: ['OOP', 'Bookstore Management', 'CRUD Operations', 'Software Design'],
    abstract:
      'Built using object-oriented programming principles, this system organizes core bookstore tasks into reusable components for managing books, tracking availability, maintaining customer information, and supporting routine store workflows.',
    deliverables: [
      'Book inventory management with add, update, search, and remove operations',
      'Customer record handling and purchase workflow support',
      'Modular classes designed around core object-oriented programming concepts',
    ],
  },
  {
    id: 'neural-vision-classifier',
    category: 'Computer Vision · Deep Learning',
    year: '2026',
    featured: false,
    title: 'Neural Pattern & Vision Classifier',
    summary:
      'A lightweight Convolutional Neural Network workflow designed for high-accuracy visual classification, complete with augmentation pipelines and confusion-matrix diagnostics.',
    metrics: [
      { label: 'Architecture', value: 'CNN · PyTorch' },
      { label: 'Pipeline', value: 'End-to-End' },
    ],
    tags: ['PyTorch', 'Deep Learning', 'Computer Vision', 'Model Diagnostics'],
    abstract:
      'Explores transfer learning and custom convolutional layers on curated visual datasets. Emphasizes reproducible experiment tracking, learning-rate scheduling, and visual saliency inspection to understand what features the network prioritizes.',
    deliverables: [
      'Modular PyTorch training & validation loop with early stopping',
      'Augmentation pipeline improving generalization on unseen samples',
      'Visual accuracy/loss curves and per-class diagnostic breakdown',
    ],
  },
  {
    id: 'ai-literature-synthesizer',
    category: 'Natural Language Processing',
    year: '2026',
    featured: false,
    title: 'Intelligent Research Brief Synthesizer',
    summary:
      'An NLP prototype that ingests technical abstracts and extracts key methodologies, dataset characteristics, and structured takeaways for rapid academic literature review.',
    metrics: [
      { label: 'Domain', value: 'NLP · Embeddings' },
      { label: 'Output', value: 'Structured Briefs' },
    ],
    tags: ['NLP', 'Python', 'Semantic Search', 'Transformers'],
    abstract:
      'Built to accelerate undergraduate AI literature reviews, this tool tokenizes and scores technical sections using semantic similarity, surfacing core hypotheses and evaluation metrics in a clean, readable digest.',
    deliverables: [
      'Text preprocessing & semantic chunking utility',
      'Extractive summary scoring with keyword salience weighting',
      'Clean JSON and Markdown export for study archives',
    ],
  },
];

export const CREDENTIALS = [
  {
    badge: 'Certificate',
    title: 'ALISON Certified — AI & Data Foundations',
    issuer: 'ALISON Accredited Learning',
    description:
      'Awarded certification for mastering foundational Artificial Intelligence principles, data literacy, and computational problem-solving.',
  },
  {
    badge: 'Distinction',
    title: 'HRCA Certified Academic Excellence',
    issuer: 'HRCA National Assessment',
    description:
      'Successfully passed the HRCA examination with distinction, demonstrating strong analytical reasoning and academic rigor.',
  },
  {
    badge: 'Membership',
    title: 'AI & Computing Society — UET Lahore',
    issuer: 'University of Engineering & Technology, Lahore',
    description:
      'Active student member engaging in technical seminars, machine learning workshops, and collaborative AI research initiatives at UET Lahore.',
  },
];

export const NAV_LINKS = [
  { id: 'overview', label: 'Overview' },
  { id: 'story', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
];
