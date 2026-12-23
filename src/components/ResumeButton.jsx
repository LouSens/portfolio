import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function ResumeButton({ className = 'btn btn-quiet', label = 'Download CV' }) {
  return (
    <a href={encodeURI(PERSONAL_INFO.resumeUrl)} download="CV_David_Kurniawan.pdf" className={className} aria-label={label === 'Download CV' ? undefined : 'Download CV'}>
      {label}
    </a>
  );
}
