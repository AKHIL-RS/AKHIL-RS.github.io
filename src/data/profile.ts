/**
 * Single source of truth for the site's content.
 * Edit this file to update the homepage — no HTML changes needed.
 * Project case studies live in src/content/projects/*.md
 */

const CAREER_START = new Date('2017-07-01');
const years = Math.floor((Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 3600 * 1000));

export const profile = {
  name: 'Akhil R S',
  firstName: 'Akhil',
  role: 'Technical Lead — AI Agents & Web3 Systems',
  currentTitle: 'Technical Project Manager',
  currentCompany: 'Software Incubator',
  location: 'Trivandrum, Kerala, India',
  yearsOfExperience: years,

  // Toggle the "Available for new opportunities" pill in the hero.
  openToWork: true,

  headline: 'I build AI agents and blockchain systems that run in production.',
  intro: `${years}+ years taking software from prototype to production — today leading
    LLM agents, RAG pipelines and fine-tuned models, and before that the Web3
    infrastructure behind 1M+ verifiable credentials.`,

  email: 'akhilrs122@gmail.com',
  resume: '/Akhil-RS-Resume.pdf',

  // Contact form (Web3Forms — free, no backend needed on GitHub Pages).
  // Get a key at https://web3forms.com by entering your email; paste it here.
  // The key is safe to publish. Until it's set, the form opens the visitor's
  // email app with their message pre-filled instead.
  contactFormKey: 'c399465b-a07e-4bda-8509-e00f353b191a',
  links: {
    github: 'https://github.com/AKHIL-RS',
    // TODO: add your LinkedIn URL — the icon and link appear automatically once set.
    linkedin: '',
  },

  metrics: [
    { value: `${years}+`, label: 'Years building production software' },
    { value: '1M+', label: 'Blockchain credentials issued on Hedera' },
    { value: '70%', label: 'Less manual processing with LLM agents' },
    { value: '8+', label: 'Engineers led across concurrent projects' },
  ],

  about: [
    `I'm a technical leader who still designs the architecture and writes the hard parts.
     My work sits where generative AI, distributed systems and product delivery meet.`,
    `At Software Incubator I lead the company's AI automation work: agentic systems that
     navigate the web on their own, LLMs fine-tuned with LoRA/QLoRA on Vertex AI, and RAG
     pipelines for enterprise knowledge. Before that I built the blockchain layer of
     DgVerse — a verifiable-credential platform on Hedera Hashgraph — and today I'm the
     architect and lead of HelixID, an open-source identity and authorization layer for AI agents.`,
    `I've grown from data analyst to engineering lead at one company, so I care about the
     whole lifecycle: clean data, reliable pipelines, CI/CD, and teams that ship on time.`,
  ],

  focus: [
    { title: 'Agentic AI', text: 'Planner–executor agents, browser automation, tool use and error recovery.' },
    { title: 'LLM engineering', text: 'Fine-tuning (LoRA/QLoRA), RAG, prompt libraries, evaluation.' },
    { title: 'Web3 identity', text: 'Hedera HCS/HTS, W3C Verifiable Credentials, DIDs, ZKP patterns.' },
    { title: 'Engineering leadership', text: 'Architecture, delivery across 5+ projects, mentoring, Agile, CI/CD.' },
  ],

  education: {
    degree: 'B.Tech, Electronics & Communication Engineering',
    school: 'Government Engineering College, Kerala',
    year: '2016',
  },
};

export type Role = {
  title: string;
  period: string;
  summary?: string;
  highlights: string[];
};

export type Job = {
  company: string;
  url?: string;
  location: string;
  period: string;
  roles: Role[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: 'Software Incubator Pvt Ltd',
    location: 'Trivandrum',
    period: '2017 — Present',
    stack: ['Vertex AI', 'OpenAI', 'Gemini', 'LangChain', 'Playwright', 'Python', 'Node.js', 'React', 'Angular', 'PostgreSQL', 'Docker', 'GCP'],
    roles: [
      {
        title: 'Technical Project Manager',
        period: 'May 2025 — Present',
        summary: 'Leading AI-driven automation across the organisation.',
        highlights: [
          'Rolled out LLM-powered agents company-wide, cutting manual processing time by 70% across multiple projects.',
          'Architected multi-agent systems for autonomous web navigation, decision-making and adaptive error handling.',
          'Led LLM fine-tuning on Vertex AI (LoRA, QLoRA) for domain-specific classification and data extraction.',
          'Designed RAG pipelines for enterprise knowledge automation, and established MLOps practices — model versioning, experiment tracking and continuous deployment.',
        ],
      },
      {
        title: 'Technical Project Lead',
        period: 'Oct 2021 — Apr 2025',
        summary: "Technical strategy and delivery for in-house tooling behind Zillow's real-estate data processing.",
        highlights: [
          'Led a team of 8+ engineers across multiple projects with 100% on-time delivery.',
          'Architected IDEAS (+45% processing efficiency) and IZAAT (−60% manual analyst effort).',
          'Introduced Agile and sprint planning (+35% velocity) and Jenkins/Docker CI/CD — deployments went from hours to minutes.',
          'Mentored five junior developers and set up code-review standards.',
        ],
      },
      {
        title: 'Software Engineer',
        period: 'Jun 2018 — Oct 2021',
        highlights: [
          'Built the IDEAS data-entry portal with role-based access control for 500+ concurrent users.',
          'Wrote a Python Flask ETL API processing 100K+ records a day for feed generation.',
        ],
      },
      {
        title: 'Data Analyst',
        period: 'Jul 2017 — Jun 2018',
        highlights: [
          'Ran statistical analysis on 50,000+ property records a month; validation scripts cut data-quality issues by 40%.',
        ],
      },
    ],
  },
  {
    company: 'Wayfyr Info Pvt Ltd',
    url: 'https://dgverse.in',
    location: 'Trivandrum',
    // TODO: add the dates you worked at Wayfyr (e.g. 'Jan 2023 — Apr 2025').
    period: '',
    stack: ['Hedera HCS/HTS', 'Next.js', 'TypeScript', 'IPFS', 'Verifiable Credentials', 'DIDs', 'ZKPs'],
    roles: [
      {
        title: 'Senior Blockchain Developer',
        period: '',
        summary: 'Blockchain lead for DgVerse, an enterprise Web3 credential platform.',
        highlights: [
          'Co-built DgVerse, issuing 1M+ tamper-proof credentials as NFTs and Soul Bound Tokens on Hedera.',
          'Implemented W3C Verifiable Credentials with DID-based identity and ZKP patterns for selective disclosure.',
          'Optimised Hedera Consensus and Token Service usage, reducing transaction costs by 60%.',
        ],
      },
    ],
  },
  {
    company: 'DHIS — Open Source',
    location: 'Trivandrum',
    period: '',
    stack: ['Next.js 14', 'Hedera HCS', 'IPFS', 'AES-256-GCM', 'ECDH'],
    roles: [
      {
        title: 'Senior Blockchain Developer',
        period: '',
        summary: 'A privacy-first, blockchain-backed platform for sharing medical records.',
        highlights: [
          'Designed end-to-end encryption (AES-256-GCM, ECDH) and time-bound, revocable access control.',
          'Built a DID-based identity and key-exchange layer between patients and providers.',
        ],
      },
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'AI & LLMs',
    items: ['LLM agents & multi-agent systems', 'RAG pipelines', 'Fine-tuning (LoRA, QLoRA)', 'Vertex AI · OpenAI · Gemini', 'LangChain / LangGraph', 'Prompt engineering'],
  },
  {
    group: 'Blockchain & Web3',
    items: ['Hedera (HCS, HTS, HFS)', 'W3C Verifiable Credentials', 'DIDs & ZKP patterns', 'NFT / SBT tokenisation', 'Ethereum · Polygon', 'IPFS'],
  },
  {
    group: 'Engineering',
    items: ['Python', 'TypeScript / JavaScript', 'React · Next.js · Angular', 'Node.js · Express · Flask', 'PostgreSQL · MySQL', 'Playwright / Puppeteer'],
  },
  {
    group: 'Platform & Delivery',
    items: ['Docker · Kubernetes', 'CI/CD (Jenkins)', 'Google Cloud', 'MLOps & model deployment', 'Ansible / IaC', 'Agile delivery & mentoring'],
  },
];
