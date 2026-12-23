import React, { useEffect, useRef } from 'react';
import { FEATURED } from '../data/showcase';
import { choose } from '../utils/videos';
import Shot from './Shot';

export default function ProjectDialog({ id, onClose }) {
  const box = useRef(null);
  const p = FEATURED.find((f) => f.id === id);
  useEffect(() => {
    box.current.showModal();
    choose();
    return () => setTimeout(choose);
  }, []);
  const out = { target: '_blank', rel: 'noopener' };
  return (
    <dialog ref={box} className="project" aria-label={p.title} onClose={onClose} onClick={(e) => e.target === box.current && box.current.close()}>
      <button type="button" className="x" aria-label="Close" onClick={() => box.current.close()} />
      <div className="dd" style={{ '--g': p.ground }}>
        <Shot id={p.id} title={p.title} sizes="(max-width: 1080px) 100vw, 1080px" own />
        <div className="d">
          <div>
            <h2>{p.title}</h2>
            <p>{p.line} {p.how}</p>
            <div className="act">
              {p.live && <a className="btn" href={p.live} {...out}>Open the app</a>}
              <a className={p.live ? 'btn pale' : 'btn'} href={p.code} {...out}>See the code</a>
              <a className="btn pale" href={`#project=${p.id}`}>Read the case study</a>
            </div>
          </div>
          <dl>
            {p.result && <><dt>Result</dt><dd>{p.result}</dd></>}
            <dt>My part</dt><dd>{p.part}</dd>
            <dt>When</dt><dd>{p.when}</dd>
            <dt>Made with</dt><dd>{p.tools.join(', ')}</dd>
          </dl>
        </div>
      </div>
    </dialog>
  );
}
