import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Close, Menu } from './Icons';
import { HOME, navigate, routeUrl } from '../utils/route';
import { NAV_SECTIONS, useActiveRoom } from '../utils/roomStore';
import Logo from './Logo';
import ResumeButton from './ResumeButton';

/* Two floating pills: the logo on the left, the sections on the right. The name joins the logo once the big one has scrolled away. On a phone the sections fold into a sheet. */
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

  // One highlight slides between the links: to the one under the pointer, and back to the current section
  const bar = useRef(null);
  const slide = (link) => {
    const el = bar.current;
    const to = link || el.querySelector('[aria-current]');
    el.style.setProperty('--on', to ? 1 : 0);
    if (!to) return;
    el.style.setProperty('--x', `${to.offsetLeft}px`);
    el.style.setProperty('--w', `${to.offsetWidth}px`);
  };
  useLayoutEffect(() => {
    if (!bar.current.matches(':hover')) slide();
  }, [active]);
  useEffect(() => {
    const back = () => slide();
    document.fonts?.ready.then(back);
    window.addEventListener('resize', back);
    return () => window.removeEventListener('resize', back);
  }, []);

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
      <a href={routeUrl(HOME)} onClick={go(null)} className="nav-pill nav-name" data-short={route === HOME && active === 'hero' ? '' : undefined} aria-label="David Kurniawan, back to the top">
        <Logo className="w-7 h-7" />
        <span>David Kurniawan</span>
      </a>
      <div className="nav-pill nav-tools">
        <nav ref={bar} aria-label="Main" className="nav-links" onPointerOver={(e) => e.target.closest('a') && slide(e.target.closest('a'))} onPointerLeave={() => slide()}>{links}</nav>
        <button type="button" className="nav-menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="nav-sheet" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <Close size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <button type="button" className="nav-veil" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <div id="nav-sheet" className="nav-sheet" data-open={open} inert={open ? undefined : ''}>
        <nav aria-label="Menu">{links}</nav>
        <ResumeButton className="btn btn-solid" />
      </div>
    </header>
  );
}
