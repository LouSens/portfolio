import React, { useState } from 'react';

/* KerjaCerdas's score with its real weights and proof levels. The candidate is an example, and the text says so. */
const PROOF = [['Claimed', 0.3], ['Quiz passed', 0.85], ['HR confirmed', 1]];
const SKILLS = ['Excel', 'Customer service', 'Administration'];

export default function ProofScore() {
  const [level, setLevel] = useState([0, 0, 0]);
  const proven = level.reduce((a, l) => a + PROOF[l][1], 0) / 3;
  const rows = [['Fit with the job', 35, 0.8], ['Proven skills', 40, proven], ['Experience', 15, 0.9], ['Education', 10, 1]];
  const total = rows.reduce((a, [, w, v]) => a + w * v, 0);
  return (
    <div className="score">
      <div>
        <p>The same person with the same CV. Change how each skill is proven and watch the score.</p>
        {SKILLS.map((s, i) => (
          <fieldset key={s}><legend>{s}</legend><div className="pick">
            {PROOF.map(([name], l) => <label key={name}><input type="radio" name={s} checked={level[i] === l} onChange={() => setLevel(level.map((v, k) => (k === i ? l : v)))} /><span>{name}</span></label>)}
          </div></fieldset>
        ))}
      </div>
      <div>
        <p className="score-total" aria-live="polite">{Math.round(total)}<span> of 100</span></p>
        <ul>{rows.map(([name, w, v]) => <li key={name}><span>{name}</span><span>{Math.round(w * v)} of {w}</span><i style={{ width: `${w * 2.5}%` }}><b style={{ transform: `scaleX(${v})` }} /></i></li>)}</ul>
        <p className="small-print">Example person. The weights and proof levels are the ones the engine uses.</p>
      </div>
    </div>
  );
}
