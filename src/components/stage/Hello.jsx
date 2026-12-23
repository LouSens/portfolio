import React from 'react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { glideToId } from '../../utils/scroll';
import ResumeButton from '../ResumeButton';

/* The first screen in words: who, what, and what he is looking for. index.html holds a copy that shows before the
   scripts are in, so keep the two the same. */
export default function Hello({ plain, ...rest }) {
  return (
    <div className={plain ? 'hello hello-plain' : 'hello'} {...rest}>
      <h1>{PERSONAL_INFO.name}</h1>
      <p className="lead">I build web apps and AI systems. AI student at Xiamen University Malaysia, open to internships and remote <span className="nb">part-time</span> work.</p>
      <div className="row">
        <a href="#work" className="btn" onClick={(e) => { e.preventDefault(); glideToId('work'); }}>See my projects</a>
        <ResumeButton />
      </div>
    </div>
  );
}
