import { useSyncExternalStore } from 'react';

// Which part of the home page is in front of you. The 3D space and the light page both publish it; the navbar reads it.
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

// Navbar entries and the rooms that belong to each
export const NAV_SECTIONS = [
  { id: 'work', label: 'Projects', rooms: ['work'] },
  { id: 'about', label: 'About', rooms: ['about'] },
  { id: 'moments', label: 'Photos', rooms: ['moments'] },
  { id: 'awards', label: 'Awards', rooms: ['awards'] },
  { id: 'stack', label: 'Tools', rooms: ['stack', 'github'] },
  { id: 'inquire', label: 'Contact', rooms: ['inquire'] },
];
