import React, { useEffect, useState } from 'react';
import { Close, Menu } from './Icons';
import { HOME, navigate, routeUrl } from '../utils/route';
import { NAV_SECTIONS, useActiveRoom } from '../utils/roomStore';
import Logo from './Logo';
import ResumeButton from './ResumeButton';

/* Two floating pills: the name on the left, the sections on the right. On a phone the sections fold into a sheet. */
export default function Navbar({ route = HOME }) {
  const [open, setOpen] = useState(false);
  const active = useActiveRoom();

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    document.body.style.overflow = '';
    navigate(route, id);
  };
  const links = NAV_SECTIONS.map((l) => (
    <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} aria-current={l.rooms.includes(active) ? 'true' : undefined}>{l.label}</a>
  ));

  return (
    <header className="nav">
      <a href={routeUrl(HOME)} onClick={go(null)} className="nav-pill nav-name" aria-label="David Kurniawan, back to the top">
        <Logo className="w-7 h-7" />
        <span>David Kurniawan</span>
      </a>
      <div className="nav-pill nav-tools">
        <nav aria-label="Main" className="nav-links">{links}</nav>
        <button type="button" className="nav-menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="nav-sheet" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <Close size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <button type="button" className="nav-veil" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <div id="nav-sheet" className="nav-sheet" data-open={open} inert={open ? undefined : ''}>
        <nav aria-label="Menu">{links}</nav>
        <ResumeButton variant="primary" label="Download resume" />
      </div>
    </header>
  );
}
