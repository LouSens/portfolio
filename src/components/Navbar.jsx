import React, { useEffect, useRef, useState } from 'react';
import { Close, Menu } from './Icons';
import { HOME, homeUrl, navigate } from '../utils/route';
import { NAV_SECTIONS, useActiveRoom } from '../utils/roomStore';
import Logo from './Logo';
import ResumeButton from './ResumeButton';

/* One solid bar that takes the ground of the scene below it. CV and Contact are always in it, on a phone too. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveRoom();
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const esc = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    navigate(HOME, id);
  };
  const links = NAV_SECTIONS.map((l) => (
    <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} aria-current={l.rooms.includes(active) ? 'true' : undefined}>{l.label}</a>
  ));

  return (
    <header className="nav" data-open={open || undefined}>
      <div className="nav-bar">
        <a href={homeUrl()} onClick={go(null)} className="nav-name" aria-label="David Kurniawan, back to the top">
          <Logo className="nav-logo" />
          <span data-off={active === 'hero' || undefined}>David Kurniawan</span>
        </a>
        <nav aria-label="Main" className="nav-links">{links}</nav>
        <div className="nav-always">
          <a href="#inquire" onClick={go('inquire')} aria-current={active === 'inquire' ? 'true' : undefined}>Contact</a>
          <ResumeButton className="nav-cv" label="CV" />
          <button ref={toggle} type="button" className="nav-menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="nav-sheet" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <Close size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <nav id="nav-sheet" className="nav-sheet" aria-label="Menu" inert={open ? undefined : ''}>{links}</nav>
    </header>
  );
}
