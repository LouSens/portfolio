import React, { useEffect, useState } from 'react';
import { EDUCATION } from '../data/portfolioData';
import { DEANS_LIST_PICTURES } from '../data/showcase';

const START = +new Date(2024, 8);
const END = +new Date(2028, 8);

export default function Education({ onPictures }) {
  const [done, setDone] = useState(0.5);
  useEffect(() => setDone(Math.min(1, (Date.now() - START) / (END - START))), []);
  return (
    <section id="education">
      <div className="wrap">
        <div className="head in"><h2>Education</h2></div>
        <div className="edu in">
          <div>
            <h3>{EDUCATION.school}</h3>
            <p>{EDUCATION.degree}</p>
            <div className="bar" aria-hidden="true"><i style={{ transform: `scaleX(${done.toFixed(3)})` }} /></div>
            <div className="yrs"><span>{EDUCATION.start}</span><span>{EDUCATION.expected}</span></div>
          </div>
          <div className="nums">
            <div><b>{EDUCATION.gpa}</b><span>GPA</span></div>
            <div><b>Top 16%</b><span>of my cohort</span></div>
            <div><b>3 semesters</b><span>on the <button type="button" className="link" onClick={() => onPictures(DEANS_LIST_PICTURES)}>Dean’s List</button></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
