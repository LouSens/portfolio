import { PROJECTS_DATA } from './portfolioData';

const find = (id) => PROJECTS_DATA.find((p) => p.id === id);

/* The three projects on the stage, in order. Every fact is taken from the same project in portfolioData: the weights
   from "Matching engine" and "Explainable role match", the models from "Four validated models per market".
   `blocks` stand on the middle layer; their height is the weight. */
export const STAGE = [
  {
    id: 'kerjacerdas',
    line: 'Ranks job candidates on skills they can prove. Top 80 of more than 2,000 teams at PIDI Digdaya x Hackathon 2026.',
    team: 'Built in a team of four. I worked on backend and AI.',
    shot: '/screenshots/kerjacerdas-v2/landing.webp',
    second: '/screenshots/kerjacerdas-v2/seeker-match.webp',
    see: 'A job seeker sees matches and the skills still missing',
    how: 'Proven skills count most, 40% of the score',
    blocks: [[35, 'Fit'], [40, 'Proven skills'], [15, 'Experience'], [10, 'Education']],
    runs: ['pgvector', 'LangGraph', 'Gemini', 'GitHub Actions'],
    ground: '#FBE9DF', plates: ['#9A3412', '#7C2D12'], pop: '#FFB48A',
  },
  {
    id: 'radar',
    line: 'Explains a portfolio of Bitcoin, gold and US stocks, with models tested on days they had not seen.',
    shot: '/screenshots/radar/home.webp',
    second: '/screenshots/radar/bitcoin.webp',
    see: 'An investor sees what to do now, and why',
    how: 'Four models check each market, one of them runs 10,000 possible futures',
    paths: ['Market state', 'Price range', 'Size of a move', 'Loss limits'],
    runs: ['Hidden Markov model', 'Monte Carlo', 'HAR regression', 'FinBERT'],
    ground: '#161C2B', dark: true, plates: ['#2B4A78', '#213757'], pop: '#7FD1FF',
  },
  {
    id: 'adept',
    line: 'Turns a CV into a learning plan. Finalist, top 15 of 245 teams at SDC XMUM Hackathon 2026.',
    team: 'Built in a team of four, which I led.',
    shot: '/screenshots/adept/cover.webp',
    second: '/screenshots/adept/me-role.webp',
    see: 'A person sees which role fits and what to learn',
    how: 'Three parts make the score, and the person sees each one',
    blocks: [[45, 'Skills'], [25, 'Trend'], [30, 'Interest']],
    runs: ['Next.js', 'FastAPI', 'pgvector', 'RunPod'],
    ground: '#E3F1E4', plates: ['#1E5B3A', '#17472D'], pop: '#8CE0A8',
  },
].map((s) => ({ ...s, project: find(s.id) }));

/* Rows under the stage: one line each, and a result where there is one */
export const ROWS = [
  { id: 'orion', line: 'AI agents read receipts and check them against company policy.', result: 'Ranked 24th of 100+ teams', shot: '/media/orion/02-employee-dashboard.jpg' },
  { id: 'neuralvoid', line: 'Shows what your watch history says about your screen habits.', result: 'Live', shot: '/screenshots/neuralvoid/summary.webp' },
  { id: 'legal-rag', line: 'Answers questions on Indonesian labour law with the exact article.', result: 'Model on Hugging Face', shot: '/screenshots/legal-rag/cover.webp' },
  { id: 'dpickleball', line: 'Learns to play pickleball from pixels, on both sides of the court.', result: '3rd place, AI category', shot: '/screenshots/dpickleball/cover.webp' },
].map((r) => ({ ...r, project: find(r.id) }));

export const REST = PROJECTS_DATA.filter((p) => !STAGE.some((s) => s.id === p.id) && !ROWS.some((r) => r.id === p.id));

/* The tools on the laptop: at most twelve */
export const LID = ['Python', 'TypeScript', 'React', 'Next.js', 'FastAPI', 'PostgreSQL', 'LangGraph', 'PyTorch', 'scikit-learn', 'Docker', 'GitHub Actions', 'Figma'];

/* Real screens that stand around the name. x and y are shares of the window, z is how far away they are;
   px and py are the places on a phone. */
export const AROUND = [
  { src: '/screenshots/radar/risk.webp', x: -0.5, y: -0.2, z: -260, px: -0.44, py: -0.38 },
  { src: '/screenshots/kerjacerdas-v2/seeker-dashboard.webp', x: 0.5, y: -0.24, z: -340, px: 0.46, py: -0.36 },
  { src: '/screenshots/adept/me-plan.webp', x: -0.44, y: 0.2, z: -700, px: -0.5, py: 0.16 },
  { src: '/screenshots/neuralvoid/summary.webp', x: 0.45, y: 0.17, z: -820, px: 0.5, py: 0.14 },
  { src: '/screenshots/radar/bitcoin.webp', x: -0.3, y: -0.4, z: -1250, px: -0.12, py: -0.4 },
  { src: '/screenshots/adept/team-gaps.webp', x: 0.27, y: -0.41, z: -1500, px: 0.17, py: -0.38 },
  { src: '/screenshots/kerjacerdas-v2/employer-applicants.webp', x: -0.4, y: -0.02, z: -1900, px: -0.26, py: -0.31 },
  { src: '/screenshots/neuralvoid/welcome.webp', x: 0.4, y: -0.03, z: -2100, px: 0.36, py: -0.29 },
  { src: '/screenshots/radar/markets.webp', x: -0.05, y: -0.42, z: -2400 },
  { src: '/screenshots/adept/me-radar.webp', x: 0.12, y: -0.36, z: -2900 },
];

/* What was measured, only where a test in the project backs it. Projects without one show no figures. */
export const MEASURED = {
  radar: [['6 of 6', 'comparisons won by the move-size forecast against other models'], ['35 of 36', 'loss limits held as often as claimed'], ['52% to 61%', 'sentiment accuracy after fine-tuning FinBERT, on 700 headlines it had not seen']],
  adept: [['75', 'swaps of names and segments in the fairness check, and no role changed its rank'], ['93', 'inputs passed the check for protected terms']],
  orion: [['85%', 'of the code is covered by tests']],
  'movie-recommender': [['31.5%', 'better than recommending popular films, on NDCG@10'], ['0.841', 'rating error with SVD, against 1.028 for a plain average']],
};
