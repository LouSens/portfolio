import { glideTo, glideToId } from './scroll';

// There is only the home page. Case studies sit on top of it with their own address, #project=<id>.
export const HOME = 'home';
export const homeUrl = () => window.location.pathname + window.location.search;

// Older links to parts of the page keep working
const SECTION_OF = { projects: 'work', contact: 'inquire' };

/* Scroll to a part of the page. The lower parts load just after the first screen, so an early click waits for them. */
export function navigate(route, section = null) {
  const id = SECTION_OF[section || route] || section;
  if (!id) return glideTo(0);
  const go = (tries) => {
    if (!glideToId(id) && tries) setTimeout(go, 150, tries - 1);
  };
  return go(20);
}
