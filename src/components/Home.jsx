import React, { useEffect, useState } from 'react';
import { lite } from '../utils/videos';
import Hero from './Hero';
import Projects from './Projects';
import ProjectDialog from './ProjectDialog';
import Tools from './Tools';
import Education from './Education';
import Awards from './Awards';
import Contact from './Contact';
import Lightbox from './Lightbox';

export default function Home({ covered }) {
  const [open, setOpen] = useState(null);
  const [pictures, setPictures] = useState(null);

  // Each part rises once when it comes into view. What is already on screen stays as it is.
  useEffect(() => {
    const root = document.documentElement;
    if (lite) {
      root.classList.add('lite');
      return undefined;
    }
    const parts = [...document.querySelectorAll('.in')];
    parts.forEach((el) => el.getBoundingClientRect().top < window.innerHeight && el.classList.add('see'));
    root.classList.add('js');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('see');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8%' });
    parts.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const show = (items) => setPictures({ items, index: 0 });
  return (
    <>
      <main>
        <Hero onOpen={setOpen} />
        <Projects onOpen={setOpen} />
        <Tools />
        <Education onPictures={show} />
        <Awards onPictures={show} />
      </main>
      <Contact />
      {open && !covered && <ProjectDialog id={open} onClose={() => setOpen(null)} />}
      {pictures && <Lightbox items={pictures.items} index={pictures.index} onClose={() => setPictures(null)} onIndex={(index) => setPictures({ ...pictures, index })} />}
    </>
  );
}
