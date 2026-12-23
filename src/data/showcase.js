import { ACHIEVEMENTS, AWARD_FEATURES, DEANS_LIST } from './portfolioData';
import { PROJECT_LIST } from './projectList';
import { TECH_STACK } from './techStack';

const project = (id) => PROJECT_LIST.find((p) => p.id === id);
const code = (p) => p.githubUrl?.replace(/\.git$/, '');

/* The names the tool list uses for each project */
const REPO = {
  Adept: 'adept', KerjaCerdas: 'kerjacerdas', RADAR: 'radar', Orion: 'orion', NeuralVoid: 'neuralvoid', 'IndoLegal-LLM': 'legal-rag',
  dPickleBall: 'dpickleball', 'Gold Forecast': 'gold-forecast', 'Movie Recommender': 'movie-recommender',
};
const ALL_TOOLS = TECH_STACK.flatMap((g) => g.items).map((t) => ({ name: t.name, projects: t.repos.map((r) => REPO[r]).filter(Boolean) }));
const tool = (name) => ALL_TOOLS.find((t) => t.name === name);

/* The five projects with a demo video. `line` says what it does, `how` what makes it special, `ground` is its colour. */
export const FEATURED = [
  { id: 'kerjacerdas', ground: '#ffeee5', result: 'Top 80 of 2,000+ teams', line: 'Ranks job candidates on the skills they can prove.', how: 'Proven skills count most: 40% of the score.', part: 'Backend and AI, in a team of four' },
  { id: 'adept', ground: '#e2f6e6', result: 'Top 15 of 245 teams', line: 'Turns a CV into a learning plan.', how: 'Three parts make the score, and the person sees each one.', part: 'Team leader, in a team of four' },
  { id: 'radar', ground: '#e6eeff', line: 'Explains a portfolio of Bitcoin, gold and US stocks.', how: 'Four models check each market. One of them runs 10,000 possible futures.', part: 'Full-stack and machine learning' },
  { id: 'orion', ground: '#fff3d6', result: '24th of 100+ teams', line: 'AI agents read receipts and check them against company policy.', how: 'Fixed rules check limits and duplicates. Unclear claims go to a manager.', part: 'Tech lead and backend, in a team of four' },
  { id: 'neuralvoid', ground: '#ffe6df', line: 'Shows what your watch history says about your screen habits.', how: 'Three models vote on 25 signals from the watch history.', part: 'Full-stack and machine learning' },
].map((f) => {
  const p = project(f.id);
  return { ...f, title: p.title, when: p.year, live: p.liveUrl, code: code(p), tools: ALL_TOOLS.filter((t) => t.projects.includes(f.id)).map((t) => t.name) };
});

export const SMALLER = [
  ['legal-rag', 'Answers questions on Indonesian labour law with the exact article.'],
  ['dpickleball', 'An agent that learns to play pickleball from pixels.'],
  ['gold-forecast', 'Tests whether complex models beat a simple guess. The answer was no.'],
  ['movie-recommender', 'Three ways to suggest movies, compared on the same ratings.'],
].map(([id, line]) => ({ id, line, title: project(id).title }));

/* Tools with a project behind them, in the order they stand on the page */
export const KIT = [
  ['Languages', ['Python', 'TypeScript', 'JavaScript', 'SQL', 'HTML and CSS']],
  ['Web', ['React', 'Tailwind CSS', 'FastAPI', 'Node.js', 'three.js', 'Next.js']],
  ['Data and AI', ['pandas', 'PyTorch', 'PostgreSQL', 'scikit-learn', 'Hugging Face', 'pgvector', 'XGBoost', 'LangChain', 'Gemini API', 'Supabase', 'Redis', 'LangGraph', 'OpenAI API', 'FAISS']],
  ['Release and design', ['Docker', 'GitHub Actions', 'Playwright', 'Replit', 'Google Cloud', 'Vercel', 'Blender']],
].map(([name, tools]) => ({ name, tools: tools.map(tool) }));

const shown = new Set(KIT.flatMap((g) => g.tools.map((t) => t.name)));
export const OTHER_TOOLS = ALL_TOOLS.filter((t) => !shown.has(t.name)).map((t) => t.name);
export const TOOL_PROJECTS = [...FEATURED, ...SMALLER].map(({ id, title }) => ({ id, title }));

const feature = (id) => AWARD_FEATURES.find((f) => f.id === id);
const photos = (id) => [feature(id).lead, ...feature(id).photos].filter((p) => p.type !== 'video');
const proofs = (start) => ACHIEVEMENTS.find((a) => a.title.startsWith(start)).proofs;

export const AWARDS = [
  { title: 'Tier 3 Award, top 80 of 2,000+ teams', text: 'PIDI Digdaya x Hackathon 2026 by Bank Indonesia, with KerjaCerdas', pictures: photos('digdaya') },
  { title: 'Top 15 of 245 teams', text: 'SDC XMUM Hackathon 2026, with Adept', pictures: photos('sdc') },
  { title: 'Silver Award', text: 'SEA-CICSIC 2026, with Omni-QC, AI quality checks for circuit boards', pictures: photos('omni-qc'), links: feature('omni-qc').links.map((l) => ({ ...l, label: l.label.replace(' (PDF)', '').replace('Business proposal', 'Proposal') })) },
  { title: '3rd place, AI category', text: 'DPickleball AI Tournament 2025', pictures: photos('dpickleball') },
  { title: '24th of 100+ teams', text: 'UMHackathon 2026 at Universiti Malaya, with Orion', pictures: proofs('UMHackathon') },
];
export const OLDER_AWARDS = [
  { title: 'Top 20% globally', text: 'International Quant Championship by WorldQuant, stage 1', year: '2025', pictures: proofs('International Quant') },
  { title: 'Gold medal in physics', text: 'ONSK 2023, national science olympiad', year: '2023' },
  { title: '13th in physics', text: 'OSN 2023, provincial round', year: '2023' },
];
export const DEANS_LIST_PICTURES = DEANS_LIST.map((d) => ({ src: d.src, caption: `Dean’s List, ${d.label}` }));

/* What was measured, only where a test in the project backs it. Projects without one show no figures. */
export const MEASURED = {
  radar: [['6 of 6', 'comparisons won by the move-size forecast against other models'], ['35 of 36', 'loss limits held as often as claimed'], ['52% to 61%', 'sentiment accuracy after fine-tuning FinBERT, on 700 headlines it had not seen']],
  adept: [['75', 'swaps of names and segments in the fairness check, and no role changed its rank'], ['93', 'inputs passed the check for protected terms']],
  orion: [['85%', 'of the code is covered by tests']],
  'movie-recommender': [['31.5%', 'better than recommending popular films, on NDCG@10'], ['0.841', 'rating error with SVD, against 1.028 for a plain average']],
};
