import React, { useState } from 'react';
import { ICON_DATA } from './ui/techIcons';
import { TECH_STACK, EARLIER_WORK, PROJECTS_DATA } from '../data/portfolioData';

// Each layer keeps one colour: the light face and the deeper card behind it
const TINTS = [['#F4BB9D', '#DD7142'], ['#C4DCE6', '#5E9BB5'], ['#BFDFC9', '#479A6E'], ['#D2CAE8', '#836DC0'], ['#F3DC9C', '#D39B22']];
// Tools without a brand mark get their short name as the glyph
const SHORT = {
  sql: 'SQL', 'c#': 'C#', powershell: 'PS', recharts: 'RC', remotion: 'RM', 'react three fiber': 'R3F', zustand: 'ZS', 'next-intl': 'i18n', alembic: 'ALB', seaborn: 'SNS', statsmodels: 'SM', xgboost: 'XGB',
  'stable-baselines3': 'SB3', nltk: 'NLTK', surprise: 'SUR', 'openai api': 'OAI', langsmith: 'LS', faiss: 'FAISS', unsloth: 'US', playwright: 'PW', mypy: 'mypy', 'vs code': 'VS',
};
const short = (name) => SHORT[name.toLowerCase()] ?? name.replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();

/* Tech stack: every tool is a pair of cards with its mark on the front one, coloured by layer. Press one to see where I
   used it. */
export default function ToolShelf() {
  const [layer, setLayer] = useState(0);
  const [tool, setTool] = useState(null);
  const group = TECH_STACK[layer];
  const shown = group.items.find((i) => i.name === tool);
  const [light, deep] = TINTS[layer % TINTS.length];
  return (
    <div className="wrap">
      <div className="head">
        <h2>Tools and technologies</h2>
        <p>Used across {PROJECTS_DATA.length + EARLIER_WORK.length} repositories, grouped by layer. Press a tool to see where.</p>
      </div>
      <div className="tabs" role="group" aria-label="Layers">
        {TECH_STACK.map((g, i) => (
          <button key={g.name} type="button" aria-pressed={i === layer} onClick={() => { setLayer(i); setTool(null); }}>{g.name}</button>
        ))}
      </div>
      <div className="tile shelf" style={{ '--light': light, '--deep': deep }}>
        <ul key={layer}>
          {group.items.map((it, i) => {
            const icon = ICON_DATA[it.name.toLowerCase()];
            const tag = short(it.name);
            return (
              <li key={it.name} style={{ '--d': `${Math.min(i, 14) * 22}ms` }}>
                <button type="button" className="tool" aria-pressed={tool === it.name} onClick={() => setTool(tool === it.name ? null : it.name)}>
                  <span className="tool-cards">
                    <span className="tool-face">
                      {icon ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg> : <b aria-hidden="true" style={{ fontSize: tag.length > 3 ? '0.8rem' : tag.length > 2 ? '0.98rem' : '1.25rem' }}>{tag}</b>}
                    </span>
                  </span>
                  <span className="tool-name">{it.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p aria-live="polite">
          {shown
            ? shown.repos.length ? <><strong>{shown.name}</strong> in {shown.repos.join(', ')}</> : <><strong>{shown.name}</strong>, not in a public repository yet</>
            : `${group.items.length} tools in ${group.name.toLowerCase().replace('llms', 'LLMs')}`}
        </p>
      </div>
    </div>
  );
}
