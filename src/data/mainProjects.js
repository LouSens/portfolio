import { PROJECTS_DATA } from './portfolioData';

/* The five main projects, in order, each with the screen that shows it best. */
const CARDS = [
  { id: 'radar', shot: '/screenshots/radar/home.webp' },
  { id: 'kerjacerdas', shot: '/screenshots/kerjacerdas-v2/landing.webp' },
  { id: 'adept', shot: '/screenshots/adept/cover.webp' },
  { id: 'orion', shot: '/media/orion/02-employee-dashboard.jpg' },
  { id: 'neuralvoid', shot: '/screenshots/neuralvoid/summary.webp' },
];

export const MAIN_PROJECTS = CARDS.map((c) => ({ ...c, project: PROJECTS_DATA.find((p) => p.id === c.id) })).filter((c) => c.project);
export const OTHER_PROJECTS = PROJECTS_DATA.filter((p) => !CARDS.some((c) => c.id === p.id));
