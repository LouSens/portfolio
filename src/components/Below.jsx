import React from 'react';
import { useLean } from '../utils/lean';
import Projects from './Projects';
import About from './About';
import AwardsSection from './AwardsSection';
import Contact from './Contact';
import AllTools from './AllTools';

/* Everything under the stage, fetched after the first screen is up */
export default function Below() {
  return (
    <div ref={useLean()}>
      <Projects />
      <About />
      <AwardsSection />
      <Contact />
      <AllTools />
    </div>
  );
}
