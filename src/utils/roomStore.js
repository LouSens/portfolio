import { useSyncExternalStore } from 'react';

/* Which part of the page is in front of you, and the ground it stands on. The stage and the calm sections publish it,
   the menu reads it. */
let active = 'hero';
const listeners = new Set();

export const setActiveRoom = (id) => {
  if (id === active) return;
  active = id;
  listeners.forEach((l) => l());
};

const subscribe = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export const useActiveRoom = () => useSyncExternalStore(subscribe, () => active, () => 'hero');

/* The menu bar stands on the same ground as the scene below it */
let ground = '';
export const setGround = (color, dark) => {
  if (color === ground) return;
  ground = color;
  const bar = document.querySelector('.nav');
  if (!bar) return;
  bar.style.setProperty('--ground', color);
  bar.classList.toggle('dark', dark);
};

export const NAV_SECTIONS = [
  { id: 'work', label: 'Projects', rooms: ['work', 'more'] },
  { id: 'stack', label: 'Tools', rooms: ['stack', 'github'] },
  { id: 'about', label: 'About', rooms: ['about'] },
  { id: 'awards', label: 'Awards', rooms: ['awards'] },
];
