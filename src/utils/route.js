// The home page carries the highlights; each page below goes deeper on one part of it.
// Pages live behind the hash (#/projects), so they work on any static host without server rewrites
// and sit alongside the existing #project=<id> case study links.
export const HOME = 'home';

export const PAGES = [];

export const parseRoute = (hash = window.location.hash) => {
  const match = hash.match(/^#\/([a-z-]+)/);
  return match && PAGES.some((p) => p.route === match[1]) ? match[1] : HOME;
};

export const routeHash = (route) => (route === HOME ? '' : `#/${route}`);

export const routeUrl = (route) => window.location.pathname + window.location.search + routeHash(route);

// A section to land on once the next page has rendered (e.g. About, which only exists on the home page).
let pendingSection = null;
export const takePendingSection = () => {
  const id = pendingSection;
  pendingSection = null;
  return id;
};

// There is only the home page; these names scroll to their section on it.
const SECTION_OF = { projects: 'work', awards: 'awards', contact: 'inquire' };

export function navigate(route, section = null) {
  if (route !== HOME) {
    section = SECTION_OF[route] || section;
    route = HOME;
  }
  if (!window.location.hash.startsWith('#project=') && parseRoute() === route) {
    if (!section) return window.scrollTo({ top: 0, behavior: 'smooth' });
    // The lower sections load just after the first screen, so an early click waits for them
    const go = (tries) => {
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else if (tries) setTimeout(go, 150, tries - 1);
    };
    return go(20);
  }
  pendingSection = section;
  window.history.pushState(null, '', routeUrl(route));
  // pushState is silent; App listens for hashchange to pick the page.
  window.dispatchEvent(new Event('hashchange'));
}
