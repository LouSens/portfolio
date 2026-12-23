import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import { PROJECT_LIST } from './data/projectList';

const CaseStudy = lazy(() => import('./components/CaseStudy'));
const inAddress = () => {
  const id = window.location.hash.startsWith('#project=') && window.location.hash.slice(9).toLowerCase();
  return PROJECT_LIST.some((p) => p.id === id) ? id : null;
};
// Links to parts of the old page keep working
const OLD = { work: 'projects', more: 'projects', stack: 'tools', github: 'tools', about: 'education', inquire: 'contact' };

/* The address is the state: #project=<id> shows a case study, anything else shows the page. */
export default function App() {
  const [project, setProject] = useState(null);
  // True when the page is one step back in the history, so closing is the same as the back button
  const stepBack = useRef(false);

  useEffect(() => {
    const read = () => {
      const next = inAddress();
      if (next) stepBack.current = true;
      setProject(next);
    };
    setProject(inAddress());
    const old = OLD[window.location.hash.slice(1)];
    if (old) window.location.replace(`#${old}`);
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, []);

  useEffect(() => { document.documentElement.classList.toggle('locked', !!project); }, [project]);

  // Going on to the next project stays one step in the history
  const next = useCallback((id) => {
    window.history.replaceState(null, '', `#project=${id}`);
    setProject(id);
  }, []);
  const close = useCallback(() => {
    if (stepBack.current) {
      stepBack.current = false;
      window.history.back();
      return;
    }
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
    setProject(null);
  }, []);

  return (
    <div id="top">
      <div inert={project ? '' : undefined}>
        <Navbar />
        <Home covered={!!project} />
      </div>
      {project && <Suspense fallback={null}><CaseStudy key={project} id={project} onClose={close} onNext={next} /></Suspense>}
    </div>
  );
}
