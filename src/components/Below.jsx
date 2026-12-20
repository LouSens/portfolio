import React from 'react';
import About from './About';
import PhotoPiles from './PhotoPiles';
import AwardsSection from './AwardsSection';
import ToolShelf from './ToolShelf';
import { GithubRoom } from './ActivitySection';
import ScopeInquiryDrawer from './ScopeInquiryDrawer';

/* Everything under the projects, fetched after the first screen is up */
export default function Below() {
  return (
    <>
      <section id="about" className="sec"><About /></section>
      <section id="moments" className="sec"><PhotoPiles /></section>
      <AwardsSection />
      <section id="stack" className="sec"><ToolShelf /></section>
      <section id="github" className="sec"><GithubRoom near /></section>
      <ScopeInquiryDrawer />
    </>
  );
}
