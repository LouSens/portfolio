import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ResumeButton() {
  return <a href={encodeURI(PERSONAL_INFO.resumeUrl)} download="CV_David_Kurniawan.pdf" className="btn pale">Download CV</a>;
}
