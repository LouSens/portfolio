import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ICON_DATA } from './ui/techIcons';
import { TECH_STACK } from '../data/portfolioData';

// Each group has one colour, in two strengths so neighbours differ
const COLORS = [['#F4BB9D', '#EC8A5E'], ['#C4DCE6', '#7DB3C9'], ['#BFDFC9', '#76BE95'], ['#F6E2AE', '#E6B84C'], ['#D8D0EE', '#AE9BDD']];
// Some stickers are cut to a shape, the rest are plain labels
const SHAPES = {
  Python: 'seal', Wireshark: 'square', React: 'flower', Blender: 'seal', Docker: 'seal', Cloudera: 'round', eNSP: 'square', Figma: 'flower', Weka: 'round',
};
// The order they were stuck on: shapes and labels, long and short, mixed so the lid fills evenly
const FIRST = [
  'Python', 'TypeScript', 'Wireshark', 'PostgreSQL', 'React', 'Apache Spark', 'Docker', 'SQL', 'LangGraph', 'Hugging Face', 'Blender', 'Next.js',
  'Cloudera', 'GitHub Actions', 'Figma', 'PyTorch', 'eNSP', 'scikit-learn', 'FastAPI', 'Google Cloud', 'Replit', 'Weka', 'Hadoop MapReduce', 'C++', 'Apache Pig',
];
// A phone shows fewer highlights, so the laptop fits on one screen; its groups still hold them all
const WIDE = '(min-width: 700px)';
const WIDE_ONLY = ['Hugging Face', 'Next.js', 'GitHub Actions', 'scikit-learn', 'Google Cloud', 'Replit', 'Hadoop MapReduce', 'C++', 'Apache Pig', 'SQL'];
const VIEWS = ['Highlights', ...TECH_STACK.map((g) => g.name)];
const TILT = [-7, 4, 6, -3, 8, -5, 3, -8, 5, -2];
const TOOLS = Object.fromEntries(TECH_STACK.flatMap((g, group) => g.items.map((it) => [it.name, { ...it, group }])));

// A ring of n soft lobes between two radii
const ring = (n, inner, outer) => {
  const at = (k, r) => [32 + r * Math.cos((k * Math.PI) / n), 32 + r * Math.sin((k * Math.PI) / n)].map((v) => v.toFixed(1)).join(' ');
  let d = `M${at(0, (inner + outer) / 2)}`;
  for (let i = 0; i < n; i++) d += ` Q${at(i * 2 + 0.5, outer)} ${at(i * 2 + 1, (inner + outer) / 2)} Q${at(i * 2 + 1.5, inner)} ${at(i * 2 + 2, (inner + outer) / 2)}`;
  return `${d}Z`;
};
const CUTS = {
  seal: ring(12, 26, 32),
  flower: ring(6, 22, 35),
  round: 'M32 3a29 29 0 1 1 0 58a29 29 0 1 1 0-58Z',
  square: 'M18 4H46Q60 4 60 18V46Q60 60 46 60H18Q4 60 4 46V18Q4 4 18 4Z',
};

const where = (t) => {
  if (t.use) return `for ${t.use}`;
  const more = t.repos.length - 4;
  return more > 1 ? `in ${t.repos.slice(0, 4).join(', ')} and ${more} more` : `in ${t.repos.join(', ')}`;
};

/* Tools, as stickers on the lid of a laptop. The keyboard half below says where the chosen one was used. A mouse can
   peel a sticker off and it springs back; on a phone they stay put so the page scrolls. */
export default function Laptop() {
  const [tool, setTool] = useState(FIRST[0]);
  const [view, setView] = useState(VIEWS[0]);
  const [on, setOn] = useState(false);
  const [switched, setSwitched] = useState(false);
  const [mouse] = useState(() => window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  const lid = useRef(null);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const set = () => setWide(mq.matches);
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: '0px 0px -15% 0px' });
    io.observe(lid.current);
    return () => io.disconnect();
  }, []);
  const order = view === VIEWS[0] ? (wide ? FIRST : FIRST.filter((n) => !WIDE_ONLY.includes(n))) : TECH_STACK.find((g) => g.name === view).items.map((it) => it.name);
  const pick = (v) => {
    if (v === view) return;
    setSwitched(true);
    setView(v);
    setTool(v === VIEWS[0] ? FIRST[0] : TECH_STACK.find((g) => g.name === v).items[0].name);
  };

  return (
    <div className="wrap">
      <div className="head"><h2>Tools</h2></div>
      <div className="stk-groups" role="group" aria-label="Tool groups">
        {VIEWS.map((v, i) => (
          <button key={v} type="button" aria-pressed={view === v} style={{ '--fill': COLORS[i - 1]?.[1] }} onClick={() => pick(v)}>
            {view === v && <motion.i layoutId="stk-group" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />}
            <span className={i ? 'dot' : ''}>{v}</span>
          </button>
        ))}
      </div>
      <div className="laptop">
        <div className={`lid ${on ? 'on' : ''} ${switched ? '' : 'fresh'} ${order.length < 10 ? 'few' : view === VIEWS[0] ? '' : 'mid'}`} ref={lid}>
          <AnimatePresence mode="popLayout" initial={false}>
          {order.map((name, i) => {
            const tilt = TILT[name.length * 3 % TILT.length];
            const style = { '--d': `${i * 18}ms` };
            const t = TOOLS[name];
            const cut = SHAPES[name];
            style['--tilt'] = `${cut ? tilt : tilt / 2}deg`; // long labels turn less, or their ends would touch
            const icon = ICON_DATA[name.toLowerCase()];
            return (
              <motion.button
                key={name} type="button" drag={mouse} dragSnapToOrigin layout="position"
                initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.18 } }}
                transition={{ type: 'spring', stiffness: 260, damping: 28, opacity: { duration: 0.25 } }} whileDrag={{ zIndex: 5 }}
                className={`stk ${cut ? 'stk-cut' : 'stk-label'}`}
                style={{ ...style, '--fill': COLORS[t.group][name.length % 2] }}
                aria-pressed={tool === name} onClick={() => setTool(name)}
              >
                {cut && <svg className="stk-shape" viewBox="0 0 64 64" aria-hidden="true"><path d={CUTS[cut]} /></svg>}
                {icon && <svg className="stk-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>}
                <span>{name}</span>
              </motion.button>
            );
          })}
          </AnimatePresence>
        </div>
        <p className="base" aria-live="polite"><span><strong>{tool}</strong> {where(TOOLS[tool])}</span></p>
      </div>
    </div>
  );
}
