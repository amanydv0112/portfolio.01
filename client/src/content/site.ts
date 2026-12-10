/**
 * All copy for the site lives here. Edit freely.
 * Items marked TODO need your input (the resume didn't include them).
 */

export const site = {
  name: 'Aman Yadav',
  role: 'Product Support Engineer',
  company: 'Fynd',
  location: 'Mumbai, India',
  email: 'aman04.dev@gmail.com',
  resumeUrl: '/resume.pdf',
  // TODO: replace with your real profile URLs
  links: {
    linkedin: 'https://www.linkedin.com/in/your-handle',
    github: 'https://github.com/your-handle',
  },
  positioning:
    'I work where customers, code and data meet: debugging MERN products, querying what went wrong, and using AI tools to resolve it faster.',
};

export type CaseStudy = {
  id: string;
  context: string;
  title: string;
  metric: { value: string; label: string };
  outcomes: { strong: string; rest: string }[];
  tags: string[];
  link: { label: string; href: string };
  visual: 'bars' | 'scatter' | 'donut' | 'stack';
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'benchmarking',
    context: 'Media.net · Business Operations',
    title: 'Competitive benchmarking, accelerated with GenAI',
    metric: { value: '30%', label: 'faster research cycles' },
    outcomes: [
      { strong: '10–15 desktop apps & extensions', rest: ' audited, with data-quality checks before analysis' },
      { strong: 'Up to 50 competitor browsers', rest: ' covered across market size, personas, CAC and ad channels' },
      { strong: 'Adopted by product & business teams', rest: ' in cross-functional decisions' },
    ],
    tags: ['Claude', 'ChatGPT', 'Gemini', 'Excel', 'Figma'],
    // TODO: link to a write-up if you have one
    link: { label: 'Ask me about it', href: '#contact' },
    visual: 'bars',
  },
  {
    id: 'fraud',
    context: 'Machine learning · Risk',
    title: 'Fraud detection on 6M+ transactions',
    metric: { value: '0.92', label: 'recall on fraud cases' },
    outcomes: [
      { strong: 'SMOTE + XGBoost', rest: ' to handle extreme class imbalance (fraud < 1%)' },
      { strong: 'Drain-to-zero pattern', rest: ' found; TRANSFER and CASH_OUT flagged as highest risk' },
    ],
    tags: ['Python', 'XGBoost', 'Scikit-learn', 'pandas'],
    // TODO: replace with the repo URL
    link: { label: 'View on GitHub', href: 'https://github.com/your-handle' },
    visual: 'scatter',
  },
  {
    id: 'shopping',
    context: 'SQL · Business intelligence',
    title: 'Customer shopping behaviour, segmented and dashboarded',
    metric: { value: '80%', label: 'of 3,900 customers are loyal' },
    outcomes: [
      { strong: '10+ PostgreSQL queries', rest: ' segmenting New, Returning and Loyal buyers' },
      { strong: 'Young Adults led revenue', rest: ' at $62,143' },
      { strong: 'Power BI dashboard', rest: ': $59.76 avg. purchase, 3.75 avg. rating, by category and age' },
    ],
    tags: ['PostgreSQL', 'SQL', 'Power BI', 'Python'],
    // TODO: replace with the repo URL
    link: { label: 'View on GitHub', href: 'https://github.com/your-handle' },
    visual: 'donut',
  },
  {
    id: 'portfolio',
    context: 'Full-stack · MERN',
    title: 'This site: a MERN build, end to end',
    metric: { value: 'M·E·R·N', label: 'React front end, Express + MongoDB API' },
    outcomes: [
      { strong: 'Validated, rate-limited contact API', rest: ' with Express, Zod and Mongoose' },
      { strong: 'Accessible by default', rest: ': keyboard-friendly, honours reduced motion, light and dark' },
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    // TODO: replace with this project's repo URL
    link: { label: 'View source', href: 'https://github.com/your-handle' },
    visual: 'stack',
  },
];

export const about = {
  lead: 'I make products easier to support, and I use data to explain why they break.',
  paragraphs: [
    // TODO: add one or two concrete Fynd outcomes here
    'At Fynd I work as a Product Support Engineer. I trace issues across the MERN stack, reproduce bugs, and turn customer signals into clear, prioritised fixes for engineering.',
    'Before that, at Media.net, I automated competitive research with Claude, ChatGPT and Gemini, cutting manual research time by 30%. My analysis background (SQL, Power BI, Python) means I pull data first and form opinions second.',
  ],
  experience: [
    { role: 'Product Support Engineer', org: 'Fynd', when: '2026 — Now' },
    { role: 'Business Operations Analyst', org: 'Media.net', when: 'Feb – Apr 2026' },
    { role: 'Web Development Intern', org: 'SKOLAR', when: 'Oct – Dec 2023' },
  ],
  credentials: [
    { role: 'B.E. Information Technology', org: 'University of Mumbai', when: '2021 — 2025' },
    {
      role: 'SAP Analytics Cloud certificate',
      org: '3-month Code Unnati programme · SAP & Edunet Foundation',
      when: '2024 — 2025',
    },
  ],
};

export const capabilities = [
  {
    title: 'Build',
    index: '01',
    desc: 'Full-stack JavaScript for shipping and debugging real products.',
    items: ['MongoDB', 'Express', 'React', 'Node.js', 'REST APIs', 'Git'],
  },
  {
    title: 'Analyse',
    index: '02',
    desc: 'From raw tables to answers stakeholders can act on.',
    items: ['SQL · PostgreSQL · MySQL', 'Excel', 'Power BI', 'Tableau', 'Python · pandas', 'ETL & EDA'],
  },
  {
    title: 'Accelerate',
    index: '03',
    desc: 'LLM tools in daily work, for research, debugging and automation.',
    items: ['Claude', 'ChatGPT · Codex', 'Gemini', 'Prompt workflows', 'Looker Studio', 'SAP Analytics Cloud'],
  },
];
