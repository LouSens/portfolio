import React, { useEffect, useState } from 'react';

const LINKS = [['projects', 'Projects'], ['tools', 'Tools'], ['education', 'Education'], ['awards', 'Awards']];

export default function Navbar() {
  const [on, setOn] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => setOn((was) => (e.isIntersecting ? e.target.id : was === e.target.id ? '' : was))), { rootMargin: '-45% 0px -50%' });
    LINKS.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);
  return (
    <nav className="nav" aria-label="Main">
      <div>
        <a className="me" href="#top">David Kurniawan</a>
        {LINKS.map(([id, label]) => <a key={id} href={`#${id}`} className={`to-${id}`} aria-current={on === id ? 'true' : undefined}>{label}</a>)}
        <a className="c" href="#contact">Contact<span>{'\u00a0'}me</span></a>
      </div>
    </nav>
  );
}
