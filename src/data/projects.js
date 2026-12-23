import { PROJECT_LIST } from './projectList';

/* The long texts, screens and parts of each project. Title, year and links come from projectList.js. */
const DETAILS = [
  {
    id: 'kerjacerdas',
    slug: 'kerjacerdas',
    type: 'Full-Stack & AI Matching Platform',
    category: 'AI-Powered Talent Matching Platform',
    role: 'Backend & AI',
    team: '4-person team',
    isTeam: true,
    badge: 'FEATURED BUILD',
    highlight: 'Finalist, top 80 of 2,000+ teams, PIDI Digdaya x Hackathon 2026',
    rank: { event: 'PIDI Digdaya x Hackathon 2026', result: 'Finalist, top 80' },
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    coverImage: '/screenshots/kerjacerdas-v2/landing.webp',
    coverFit: 'cover',
    coverPosition: 'top',
    heroImage: '/screenshots/kerjacerdas-v2/seeker-dashboard.webp',
    synopsis:
      'An AI career platform that ranks candidates on skills they can prove, shows what is missing for a target job, and points to the courses that close the gap.',
    overview:
      'Job seekers send dozens of applications and hear nothing back. Recruiters spend hours on candidates who were never a fit. KerjaCerdas matches people to jobs on what they can actually do, not the keywords on their CV, and tells them exactly what to learn next.',
    problem:
      'Job seekers send dozens of applications and get silence or a generic rejection, with no idea what to improve. Recruiters spend hours screening candidates who were never a good fit.',
    solution:
      'Rank on proven skills instead of keywords. Show the candidate which skills are missing for the job they want, recommend courses to close the gap, and give employers one ranked list of better-fit applicants.',
    businessOutcomes: [
      'Finalist and Tier 3 Award at PIDI Digdaya x Hackathon 2026 by Bank Indonesia, top 80 of 2,000+ teams',
      'Demoed at FEKDI x IFSE 2026 at JICC Jakarta to recruiters, educators and founders',
    ],
    architectureNodes: [
      { name: 'Candidate & Employer Portal', desc: 'React 18 and Zustand app for job seekers and employers' },
      { name: 'FastAPI Backend', desc: 'Pydantic v2 validation, per-route rate limits and async CV extraction' },
      { name: 'Matching Engine', desc: 'Four-factor, proof-weighted score over 768-dim pgvector embeddings with HNSW indexing' },
      { name: 'Skill Gap & Courses', desc: 'Gap against a target job, study-time estimate and course recommendations' },
      { name: 'Career Advisor', desc: 'LangGraph conversational advisor' },
      { name: 'Privacy & Guardrails', desc: 'PII redaction before any model call, hallucination guards, 3-model fallback with a circuit breaker' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "Job seekers and employers", label: "one finds the next job, the other finds the right person" },
      { value: "Skills proven by quiz", label: "a short quiz for each of 163 skills, so a match does not depend on keywords" },
    ],
    workflow: {
      inputs: [
        { label: "Job seeker", note: "CV and a target job" },
        { label: "Employer", note: "A job posting and its applicants" },
      ],
      steps: [
        { label: "Read the CV", note: "Skills and experience extracted, personal details removed first" },
        { label: "Match", note: "A score built on proven skills, not keywords" },
        { label: "Skill gap", note: "What is missing for the job, and the courses to close it" },
      ],
      outputs: [
        { label: "For the seeker", note: "Ranked jobs, the gap view, courses and Proven badges" },
        { label: "For the employer", note: "One ranked list of better-fit applicants" },
      ],
      loop: "A rejection reason from HR sends the seeker back to the skill gap.",
    },
    parts: [
      {
        title: 'Matching engine',
        text: 'A four-factor ranking over pgvector embeddings: 35% semantic fit, 40% skills weighted by proof, 15% experience, 10% education. Location and salary are hard filters.',
      },
      {
        title: 'Skill gap and courses',
        text: 'Shows which skills are missing for a target job, estimates study time and recommends courses to close each gap.',
      },
      {
        title: 'Career advisor',
        text: 'A conversational career advisor built on LangGraph, running behind the same API as matching.',
      },
      {
        title: 'Responsible AI',
        text: 'Emails, phone numbers and 16-digit IDs are stripped by fixed rules before text reaches Gemini. Prompt-injection defences, hallucination guards, and a 3-model fallback keep it reliable.',
      },
      {
        title: 'CV intake',
        text: 'Gemini turns PDF CVs into skills, experience and education, processed asynchronously so uploads stay fast.',
      },
      {
        title: 'Shipping',
        text: 'A 4-phase GitHub Actions pipeline: lint, unit tests, database integration tests on a live pgvector container, and a latency benchmark.',
      },
    ],
    demo: 'proof-score',
    process: [
      {
        decision: 'Why rank on proven skills instead of CV keywords?',
        reasoning:
          'A claim on a CV costs nothing to write, so stuffing keywords used to win. The skill part of the score now weights evidence: a claimed skill counts 0.30, a passed quiz 0.85, and a skill confirmed by HR after an interview 1.00. The evidence is stored on the server and cannot be set from the client.',
      },
      {
        decision: 'Why hard filters for location and salary instead of folding them into the score?',
        reasoning:
          "A softly weighted location or salary term would let a great semantic match in the wrong city, or outside the budget, outrank a job that actually fits. That is confusing for a candidate and impossible to explain. Filtering them out first means every job that shows up can be explained by the four remaining factors.",
      },
      {
        decision: 'Why remove the recency factor from the score?',
        reasoning:
          "It added 5% to the score, but it was the same value for every candidate, so it carried no signal. Taking it out made the score more honest rather than less accurate.",
      },
      {
        decision: 'Why spend so much time on how results are shown, not just how they are computed?',
        reasoning:
          "I expected the engine to be the hard part, but a lot of my time went into UX. A model can produce a perfect score, but if a job seeker cannot understand or trust it, it helps no one. Showing the factor breakdown and the exact missing skills mattered as much as the ranking itself. The product is not the model, it is the decision it helps someone make.",
      },
      {
        decision: 'Why a regex filter for PII redaction instead of asking an LLM to strip sensitive data?',
        reasoning:
          "Using an LLM to scrub personal data adds latency and cost to every request, and it is not guaranteed to catch everything consistently. A deterministic pass over known patterns (emails, phone numbers, 16-digit IDs) runs before any external model call and behaves the same way every time, which matters more for compliance than a filter that can drift.",
      },
      {
        decision: 'Why add a token-efficiency gate instead of always generating a narrative explanation?',
        reasoning:
          "Early on, the agent called the LLM to write an explanation for every match, including weak ones nobody would act on. That pays for latency and tokens to explain an obvious non-fit. A threshold check that skips the narrative when every match scores below it cut wasted calls without touching ranking quality.",
      },
    ],
    tags: ['React 18', 'FastAPI', 'PostgreSQL + pgvector', 'LangGraph', 'Gemini', 'Zustand', 'Docker Compose'],
    screenCategories: [
      {
        name: 'Landing',
        screens: [
          { src: '/screenshots/kerjacerdas-v2/landing.webp', caption: 'Landing: know which skills you lack before you apply' },
          { src: '/screenshots/kerjacerdas-v2/landing-loop.webp', caption: 'The loop: pick a target, learn what is missing, then apply' },
        ],
      },
      {
        name: 'Job seeker',
        screens: [
          { src: '/screenshots/kerjacerdas-v2/seeker-dashboard.webp', caption: 'Dashboard with ranked matches and a skill-gap summary' },
          { src: '/screenshots/kerjacerdas-v2/seeker-match.webp', caption: 'Matches ranked on proven skills, with the missing ones flagged' },
          { src: '/screenshots/kerjacerdas-v2/seeker-learning-plan.webp', caption: 'Learning plan: the skills missing for the chosen target job' },
          { src: '/screenshots/kerjacerdas-v2/seeker-applications.webp', caption: 'Applications with HR feedback and the reason behind a rejection' },
          { src: '/screenshots/kerjacerdas-v2/seeker-interview.webp', caption: 'Interview stage, with skills confirmed by HR' },
        ],
      },
      {
        name: 'Employer',
        screens: [
          { src: '/screenshots/kerjacerdas-v2/employer-dashboard.webp', caption: 'Employer dashboard' },
          { src: '/screenshots/kerjacerdas-v2/employer-applicants.webp', caption: 'Ranked applicants with a skill map for the job' },
          { src: '/screenshots/kerjacerdas-v2/employer-trust.webp', caption: 'Trust and verification for employers' },
        ],
      },
      {
        name: 'On mobile',
        screens: [
          { src: '/screenshots/kerjacerdas-v2/mobile-landing.webp', caption: 'Landing on a phone' },
          { src: '/screenshots/kerjacerdas-v2/mobile-dashboard.webp', caption: 'Dashboard on a phone' },
          { src: '/screenshots/kerjacerdas-v2/mobile-match.webp', caption: 'Matches on a phone' },
          { src: '/screenshots/kerjacerdas-v2/mobile-learning-plan.webp', caption: 'Learning plan on a phone' },
        ],
      },
    ],
  },
  {
    id: 'adept',
    slug: 'adept',
    type: 'Career & Reskilling Decision Platform',
    category: 'AI-Era Skills, Roles & Learning Plans',
    role: 'Team leader',
    team: 'Team Pecel Lele',
    isTeam: true,
    badge: 'HACKATHON BUILD',
    highlight: 'Finalist, top 15 of 245 teams, SDC XMUM Hackathon 2026',
    rank: { event: 'SDC XMUM Hackathon 2026', result: 'Finalist, top 15' },
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    coverImage: '/screenshots/adept/cover.webp',
    coverFit: 'cover',
    coverPosition: 'top',
    heroImage: '/screenshots/adept/cover.webp',
    screenCategories: [
      {
        name: 'For a person',
        screens: [
          { src: '/screenshots/adept/me-home.webp', caption: 'Home: best-fit role, journey and top matches' },
          { src: '/screenshots/adept/me-radar.webp', caption: 'Skills radar: rising and declining skills, with your own marked' },
          { src: '/screenshots/adept/me-role.webp', caption: 'A role: the score, skills to close and the outlook under two AI paces' },
          { src: '/screenshots/adept/me-plan.webp', caption: 'Learning plan: ordered, free courses with hours and cost' },
          { src: '/screenshots/adept/me-progress.webp', caption: 'Progress: courses done, skill levels and badges' },
          { src: '/screenshots/adept/me-sdg.webp', caption: 'UN Goals: which goals the path supports' },
        ],
      },
      {
        name: 'For a team',
        screens: [
          { src: '/screenshots/adept/team-home.webp', caption: 'Team home: profiles ready and where the team is short' },
          { src: '/screenshots/adept/team-members.webp', caption: 'Team: members, profile status and the join code' },
          { src: '/screenshots/adept/team-gaps.webp', caption: 'Skill gaps: share of the team missing each skill, by role' },
          { src: '/screenshots/adept/team-radar.webp', caption: 'Industry radar and automation exposure' },
          { src: '/screenshots/adept/team-plan.webp', caption: 'Team plan: compare learning packages by cost and time' },
        ],
      },
      {
        name: 'Public site',
        screens: [
          { src: '/screenshots/adept/cover.webp', caption: 'Landing page' },
          { src: '/screenshots/adept/app-try.webp', caption: 'Try it first: drop a CV, no sign-up' },
          { src: '/screenshots/adept/app-impact.webp', caption: 'Evidence page' },
          { src: '/screenshots/adept/app-mobile.webp', caption: 'On a phone' },
        ],
      },
      {
        name: 'Diagrams',
        screens: [
          { src: '/screenshots/adept/system-architecture.webp', caption: 'System architecture: one public Next.js server, a private FastAPI service, PostgreSQL with pgvector and the refresh pipeline' },
          { src: '/screenshots/adept/user-journey-both-modes.webp', caption: 'User journey for a person and for a team, from landing page to a saved plan' },
          { src: '/screenshots/adept/individual-from-cv-to-a-saved-plan.webp', caption: 'From a CV to a saved learning plan, call by call' },
          { src: '/screenshots/adept/explainable-match-score.webp', caption: 'The match score: four parts, each shown to the user with its weight' },
        ],
      },
    ],
    synopsis:
      'Upload a CV, see which skills are rising, compare roles with a score you can inspect, and follow a costed learning plan. Teams see where they are short.',
    overview:
      'Skills change faster than a one-off test or a static course list can follow. Adept reads a CV, tracks dated signals from research and labour data, ranks roles with a score that shows its parts, and builds a plan from a verified course catalogue. A second workspace shows teams and career centres where they are short.',
    problem:
      'People and advisers face one fragmented decision: what can I do today, which skills are rising or fading, which role fits, and what can I realistically learn within my time and budget.',
    solution:
      'One backend and one explainable model. Skills are confirmed by the person, trends carry their source and date, every role score shows its parts, and every course in a plan comes from a verified catalogue with hours and cost.',
    businessOutcomes: [
      'Finalist (top 15 of 245 teams) at the SDC XMUM Hackathon 2026, Domain 1: Future-Ready Workforce',
      'Built by a four-person team, with SDG 4 (Quality Education) as the main goal',
      'Every recommendation carries source names, retrieval dates, the snapshot date and an estimate label, so nothing is presented as more certain than it is',
      'Individual and organisation workspaces on one engine, in English, Bahasa Melayu and Chinese',
      'Fairness check: swapping 5 names and 3 segments across 5 personas (75 swaps) moved no role rank, and 93 API inputs passed the protected-term guardrail',
    ],
    architectureNodes: [
      { name: 'Next.js 16 app', desc: 'One public server: pages, server actions, API proxy and health checks, in three languages' },
      { name: 'FastAPI service', desc: 'Private API for profiles, trends, matching, pathways, SDG links, jobs and accounts, with Pydantic v2 contracts' },
      { name: 'PostgreSQL + pgvector', desc: 'Profiles, catalogue, dated trend snapshots with provenance, plans and progress' },
      { name: 'Trend pipeline', desc: 'arXiv cs.AI abstracts embedded with MiniLM on RunPod, scored per skill against a dated BLS labour baseline' },
      { name: 'Adi assistant', desc: 'Answers from ready-written, checked blocks; an optional language model only chooses between them' },
      { name: 'GitHub Actions CI', desc: 'Lint, Python and web tests, TypeScript, translation parity and contract drift checks, plus browser journeys' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "For people and teams", label: "a learning plan for one person, a skill-gap map for a whole team" },
      { value: "A score you can open", label: "every role match is shown in four parts, with the skills still missing" },
    ],
    workflow: {
      inputs: [
        { label: "A person", note: "A CV, or four short steps" },
        { label: "A team", note: "A join code; members confirm their skills" },
      ],
      steps: [
        { label: "Skills radar", note: "Which skills are rising or fading, with source and date" },
        { label: "Role match", note: "A score shown in four parts, with the skills still missing" },
        { label: "Learning plan", note: "Ordered, verified courses with hours and cost" },
      ],
      outputs: [
        { label: "For a person", note: "Ranked roles, a plan, progress and badges" },
        { label: "For a team", note: "A skill-gap heatmap, a team plan and budgets" },
      ],
      loop: "Progress and evidence raise skill levels, which updates the next match.",
    },
    partsTitle: 'What the team built',
    parts: [
      {
        title: 'Skills radar',
        text: 'Which skills are rising, steady or declining, from public arXiv cs.AI papers and a dated BLS baseline, with a moderate and a fast AI scenario.',
      },
      {
        title: 'Explainable role match',
        text: 'Skill overlap 45%, trend outlook 25%, interest fit 30%, with an optional UN Goals weight. The person sees each part and the missing skills.',
      },
      {
        title: 'Learning plan',
        text: 'An ordered plan from 104 verified courses: 92 are free, with hours, cost and HRD Corp claimability noted.',
      },
      {
        title: 'Team workspace',
        text: 'A join-code organisation, a skills-gap heatmap from consenting members, and a plan towards a target role. Members choose what to share.',
      },
      {
        title: 'UN Goals link',
        text: '26 distinct SDG targets across 88 role links, so a chosen path shows which goals it contributes to.',
      },
      {
        title: 'Honest evidence',
        text: 'Synthetic personas only, no raw CVs stored, and no human trials claimed. 1,985 Python and 129 web tests passed at the last recorded check.',
      },
    ],
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'FastAPI', 'PostgreSQL + pgvector', 'Sentence Transformers', 'Tailwind v4', 'RunPod', 'Replit'],
    liveUrl: null, // was adept-my.replit.app, which no longer answers; add the new address here
  },
  {
    id: 'radar',
    slug: 'radar',
    type: 'Full-Stack Market Analytics App',
    category: 'Read-Only Portfolio Analyst & Machine Learning',
    role: 'Full-Stack & ML Engineer',
    badge: 'NEW BUILD',
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    coverImage: '/screenshots/radar/home.webp',
    coverPosition: 'top',
    heroImage: '/screenshots/radar/home.webp',
    screenCategories: [
      {
        name: 'Home & markets',
        screens: [
          { src: '/screenshots/radar/home.webp', caption: 'Home: the account, what to do now, the three markets, what is coming up' },
          { src: '/screenshots/radar/bitcoin.webp', caption: 'A market: live price, its state, the range ahead and the size of a day\u2019s movement' },
          { src: '/screenshots/radar/markets.webp', caption: 'Markets side by side over a day, a week, a month and a year' },
          { src: '/screenshots/radar/calendar.webp', caption: 'Calendar: Fed, jobs and inflation dates, with how markets moved on past ones' },
        ],
      },
      {
        name: 'Questions it answers',
        screens: [
          { src: '/screenshots/radar/moves.webp', caption: 'Why it moved: each day against a usual day, with that day\u2019s headlines' },
          { src: '/screenshots/radar/check.webp', caption: 'Before you buy: where the price sits in its range, from a day to a year' },
          { src: '/screenshots/radar/range.webp', caption: 'Price range ahead, from 10,000 simulated futures' },
          { src: '/screenshots/radar/risk.webp', caption: 'Where the risk sits: share of the money against share of the risk' },
          { src: '/screenshots/radar/todo.webp', caption: 'What to do now: spare cash split into a ladder of prices, from the plan you set' },
        ],
      },
    ],
    synopsis:
      'A portfolio analyst for Bitcoin, gold and US stocks. It answers questions with evidence and tests its models on days they had not seen.',
    overview:
      'RADAR connects to a Binance account, explains exactly what each holding is doing, forecasts how far prices could move, and converts a plan of target shares into a precise, actionable list of what to do with spare cash. Every figure on screen carries its sample size and time period. Every model is validated on data it has never seen before. Research that passed its tests is shipped; research that failed is documented and kept honest. The screens shown use a made-up example portfolio.',
    problem:
      'When a holding falls, five questions hit at once: why did it move, is this price high or low right now, how far could it go from here, how risky is my overall mix, and what should I actually do. Most tools respond with a chart and an opinion, but give you no way to verify either.',
    solution:
      'A single app that answers every question with stored data and visible evidence. Suggestions only come from rules that cleared a pre-written test. Every model is walk-forward validated. Every accuracy claim is shown alongside its sample size, so you can judge it yourself.',
    businessOutcomes: [
      'Move-size forecasts outperformed every competing model tested, winning 6 of 6 head-to-head comparisons',
      '35 of 36 loss limits held at exactly the claimed frequency, verified with simultaneous-testing corrections',
      'Architecturally safe by design: an automated test locks the permitted API endpoints so the app can only read, never act',
      'Research integrity enforced end-to-end: every hypothesis and its pass mark are committed before the data is touched',
    ],
    architectureNodes: [
      { name: 'Sources', desc: 'Alpaca market data and news, the Binance account and public prices. Every connection is a read.' },
      { name: 'Worker', desc: 'Hourly sync, data-quality checks, then each model in order (APScheduler)' },
      { name: 'PostgreSQL + TimescaleDB', desc: 'Raw bars and news are append-only; models write to their own tables' },
      { name: 'FastAPI', desc: 'REST endpoints over stored results, and a WebSocket for live prices' },
      { name: 'React app', desc: 'TanStack Query, with API types generated from the backend\u2019s OpenAPI schema' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "Explains every move", label: "why a holding went up or down, and how far it could go next" },
      { value: "Tested on unseen days", label: "models are checked on prices they were not trained on" },
    ],
    workflow: {
      inputs: [
        { label: "Market data", note: "Prices and news for Bitcoin, gold and US stocks" },
        { label: "Your account", note: "A read-only Binance connection" },
      ],
      steps: [
        { label: "Check and store", note: "Hourly sync with data-quality checks" },
        { label: "Models", note: "Move size, risk, sentiment and a price range" },
        { label: "Rules", note: "Suggestions only from rules that passed a test written in advance" },
      ],
      outputs: [
        { label: "Answers", note: "Why it moved, whether the price is high or low, how far it could go, how risky the mix is" },
        { label: "What to do", note: "Spare cash split into a ladder of prices" },
      ],
    },
    bullets: [
      'Engineered a full-stack portfolio analyst (FastAPI, PostgreSQL + TimescaleDB, React 19, TypeScript) that connects to a Binance account and delivers actionable insights in real time, with API access enforced at the test level.',
      'Deployed four validated models per market (hidden Markov model for regime detection, 10,000-path Monte Carlo simulation for the price range ahead, HAR regression for daily move-size forecasting, and coverage-tested loss limits), each proved walk-forward on unseen days.',
      'Applied pre-registered research discipline: every hypothesis and its pass mark were committed before the data was touched, ensuring that every result that reached the product is a result that can be trusted.',
      'Fine-tuned FinBERT on 1,800 labelled headlines, lifting sentiment accuracy from 52% (general model) to 61% on 700 held-out headlines, with the measured score displayed on every news card.',
      'Directed and built a 32-second Remotion film featuring a 3D coin, animated mark, phone mock-up, and the live app interface, with all sound effects generated programmatically in code.',
    ],
    tags: ['FastAPI', 'PostgreSQL', 'TimescaleDB', 'React 19', 'TypeScript', 'PyTorch', 'scikit-learn', 'Docker', 'Remotion'],
    process: [
      {
        decision: 'Why does the app forecast move size rather than direction?',
        reasoning:
          'Move-size forecasting is where the evidence is strongest. Seven direction-prediction approaches (RSI, moving averages, support and resistance, funding rates, gradient-boosted trees, logistic regression, and an LSTM) were each stress-tested with a planted signal first to prove the method could detect a real pattern. None cleared their pre-set bar. Move-size models won 6 of 6 comparisons, so that is what ships.',
      },
      {
        decision: 'Why commit the pass mark before running each test?',
        reasoning:
          'Pre-registration is the only discipline that stops a market result from meaning nothing. With enough indicators and parameter choices, in-sample fitting always finds something that looks good. Locking the question and the threshold first, and never re-running a failure with adjusted settings, makes each result genuinely informative.',
      },
      {
        decision: 'Why use filtered probabilities and strict walk-forward validation?',
        reasoning:
          'Every figure shown for a historical day uses only the data available up to that day. Smoothed states look tidier but borrow from the future; a shuffled train/test split leaks tomorrow into yesterday. Strict walk-forward validation (refit on the past, judged on the days that follow) is the standard that makes any claim on live data credible, and each model has an automated test that proves it holds.',
      },
      {
        decision: 'Why build the film from the app\u2019s own components instead of screen recordings?',
        reasoning:
          'The live app displays a real account on every page, so recording it was never an option. Instead, the film\u2019s data panels are the app\u2019s own React components rebuilt for Remotion, fed from recorded market data and an example portfolio computed by the app\u2019s own back end, keeping every figure in the film technically accurate.',
      },
    ],
    parts: [
      { title: 'Live account intelligence', text: 'Holdings pulled from Binance in real time, a plan of target shares, and spare cash precisely laddered into buy prices derived from the current market.' },
      { title: 'Four validated models per market', text: 'Regime detection (hidden Markov model), price range ahead (10,000-path Monte Carlo), daily move-size forecast (HAR regression), and coverage-tested loss limits: every one proved on unseen days.' },
      { title: 'Pre-registered research', text: 'Every hypothesis and its pass mark committed before the data is touched. The research log is public, results are reproducible, and only what passed ships.' },
      { title: 'Sentiment with measured accuracy', text: 'Headlines scored by a fine-tuned FinBERT that lifted accuracy from 52% to 61%. The measured score sits beside every result so you can judge its weight yourself.' },
      { title: 'The film', text: 'A 32-second Remotion film with code-generated sound: a 3D coin becomes the logo, then each question the app answers flows into the next.' },
    ],
  },
  {
    id: 'orion',
    slug: 'orion',
    type: 'Full-Stack SaaS & AI Workflows',
    category: 'AI Expense SaaS & Policy Workflows',
    role: 'Tech Lead & Backend Architect',
    team: '4-person team',
    isTeam: true,
    badge: 'RANKED 24TH',
    highlight: 'Ranked 24th of 100+ teams, UMHackathon 2026',
    rank: { event: 'UMHackathon 2026', result: 'Ranked 24th' },
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    coverImage: '/media/orion/02-employee-dashboard.jpg',
    coverFit: 'cover',
    coverPosition: 'top',
    heroImage: '/media/orion/02-employee-dashboard.jpg',
    screenCategories: [
      {
        name: 'Employee',
        screens: [
          { src: '/media/orion/02-employee-dashboard.jpg', caption: 'Employee dashboard: live claim progress, budget and an AI-flagged duplicate warning' },
          { src: '/media/orion/03-new-claim.jpg', caption: 'New claim written in plain language, parsed and categorized by the agents' },
          { src: '/media/orion/08-claim-history.jpg', caption: 'Claim history with auto-approve, escalate and reject outcomes' },
        ],
      },
      {
        name: 'Manager & Finance',
        screens: [
          { src: '/media/orion/07-manager-approvals.jpg', caption: 'Manager view: pending approvals, team velocity and category outliers' },
          { src: '/media/orion/06-finance-control.jpg', caption: 'Finance control: audit coverage, duplicates caught and the policy engine' },
          { src: '/media/orion/05-audit-trail.jpg', caption: 'Audit trail with duplicate detection, escalation and ledger verification' },
        ],
      },
      {
        name: 'Entry',
        screens: [
          { src: '/media/orion/01-splash.jpg', caption: 'Orion intelligent workflow engine' },
          { src: '/media/orion/09-role-select.jpg', caption: 'Sign in as employee, manager or finance' },
        ],
      },
    ],
    synopsis:
      'An expense claim platform where AI agents read receipts, check them against company policy and flag duplicates.',
    overview:
      'Orion transforms corporate expense reconciliation by replacing slow manual receipt reviews with a 6-stage intelligent workflow. Built under 48-hour hackathon constraints and ranking 24th out of 100+ teams, it automatically checks receipts against company policy, detects duplicate submissions, and produces audit-ready financial ledgers.',
    problem:
      'Finance teams lose countless hours cross-referencing messy receipt photos against complex company spending policies, frequently missing duplicate or fraudulent claims.',
    solution:
      'Engineered an automated 6-stage state machine that scans receipt images, verifies merchant legitimacy, flags duplicate submissions via fuzzy matching, and updates transaction ledgers with full audit trails.',
    businessOutcomes: [
      'Ranked 24th out of 100+ competing teams at UM Hackathon 2026',
      'Automated duplicate detection stopping accidental double-reimbursements',
      'Audit-ready structured JSON ledgers for effortless accounting exports',
      '85% code coverage across unit and integration tests, with nightly regressions against production LLM APIs',
    ],
    architectureNodes: [
      { name: 'Intake Node', desc: 'Receipt parsing & prompt-injection sanitization' },
      { name: 'Policy Engine', desc: 'Deterministic policy evaluation with rapidfuzz duplicate check' },
      { name: 'Validation Stage', desc: 'LangGraph multi-step verification graph' },
      { name: 'Rate Limiter', desc: 'Sliding-window memory rate limiting middleware' },
      { name: 'Ledger Node', desc: 'Immutable structured transaction ledger' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "Company expense claims", label: "from a receipt photo to approved, rejected or sent to a manager" },
      { value: "Six AI agents", label: "each handles one step, with fixed rules checked before AI reasoning" },
    ],
    workflow: {
      inputs: [
        { label: "A claim", note: "Receipt photo and details from the employee" },
        { label: "Company policy", note: "The spending rules a claim must meet" },
      ],
      steps: [
        { label: "Read the receipt", note: "Parsed and cleaned before anything else sees it" },
        { label: "Check the policy", note: "Fixed rules first, then AI reasoning for the grey areas" },
        { label: "Catch duplicates", note: "Fuzzy matching against earlier claims" },
      ],
      outputs: [
        { label: "A decision", note: "Approve, reject, or send to a manager" },
        { label: "The ledger", note: "Every step recorded for audit" },
      ],
    },
    bullets: [
      'Built a 6-stage autonomous LLM workflow using LangGraph and FastAPI to automate end-to-end expense claim processing, parsing natural language submissions to extract, validate, and auto-approve claims, reducing processing time by roughly 80%.',
      'Integrated LangSmith observability and type-safe Pydantic contracts, establishing real-time tracing, token cost monitoring, and execution state debugging across all agent stages.',
      'Engineered deterministic document parsing and policy engines (Python, rapidfuzz, pypdf) for duplicate claim detection via fuzzy string matching and persistent audit logging.',
      'Established a dual-tier CI/CD testing architecture in GitHub Actions: PR gates enforcing unit/integration tests at 85% code coverage, alongside nightly cron regression suites running live against production LLM APIs.',
    ],
    tags: ['React 19', 'FastAPI', 'LangGraph', 'LangSmith', 'Pydantic v2', 'GitHub Actions'],
    process: [
      {
        decision: 'Why fuzzy string matching for duplicate detection instead of exact match?',
        reasoning:
          "Receipt data is messy. The same merchant can come through as \"Starbucks Coffee,\" \"STARBUCKS #4521,\" or \"Starbucks Coff.\" depending on how it was scanned. Exact matching would miss all of those as duplicates. Fuzzy matching catches near-identical merchant names and amounts even when the formatting differs, which is what actually happens with real receipts.",
      },
      {
        decision: 'Why run nightly regression tests against production LLM APIs on top of the normal PR test gate?',
        reasoning:
          "LLM outputs aren't fully deterministic, and the model on the provider's end can change without any signal to us. A suite that only runs against mocked responses can pass every single time while real production behavior quietly drifts underneath it. Running a live regression suite overnight was the only way we'd actually catch that kind of drift before a user did.",
      },
      {
        decision: 'Why split expense processing into 6 discrete stages instead of one end-to-end LLM call?',
        reasoning:
          "A single prompt asking a model to 'process this expense claim' gives you no point to intervene if something looks wrong partway through. Breaking it into intake, intelligence, policy, validation, approval, and recording stages meant each one could be tested and audited on its own, and a claim that failed a policy check never made it to auto-approval.",
      },
    ],
    parts: [
      { title: '6-stage workflow', text: 'A LangGraph state machine: intake, intelligence, policy, validation, approval and recording. Each stage can be tested and audited on its own.' },
      { title: 'Policy and duplicates', text: 'A deterministic policy engine with rapidfuzz fuzzy matching catches duplicate receipts and over-limit claims.' },
      { title: 'Observability', text: 'LangSmith tracing, Pydantic v2 contracts and token-cost monitoring across every agent stage.' },
      { title: 'Two-tier CI', text: 'PR gates enforce 85% coverage, and nightly regression runs hit the live LLM APIs to catch silent drift.' },
    ],
  },
  {
    id: 'neuralvoid',
    image: '/screenshots/neuralvoid/summary.webp',
    slug: 'neuralvoid',
    type: 'Full-Stack Analytics Web App',
    category: 'Behavioral Analytics & Machine Learning SPA',
    role: 'Full-Stack & ML Engineer',
    badge: 'RESEARCH BUILD',
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    coverImage: '/screenshots/neuralvoid/summary-detail.webp',
    coverFit: 'cover',
    coverPosition: 'top',
    heroImage: '/screenshots/neuralvoid/summary.webp',
    screenCategories: [
      {
        name: 'Results',
        screens: [
          { src: '/screenshots/neuralvoid/summary.webp', caption: 'Summary: the answer in one sentence, then a habit level in words' },
          { src: '/screenshots/neuralvoid/summary-detail.webp', caption: 'What the hours add up to, and the three things that stand out' },
          { src: '/screenshots/neuralvoid/when.webp', caption: 'When you watch: the week, hour by hour' },
          { src: '/screenshots/neuralvoid/plan.webp', caption: 'Your plan: pick one change and see the hours it gives back' },
        ],
      },
      {
        name: 'Getting started',
        screens: [
          { src: '/screenshots/neuralvoid/welcome.webp', caption: 'Welcome: what you get, and how to find the file' },
          { src: '/screenshots/neuralvoid/add-file.webp', caption: 'Add your watch history: it confirms what it found before starting' },
          { src: '/screenshots/neuralvoid/reading.webp', caption: 'Reading your history, step by step, in plain words' },
        ],
      },
    ],
    synopsis:
      'Upload your watch history and see whether your screen habits look compulsive, with a short report and one change to try.',
    overview:
      'NeuralVoid provides clinicians and end users with objective behavioral analytics. It transforms raw app interaction logs into session velocity, streak entropy, and binge probability metrics via a 25-feature machine learning ensemble (~96% accuracy), visualized through a responsive React dashboard.',
    problem:
      'Digital habits, screen fatigue, and compulsive app usage lack quantitative objective metrics, leaving clinicians to rely on inaccurate subjective self-reporting.',
    solution:
      'Engineered an end-to-end behavioral analytics web app that processes user session data, calculates 25 quantitative engagement features, and outputs automated clinical narrative summaries.',
    businessOutcomes: [
      '96% classification accuracy identifying compulsive behavioral patterns',
      'Automated narrative report generation saving clinicians hours of manual analysis',
      'Real-time interactive dashboard visualizing session velocity and heatmaps',
      'Production-ready API gateway ready to integrate with existing healthcare software',
    ],
    architectureNodes: [
      { name: 'Event Ingestion', desc: 'Raw session timestamp and interaction stream' },
      { name: 'Feature Pipeline', desc: '25 engineered behavioral features (velocity, streak, entropy)' },
      { name: 'ML Classifier', desc: 'Soft-voting ensemble: XGBoost, Random Forest, Logistic Regression (~96% accuracy)' },
      { name: 'FastAPI Gateway', desc: 'Async endpoints with clinical narrative generator' },
      { name: 'React SPA', desc: 'Hosted on Vercel with Railway API gateway' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "Made from your history", label: "session length, late nights and how often you switch apps" },
      { value: "A report in plain words", label: "your habit level, what stands out and what to change" },
    ],
    workflow: {
      inputs: [
        { label: "Watch history", note: "An exported file of your app usage" },
      ],
      steps: [
        { label: "Read the history", note: "Session lengths, late-night use, how often you switch apps" },
        { label: "Score the habit", note: "25 measures into a classifier, explained in words" },
        { label: "Write the report", note: "A short summary a clinician or you can read" },
      ],
      outputs: [
        { label: "The report", note: "Habit level, what stands out, what to change" },
        { label: "The dashboard", note: "When you watch, hour by hour, and the hours a change would give back" },
      ],
    },
    bullets: [
      'Engineered a 25-feature machine learning pipeline calculating session velocity, streak metrics, and binge probability feeding an ensemble model with ~96% classification accuracy.',
      'Integrated automated clinical report synthesis served through a high-throughput FastAPI backend.',
      'Built a responsive web application deployed on Vercel with a Railway API gateway.',
    ],
    tags: ['React', 'Node.js', 'FastAPI', 'scikit-learn', 'XGBoost', 'Railway', 'Vercel'],
    process: [
      {
        decision: 'Why a soft-voting ensemble (XGBoost + Random Forest + Logistic Regression) instead of a single model?',
        reasoning:
          "Each of these tends to make different kinds of mistakes: XGBoost can overfit to noise, a single Random Forest can be unstable on a smaller dataset, and logistic regression is too simple on its own for behavior that isn't linearly separable. Averaging their votes smooths out any one model's blind spots, which mattered more here than squeezing out marginal accuracy from one more complex model on a dataset this size.",
      },
      {
        decision: 'Why 25 hand-engineered features instead of feeding raw session logs into a deep learning model?',
        reasoning:
          "The dataset wasn't large enough to train a deep model without overfitting, and just as importantly, the output needed to make sense to a clinician reading the report, \"late-night usage ratio\" and \"rapid app-switch rate\" are things a person can reason about and question, a learned embedding isn't. Hand-engineered features traded away some theoretical ceiling on accuracy for something interpretable enough to actually be useful in a clinical narrative.",
      },
    ],
    parts: [
      { title: '25-feature pipeline', text: 'Session velocity, streak entropy, late-night ratio, rapid app-switch rate and more, all explainable to a clinician.' },
      { title: 'Ensemble classifier', text: 'Soft-voting XGBoost, Random Forest and Logistic Regression at about 96% accuracy.' },
      { title: 'Clinical narrative', text: 'An automatically generated diagnostic report served by an async FastAPI backend.' },
      { title: 'Deployed', text: 'A React app on Vercel talking to a Railway API gateway.' },
    ],
  },
  {
    id: 'legal-rag',
    slug: 'legal-rag',
    type: 'Hybrid Search & Retrieval System',
    category: 'Hybrid Document Search & Retrieval',
    role: 'ML & Search Engineer',
    badge: 'BENCHMARK BUILD',
    highlight: 'Model published on Hugging Face',
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    concept: true,
    coverImage: '/screenshots/legal-rag/cover.webp',
    coverArt: 'rag',
    coverPosition: 'top',
    heroImage: '/screenshots/concepts/legal-rag-search.webp',
    screenCategories: [
      {
        name: 'Concept',
        screens: [
          { src: '/screenshots/concepts/legal-rag-search.webp', caption: 'Hybrid search: keyword and vector scores side by side, then reranked' },
          { src: '/screenshots/concepts/legal-rag-answer.webp', caption: 'Cited answer: tied to exact articles, with the confidence gate visible' },
        ],
      },
    ],
    synopsis:
      'Ask a question about Indonesian labour law and get an answer that points to the exact article, or a clear fallback when the system is not sure.',
    overview:
      'Built for legal and HR teams who need to check where an answer comes from. Combines parent-child document chunking, hybrid search (keyword BM25 + dense vector FAISS), and cross-encoder neural reranking to point to the exact article.',
    problem:
      'Generic AI models and search engines frequently hallucinate legal clauses and penalty amounts, exposing enterprises to severe regulatory and compliance penalties.',
    solution:
      'Engineered a Parent-Child Hybrid RAG pipeline combining keyword search and semantic vector retrieval with cross-encoder verification, citing exact statutory articles and falling back to live search if confidence is low.',
    businessOutcomes: [
      'Zero hallucination risk with strict statutory article citations and confidence gates',
      '0.92+ reranked retrieval accuracy outperforming standard search engines',
      'Sub-second query responses across hundreds of complex statutory regulations',
      'Open-weights model published for reproducible enterprise legal research',
    ],
    architectureNodes: [
      { name: 'Legal Query', desc: 'Input with HyDE hypothetical statutory excerpt generation' },
      { name: 'Dual Retriever', desc: 'Parent-Child BM25 (0.4) + FAISS dense vectors (0.6)' },
      { name: 'Reranker Gate', desc: 'Cross-Encoder reranker with 0.3 confidence threshold' },
      { name: 'Synthesis Layer', desc: 'Verifiable statutory citation generator with exact article references' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "Indonesian labour law", label: "ask in plain language and get the exact article" },
      { value: "Searches two ways", label: "by keyword and by meaning, then a second model picks the best match" },
    ],
    workflow: {
      inputs: [
        { label: "A question", note: "About Indonesian labour law, in plain language" },
      ],
      steps: [
        { label: "Search two ways", note: "Keywords and meaning, combined" },
        { label: "Rerank", note: "A second model reads the best matches closely" },
        { label: "Confidence check", note: "Below 0.3 the system says so and searches the web" },
      ],
      outputs: [
        { label: "A cited answer", note: "With the exact article and its text" },
        { label: "A web fallback", note: "When confidence is low, clearly marked" },
      ],
    },
    bullets: [
      'Built a Parent-Child Hybrid Ensemble RAG pipeline combining sparse BM25 (0.4) and dense FAISS vector search (0.6) with HyDE hypothesis generation and Cross-Encoder reranking.',
      'Fine-tuned model weights on domain dataset with W&B experiment tracking across multiple hyperparameter sweeps.',
      'Published open-weights model to Hugging Face Hub; added DuckDuckGo live web search fallback when reranker confidence drops below 0.3 threshold.',
    ],
    tags: ['LangChain', 'FAISS', 'BM25', 'FastAPI', 'Python', 'Weights & Biases'],
    parts: [
      { title: 'Hybrid retrieval', text: 'Parent-child chunks searched with BM25 (0.4) and FAISS dense vectors (0.6), with HyDE query expansion.' },
      { title: 'Reranking and gate', text: 'A cross-encoder reranks candidates. Below a 0.3 confidence threshold it falls back to live web search.' },
      { title: 'Fine-tuning', text: 'Llama-3-8B fine-tuned on a domain dataset with Weights & Biases tracking, published to Hugging Face.' },
    ],
    colabUrls: [
      { label: 'RAG Notebook', url: 'https://colab.research.google.com/drive/1wzslBMXBo9QL4-ToEDmWl3amLrcVWpRP?usp=sharing' },
      { label: 'Fine-Tuning Notebook', url: 'https://colab.research.google.com/drive/1xwqQl8i3gc5g4ZgAf-uv6q94mst3U6uK?usp=sharing' },
    ],
    hfUrl: 'https://huggingface.co/HuangYiYang/Llama-3-8B-Indonesian-Legal',
    wandbUrl: 'https://wandb.ai/kyzo/legal-llm-finetune',
  },
  {
    id: 'dpickleball',
    slug: 'dpickleball',
    type: 'Reinforcement Learning Agent',
    category: 'Self-Play RL for a Pickleball Game',
    role: 'Led development',
    team: 'Team of three',
    isTeam: true,
    badge: 'RL BUILD',
    highlight: '3rd place, AI category, DPickleball AI Tournament',
    rank: { event: 'DPickleball AI Tournament', result: '3rd place' },
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    coverImage: '/screenshots/dpickleball/cover.webp',
    coverArt: 'court',
    coverPosition: 'center',
    heroImage: '/screenshots/dpickleball/cover.webp',
    synopsis: 'An agent that learns to play pickleball from pixels, using one policy for both sides of the court.',
    overview:
      'The agent sees the game as a small grayscale image, remembers the last few moments with an LSTM, and trains by playing against older copies of itself.',
    problem: 'Training one agent for the left side and another for the right doubles the work, and agents that only practise against one opponent get stuck.',
    solution: 'Flip the right-hand view so both sides look the same, train a single policy, and pick opponents from a growing league of past versions.',
    businessOutcomes: [
      '3rd place in the AI category of the tournament',
      'One policy plays both sides, so training cost is not doubled',
      'Trained weights published to the Hugging Face Hub',
    ],
    architectureNodes: [
      { name: 'Unity game', desc: 'The pickleball environment, built with Unity ML-Agents' },
      { name: 'Mirror view', desc: 'Right-side frames are flipped and actions swapped so both sides look alike' },
      { name: 'CNN + LSTM policy', desc: 'Three conv layers and a 256-unit LSTM read the ball and opponent from pixels' },
      { name: 'PPO training', desc: 'RecurrentPPO from Stable-Baselines3 with a 1024-step horizon' },
      { name: 'League self-play', desc: 'Opponents are sampled from past versions of the agent' },
      { name: 'Deploy', desc: 'Weights pushed to the Hugging Face Hub' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "Learns from pixels", label: "it sees the court as a small grayscale image" },
      { value: "Plays both sides", label: "one policy, trained against older versions of itself" },
    ],
    workflow: {
      inputs: [
        { label: "The court", note: "Small grayscale frames from the game" },
        { label: "Opponents", note: "Older versions of the agent" },
      ],
      steps: [
        { label: "Mirror", note: "The right-hand view is flipped, so both sides look the same" },
        { label: "Decide", note: "Vision plus a short memory picks the next move" },
        { label: "Learn", note: "Points won become reward, and PPO updates the policy" },
      ],
      outputs: [
        { label: "A match-ready player", note: "Plays either side" },
        { label: "Published weights", note: "Shared on Hugging Face" },
      ],
      loop: "Versions that get beaten join the league it trains against.",
    },
    parts: [
      { title: 'Mirror trick', text: 'Flip the right-hand view and swap left and right actions, so one network learns both sides.' },
      { title: 'Memory', text: 'An LSTM tracks where the ball is heading across a 1024-step window.' },
      { title: 'League self-play', text: 'The agent keeps playing older versions of itself so it does not overfit to one opponent.' },
      { title: 'Settings', text: 'Discount 0.995, learning rate 0.0001, batch size 256, 10 epochs per rollout.' },
    ],
    tags: ['Python', 'PyTorch', 'Stable-Baselines3', 'Unity ML-Agents', 'Hugging Face'],
  },
  {
    id: 'gold-forecast',
    slug: 'gold-forecast',
    type: 'Time-Series Research',
    category: 'ARIMA vs XGBoost vs LSTM',
    role: 'ML engineer',
    badge: 'RESEARCH BUILD',
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    coverImage: '/screenshots/gold/cover.webp',
    coverArt: 'gold',
    coverPosition: 'center',
    heroImage: '/screenshots/gold/cover.webp',
    screenCategories: [
      {
        name: 'Results',
        screens: [
          { src: '/screenshots/gold/cover.webp', caption: 'Predictions against the real price on the held-out test period' },
          { src: '/screenshots/gold/metrics.webp', caption: 'Four models side by side on the same test days' },
          { src: '/screenshots/gold/price.webp', caption: 'Gold price history used for training and testing' },
          { src: '/screenshots/gold/features.webp', caption: 'What the XGBoost model paid attention to' },
        ],
      },
    ],
    synopsis: 'Do fancy models predict tomorrow’s gold price better than a simple guess? I tested it, and the answer was no.',
    overview:
      'Four models forecast the next trading day’s gold price on the same unseen period: a naive guess, ARIMA, XGBoost and an LSTM. A statistical test checks whether any of them really beats the naive guess.',
    problem: 'Papers disagree on whether deep learning beats simple methods on financial prices.',
    solution: 'Compare all four models fairly, on the same chronological split, and test the gaps for significance.',
    businessOutcomes: [
      'No model beat the naive guess with statistical significance (all p-values above 0.05)',
      'The simple guess is as accurate as the alternatives at almost zero cost',
      'Full pipeline, unit tests and a report, all reproducible',
    ],
    architectureNodes: [
      { name: 'Download', desc: 'Daily gold futures prices from Yahoo Finance' },
      { name: 'Split', desc: 'Time-ordered 80% train, 10% validation, 10% test' },
      { name: 'Explore', desc: 'Returns, volatility, seasonality and autocorrelation' },
      { name: 'Train', desc: 'Naive, ARIMA, XGBoost and LSTM (PyTorch)' },
      { name: 'Evaluate', desc: 'RMSE, MAE, MAPE, direction accuracy and the Diebold-Mariano test' },
      { name: 'Choose', desc: 'Pick on validation, report once on test' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "Four models compared", label: "a plain guess, ARIMA, XGBoost and an LSTM on the same days" },
      { value: "A fair final test", label: "a significance test decides if any model beats the plain guess" },
    ],
    workflow: {
      inputs: [
        { label: "Gold prices", note: "Daily gold futures from Yahoo Finance" },
      ],
      steps: [
        { label: "Split by time", note: "Train, validate and test, always in order" },
        { label: "Train four models", note: "A plain guess, ARIMA, XGBoost and an LSTM" },
        { label: "Test the gap", note: "A significance test on every difference" },
      ],
      outputs: [
        { label: "A forecast", note: "The next trading day" },
        { label: "A verdict", note: "Whether any model is really better" },
      ],
    },
    parts: [
      { title: 'Fair comparison', text: 'All models predict the same days, and the model is chosen on validation data only.' },
      { title: 'Honest result', text: 'The LSTM only learned the average upward drift. It called every test day "up".' },
      { title: 'Reproducible', text: 'A tested Python package, a notebook, an English guide and a report in Indonesian.' },
    ],
    tags: ['Python', 'PyTorch', 'XGBoost', 'statsmodels', 'scikit-learn', 'pytest'],
  },
  {
    id: 'movie-recommender',
    slug: 'movie-recommender',
    type: 'Recommendation System',
    category: 'Content-Based and Collaborative Filtering',
    role: 'ML engineer',
    badge: 'ML BUILD',
    posterAccent: 'from-white/[0.08] to-black/30',
    hasRealUI: true,
    coverImage: '/screenshots/movie/cover.webp',
    coverArt: 'movie',
    coverPosition: 'center',
    heroImage: '/screenshots/movie/cover.webp',
    screenCategories: [
      {
        name: 'Results',
        screens: [
          { src: '/screenshots/movie/cover.webp', caption: 'Ranking quality of every model on the same test users' },
          { src: '/screenshots/movie/learning.webp', caption: 'The neural model learning over training rounds' },
          { src: '/screenshots/movie/similarity.webp', caption: 'How similar movies are to each other by genre and tags' },
          { src: '/screenshots/movie/longtail.webp', caption: 'A few movies get most ratings: the long tail' },
        ],
      },
    ],
    synopsis: 'Three ways to suggest movies, compared fairly on the same held-out ratings.',
    overview:
      'A recommender built on MovieLens. A content model suggests similar movies, SVD predicts ratings, and a neural model (NeuMF) ranks the top picks per user.',
    problem: 'Low rating error does not mean good recommendations, and many projects compare models on different data.',
    solution: 'Evaluate every model on the same users, the same candidate movies and the same top-10 metrics, with a popularity baseline.',
    businessOutcomes: [
      'The neural model beat the popularity baseline by 31.5% on NDCG@10 and 58.2% on Recall@10',
      'SVD had the lowest rating error: 0.841 against 1.028 for a plain average',
      'The content model gave the most varied picks and handles brand-new movies',
    ],
    architectureNodes: [
      { name: 'Download', desc: 'MovieLens ratings, tags and genres' },
      { name: 'Clean and explore', desc: '13 charts: ratings, genres, sparsity, long tail' },
      { name: 'Features', desc: 'TF-IDF over genres and tags for the content model' },
      { name: 'Train', desc: 'Content model, SVD with grid search, and NeuMF in PyTorch' },
      { name: 'Evaluate', desc: 'Top-10 precision, recall, NDCG and coverage, plus RMSE' },
      { name: 'Run', desc: 'One command: python -m src.pipeline' },
    ],
    // What it is for, then what makes it special
    points: [
      { value: "Three ways to suggest", label: "similar movies, predicted ratings and a ranked top 10" },
      { value: "31.5% better ranking", label: "than simply showing the most popular movies" },
    ],
    workflow: {
      inputs: [
        { label: "Ratings and tags", note: "MovieLens data" },
        { label: "A user", note: "Their rating history" },
      ],
      steps: [
        { label: "Similar movies", note: "A content model on genres and tags" },
        { label: "Rating guess", note: "SVD predicts how a user would rate" },
        { label: "Top picks", note: "A neural model ranks what to show" },
      ],
      outputs: [
        { label: "Top 10 picks", note: "Ranked per user" },
        { label: "Predicted ratings", note: "How much a user would like a movie" },
      ],
    },
    parts: [
      { title: 'Three models', text: 'Content-based, SVD and NeuMF, each good at something different.' },
      { title: 'Fair test', text: 'Seen movies are hidden and every model ranks the same 3,643 candidates.' },
      { title: 'Clean code', text: '36 passing tests, a command-line pipeline and a notebook.' },
    ],
    tags: ['Python', 'PyTorch', 'scikit-learn', 'Surprise', 'pandas', 'pytest'],
  },
];

export const PROJECTS_DATA = PROJECT_LIST.map((p) => ({ ...p, ...DETAILS.find((d) => d.id === p.id) }));
