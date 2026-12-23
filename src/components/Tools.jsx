import React, { useState } from 'react';
import { KIT, OTHER_TOOLS, TOOL_PROJECTS } from '../data/showcase';
import ToolIcon from './ToolIcon';

/* Point at a tool to see the projects that use it, or at a project to see its tools. A click keeps the choice. */
export default function Tools() {
  const [kept, setKept] = useState(null);
  const [near, setNear] = useState(null);
  const on = near || kept;
  const same = (a, b) => a?.tool === b?.tool && a?.project === b?.project;
  const all = KIT.flatMap((g) => g.tools);
  const toolOn = (t) => !!on && (on.tool ? on.tool === t.name : t.projects.includes(on.project));
  const projectOn = (id) => !!on && (on.project ? on.project === id : all.find((t) => t.name === on.tool).projects.includes(id));

  const point = (it) => ({
    type: 'button',
    'aria-pressed': !!kept && same(kept, it),
    onClick: () => setKept(kept && same(kept, it) ? null : it),
    onPointerEnter: (e) => e.pointerType === 'mouse' && setNear(it),
    onPointerLeave: () => setNear(null),
    onFocus: (e) => e.target.matches(':focus-visible') && setNear(it),
    onBlur: () => setNear(null),
  });
  const group = (g, n) => (
    <div key={g.name}>
      <h3>{g.name}</h3>
      <ul style={{ '--n': n }}>
        {g.tools.map((t) => (
          <li key={t.name}><button {...point({ tool: t.name })} className={on ? (toolOn(t) ? 'hit' : 'off') : undefined}><span><ToolIcon name={t.name} /></span>{t.name}</button></li>
        ))}
      </ul>
    </div>
  );
  const [languages, web, data, release] = KIT;

  return (
    <section id="tools" className="tools">
      <div className="wrap">
        <div className="head"><h2>Tools I use</h2><p>Pick a tool to see the projects I used it in, or pick a project to see its tools.</p></div>
        <div className="where">{TOOL_PROJECTS.map((p) => <button key={p.id} {...point({ project: p.id })} className={projectOn(p.id) ? 'hit' : undefined}>{p.title}</button>)}</div>
        <div className="kit">
          {group(languages, 5)}
          {group(web, 6)}
          <div className="w7">{group(data, 7)}{group(release, 4)}</div>
        </div>
        <p className="also">Also used: {OTHER_TOOLS.join(', ')}</p>
      </div>
    </section>
  );
}
