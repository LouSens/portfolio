import React from 'react';
import About from './About';
import AwardsSection from './AwardsSection';
import Laptop from './Laptop';
import { GithubRoom } from './ActivitySection';
import ScopeInquiryDrawer from './ScopeInquiryDrawer';
import Wall from './Wall';

/* Everything under the projects, fetched after the first screen is up */
export default function Below({ onOpenProject }) {
  return (
    <>
      <section id="about" className="sec"><About /></section>
      <AwardsSection />
      <section id="stack" className="sec"><Laptop /></section>
      <section id="github" className="sec"><GithubRoom near /></section>
      <Wall onOpenProject={onOpenProject} />
      <ScopeInquiryDrawer />
    </>
  );
}
