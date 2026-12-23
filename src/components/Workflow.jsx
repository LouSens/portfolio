import React from 'react';

/* How a project works, as it runs: what goes in, the steps on it, what comes out. */
const Group = ({ name, items, steps }) => (
  <div className={`flow-col ${steps ? 'flow-steps' : ''}`}>
    <h3>{name}</h3>
    <ul>{items.map((n) => <li key={n.label}><strong>{n.label}</strong>{n.note && <span>{n.note}</span>}</li>)}</ul>
  </div>
);

export default function Workflow({ workflow: { inputs = [], steps = [], outputs = [], loop } }) {
  return (
    <>
      <div className="flow">
        <Group name="Goes in" items={inputs} />
        <Group name="Then" items={steps} steps />
        <Group name="Comes out" items={outputs} />
      </div>
      {loop && <p className="small flow-loop">{loop}</p>}
    </>
  );
}
