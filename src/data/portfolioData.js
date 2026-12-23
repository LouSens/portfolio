// Portfolio data store: full-stack and AI systems focus
import { TECH_STACK } from './techStack';

export const PERSONAL_INFO = {
  name: 'David Kurniawan',
  role: 'Full-Stack Developer & AI Systems Engineer',
  title: 'Full-Stack Developer & AI Systems Engineer',
  location: 'Malaysia / Remote',
  email: 'davidk.academic@gmail.com',
  github: 'https://github.com/LouSens',
  linkedin: 'https://www.linkedin.com/in/davidkurniawan13/',
  gpa: '3.84 / 4.00',
  university: 'Xiamen University Malaysia',
  degree: 'BEng (Hons) in Artificial Intelligence',
  status: 'Open to internships and remote part-time roles',
  resumeUrl: '/CV_DAVID KURNIAWAN.pdf',
};


// Main Web & Software Projects

export const EDUCATION = {
  school: 'Xiamen University Malaysia',
  location: 'Selangor, Malaysia',
  degree: 'BEng (Hons) in Artificial Intelligence',
  gpa: '3.84 / 4.00',
  start: 'Sept 2024',
  expected: 'Sept 2028',
  highlights: [
    "Dean's List Awardee, three consecutive semesters",
    'Top 16% of cohort across College of Artificial Intelligence & Robotics',
  ],
  learning: [
    'Distributed systems & agent consensus',
    'Reinforcement learning & control algorithms',
    'High-throughput vector indexing',
  ],
};


// About section, written to complement the CV, not repeat it
export const ABOUT = {
  facts: [
    { label: 'Studying', value: 'BEng (Hons) Artificial Intelligence at Xiamen University Malaysia, GPA\u00a03.84\u00a0of\u00a04.00' },
    { label: 'Focus', value: 'AI agents and machine learning' },
    { label: 'In a team', value: 'Full stack and AI' },
  ],
  focus: [
    {
      title: 'Backend and APIs',
      points: ['FastAPI services with typed contracts', 'PostgreSQL and pgvector', 'CI that runs real integration tests'],
      projects: ['kerjacerdas', 'adept'],
    },
    {
      title: 'AI agents and search',
      points: ['LangGraph agent workflows', 'Hybrid search with a reranker', 'LLM calls that stay cheap and checkable'],
      projects: ['orion', 'legal-rag'],
    },
    {
      title: 'Machine learning',
      points: ['Features I can explain to a reader', 'Forecasting and recommendation, tested fairly', 'Reinforcement learning agents'],
      projects: ['neuralvoid', 'movie-recommender', 'dpickleball'],
    },
  ],
};

// Awards & academics. The Digdaya feature is photo-led; everything else is a quiet ledger.
const DIGDAYA_DIR = '/media/digdaya/';
export const DIGDAYA = {
  id: 'digdaya',
  title: 'PIDI Digdaya x Hackathon 2026',
  organizer: 'Bank Indonesia',
  date: 'Sep 2026',
  projectId: 'kerjacerdas',
  stats: [
    { prefix: 'Top ', value: 80, suffix: '', label: 'finalist teams' },
    { prefix: 'of ', value: 2000, suffix: '+', label: 'teams that entered' },
    { prefix: 'Tier ', value: 3, suffix: '', label: 'award' },
  ],
  summary:
    'KerjaCerdas was selected as a finalist and received a Tier 3 Award, one of the top 80 teams out of more than 2,000. Before the expo, the finalist programme put us through an online mentoring session and an offtaker session with potential adopters. We then took it to FEKDI x IFSE 2026 at JICC Jakarta (24 to 26 September), where we demoed the platform and heard directly from recruiters, educators and founders about the problem we were trying to solve. Those conversations were worth as much as the award.',
  lead: { src: DIGDAYA_DIR + 'team-booth.webp', w: 1800, h: 1200, caption: 'The KerjaCerdas team at our booth' },
  photos: [
    { src: DIGDAYA_DIR + 'mentor-session.webp', w: 1600, h: 999, caption: 'Mentoring session, online, before the expo' },
    { src: DIGDAYA_DIR + 'offtaker-session.webp', w: 1600, h: 999, caption: 'Offtaker session, online, before the expo' },
    { src: DIGDAYA_DIR + 'fekdi-display.webp', w: 1350, h: 1800, caption: 'KerjaCerdas on the FEKDI x IFSE display' },
    { src: DIGDAYA_DIR + 'expo-hall.webp', w: 1800, h: 1200, caption: 'Digitalent Expo 2026, finalists and attendees' },
    { src: DIGDAYA_DIR + 'demo-tablet.webp', w: 1800, h: 1200, caption: 'Demoing KerjaCerdas on the booth tablet' },
    { src: DIGDAYA_DIR + 'booth-sign.webp', w: 1350, h: 1800, caption: 'The Digdaya x Hackathon booth' },
    { src: DIGDAYA_DIR + 'team-group.webp', w: 1800, h: 1200, caption: 'The team with our mentor' },
    { src: DIGDAYA_DIR + 'visitors-talk.webp', w: 1800, h: 1013, caption: 'Talking through the platform with visitors' },
    { src: DIGDAYA_DIR + 'tier-announcement.webp', w: 1013, h: 1800, caption: 'Results announced by tier' },
    { src: DIGDAYA_DIR + 'visitors-booth.webp', w: 1800, h: 1013, caption: 'Visitors at the booth' },
  ],
};

export const DEANS_LIST = [
  { label: 'Sep 2024', src: "/docs/deans-list/2409 Dean's List.jpeg" },
  { label: 'Apr 2025', src: "/docs/deans-list/2504 Dean's List.jpeg" },
  { label: 'Sep 2025', src: "/docs/deans-list/2509 Dean's List.jpeg" },
];

// The full record for the Awards page, newest first. `proofs` open in the lightbox; `feature` points
// at the longer account (with photos) further down the same page.
const CERT = '/media/certificates/';
export const ACHIEVEMENTS = [
  {
    year: '2026',
    date: 'Sep 2026',
    result: 'Finalist, Tier 3 Award',
    title: 'PIDI Digdaya x Hackathon 2026',
    organizer: 'Bank Indonesia',
    detail: 'Top 80 of more than 2,000 teams with KerjaCerdas. Mentoring and offtaker sessions online, then a booth demo at FEKDI x IFSE 2026 at JICC Jakarta.',
    projectId: 'kerjacerdas',
    feature: 'digdaya',
  },
  {
    year: '2026',
    date: '2026',
    result: 'Finalist, top 15 of 245 teams',
    title: 'SDC XMUM Hackathon 2026',
    organizer: 'Xiamen University Malaysia, Domain 1: The Aiversecity Future-Ready Workforce',
    detail: 'Adept, a career and reskilling guide that matches skills to roles and builds a learning plan. One of 15 finalists from 245 teams, 221 projects and 941 participants from 52+ universities. I led team Pecel Lele.',
    projectId: 'adept',
    feature: 'sdc',
  },
  {
    year: '2026',
    date: 'Jun 2026',
    result: 'Silver Award',
    title: 'SEA-CICSIC 2026',
    organizer: 'China-ASEAN Innovation Competition, undergraduate division',
    detail: 'Omni-QC, an AI quality-control platform for PCB manufacturing. I led the AI strategy and technical architecture.',
    feature: 'omni-qc',
  },
  {
    year: '2026',
    date: 'Apr 2026',
    result: 'Ranked 24th of 100+ teams',
    title: 'UMHackathon 2026',
    organizer: 'Universiti Malaya',
    detail: "Built Orion with team One Hit Wonder in the 'AI Systems & Agentic Workflow Automation' domain. The judges called out the multi-agent architecture and the mix of deterministic policy checks with LLM reasoning.",
    projectId: 'orion',
    proofs: [{ label: 'Certificate', src: CERT + 'umhackathon-certificate.webp', caption: 'UMHackathon 2026 certificate of appreciation' }],
  },
  {
    year: '2025',
    date: 'Oct 2025',
    result: '3rd place, AI category',
    title: 'DPickleball AI Tournament',
    organizer: 'XMUM AI Club (Leap)',
    detail: 'Led development on a team of three: the Unity physics environment, reward shaping and PPO multi-agent training.',
    feature: 'dpickleball',
  },
  {
    year: '2025',
    date: 'Sep 2024 to Sep 2025',
    result: 'Three semesters',
    title: "Dean's List",
    badge: "Dean's List",
    organizer: EDUCATION.school,
    detail: 'Awarded for the Sep 2024, Apr 2025 and Sep 2025 semesters.',
    proofs: DEANS_LIST.map((d) => ({ label: d.label, src: d.src, caption: `Dean's List certificate, ${d.label}` })),
  },
  {
    year: '2025',
    date: 'Apr 2025',
    result: 'Top 20% globally',
    title: 'International Quant Championship',
    organizer: 'WorldQuant',
    detail: 'Stage 1 of the global quant competition, finishing in the top 20% of teams worldwide. Also reached Bronze level in the WorldQuant Challenge.',
    proofs: [
      { label: 'Stage 1 certificate', src: CERT + 'iqc-stage1.webp', caption: 'WorldQuant IQC 2025, Stage 1: top 20% of teams globally' },
      { label: 'Bronze certificate', src: CERT + 'iqc-bronze.webp', caption: 'WorldQuant Challenge, Bronze level' },
    ],
  },
  {
    year: '2023',
    date: 'Mar 2023',
    result: 'Gold medal, Physics',
    title: 'ONSK 2023',
    organizer: 'Olimpiade Nasional Sains dan Kedokteran, Braindicator',
    detail: 'Gold medal in the physics category of the National Science and Medicine Olympiad, a national-level competition for high school students.',
  },
  {
    year: '2023',
    date: '2023',
    result: 'Ranked 13th, Physics',
    title: 'OSN, provincial round',
    organizer: 'Olimpiade Sains Nasional',
    detail: "Ranked 13th in physics at the provincial round of Indonesia's national science olympiad.",
  },
];

const OMNI = '/media/omni-qc/';
const DP = '/media/dpickleball-web/';

export const OMNIQC = {
  id: 'omni-qc',
  date: 'Jun 2026',
  organizer: 'SEA-CICSIC 2026, China-ASEAN Innovation Competition',
  title: 'Omni-QC',
  stats: [
    { text: 'Silver', label: 'award, undergraduate division' },
    { value: 50, suffix: '', label: 'slides in the pitch deck' },
    { value: 155, suffix: '', label: 'pages in the business proposal' },
  ],
  summary:
    'Omni-QC is an AI quality-control platform for PCB manufacturing. It predicts defects before inspection, explains each prediction, and recommends what to do through a co-pilot. I led the AI strategy and the technical architecture for our proposal, and we took the Silver Award in the undergraduate division.',
  links: [
    { label: 'Pitch deck (PDF)', href: '/docs/omni-qc/Omni-QC Pitch Deck.pdf' },
    { label: 'Business proposal (PDF)', href: '/docs/omni-qc/Omni-QC Business Proposal.pdf' },
  ],
  lead: { src: OMNI + 'dashboard.webp', w: 1600, h: 900, caption: 'Production stream dashboard from the pitch deck' },
  photos: [
    { src: OMNI + 'title.webp', w: 1600, h: 900, caption: 'The pitch deck: AI-driven dynamic defect prediction' },
    { src: OMNI + 'problem.webp', w: 1600, h: 900, caption: 'The problem: where inspection wastes time and money' },
    { src: OMNI + 'copilot.webp', w: 1600, h: 900, caption: 'Co-pilot advisory with a human in the loop' },
    { src: OMNI + 'explainable-ai.webp', w: 1600, h: 900, caption: 'Explainable AI: why a board was flagged' },
    { src: OMNI + 'ai-core.webp', w: 1600, h: 900, caption: 'The predictive mechanism behind the score' },
    { src: OMNI + 'integration.webp', w: 1600, h: 900, caption: 'Integration topology with the manufacturing line' },
    { src: OMNI + 'team.webp', w: 1600, h: 900, caption: 'The team' },
  ],
};

export const DPICKLEBALL = {
  id: 'dpickleball',
  date: 'Oct 2025',
  organizer: 'DPickleball AI Tournament, XMUM AI Club (Leap)',
  title: 'Teaching an agent to play pickleball',
  stats: [
    { text: '3rd', label: 'place, AI category' },
    { value: 3, suffix: '', label: 'person team, I led development' },
    { text: 'PPO', label: 'multi-agent training' },
  ],
  summary:
    'Reinforcement learning for a competition: I led development on a team of three. I built the Unity 3D physics environment, the reward shaping and the PPO multi-agent training loops, and our agent finished third in the AI category.',
  links: [],
  lead: { src: DP + 'trophy.webp', w: 1800, h: 1199, caption: 'Third place, AI category' },
  photos: [
    { type: 'video', src: DP + 'match.mp4', poster: DP + 'match-poster.webp', w: 464, h: 832, caption: 'The agents playing on the tournament projector' },
    { src: DP + 'group.webp', w: 1800, h: 1199, caption: 'All the teams after the tournament' },
  ],
};

const SDC_DIR = '/media/sdc/';
export const SDC = {
  id: 'sdc',
  thumb: SDC_DIR + 'hallway.webp',
  lead: { src: SDC_DIR + 'mentoring.webp', w: 1800, h: 1200, caption: 'Presenting Adept at a mentoring session' },
  photos: [
    { src: SDC_DIR + 'hallway.webp', w: 1800, h: 1200, caption: 'The team in the hallway' },
    { src: SDC_DIR + 'auditorium.webp', w: 1800, h: 1200, caption: 'The team in the auditorium' },
  ],
};

export const AWARD_FEATURES = [SDC, DIGDAYA, OMNIQC, DPICKLEBALL];


export { TECH_STACK } from './techStack';

/* Smaller and earlier repositories: listed, not written up. */
export const EARLIER_WORK = [
  { title: 'Face Mask Detection', line: 'Real-time webcam detection with a MobileNetV2 model.', tags: ['TensorFlow', 'OpenCV'], url: 'https://github.com/LouSens/Face-Mask-Detection' },
  { title: 'Heart Disease Prediction', line: 'Random Forest classifier with tuning, 99% test accuracy reported.', tags: ['scikit-learn', 'pandas'], url: 'https://github.com/LouSens/Heart-Disease-Prediction' },
  { title: 'Handwritten Digit Recognition', line: 'CNN trained on MNIST, with a window where you draw a digit.', tags: ['TensorFlow', 'Tkinter'], url: 'https://github.com/LouSens/Handwritten-Digit-Recognition' },
  { title: 'Financial News Corpus', line: 'Scraped finance news, cleaned and prepared for sentiment analysis.', tags: ['Python', 'NLTK'], url: 'https://github.com/LouSens/nlp-corpus' },
  { title: 'Hospital Management System', line: 'Console app with doctors, patients, billing and saved records.', tags: ['C++17', 'OOP'], url: 'https://github.com/LouSens/Hospital-Management-System' },
  { title: 'Hotel Management System', line: 'Admin, employee and customer roles with file-based storage.', tags: ['C'], url: 'https://github.com/LouSens/Hotel-Management-System-using-C-Programming' },
];

/* ═══════════════════════════════════════
   NUMBERS: figures that already appear, with their sources, on this site.
   Live GitHub figures are fetched in the browser (see utils/github.js).
   ═══════════════════════════════════════ */

export const GITHUB_USER = 'LouSens';
