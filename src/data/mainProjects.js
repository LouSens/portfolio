import { PROJECTS_DATA } from './portfolioData';

/* The five projects shown as cards, in order. Each card's colour comes from the product itself; `peek` is the picture on
   the small card in the first screen, `shot` the large one in the pile. */
const CARDS = [
  { id: 'radar', color: '#C4DCE6', peek: '/screenshots/radar/home-phone-sm.webp', shot: '/screenshots/radar/home.webp' },
  { id: 'kerjacerdas', color: '#F4BB9D', peek: '/screenshots/kerjacerdas-v2/mobile-landing-sm.webp', shot: '/screenshots/kerjacerdas-v2/landing.webp' },
  { id: 'adept', color: '#BFDFC9', peek: '/screenshots/adept/app-mobile-sm.webp', shot: '/screenshots/adept/cover.webp' },
  { id: 'orion', color: '#EFD9A0', peek: '/media/orion/09-role-select.jpg', shot: '/media/orion/02-employee-dashboard.jpg' },
  { id: 'neuralvoid', color: '#D2CAE8', peek: '/screenshots/neuralvoid/welcome-sm.webp', peekAt: '8% 50%', shot: '/screenshots/neuralvoid/summary.webp' },
];

export const MAIN_PROJECTS = CARDS.map((c) => ({ ...c, project: PROJECTS_DATA.find((p) => p.id === c.id) })).filter((c) => c.project);
export const OTHER_PROJECTS = PROJECTS_DATA.filter((p) => !CARDS.some((c) => c.id === p.id));
