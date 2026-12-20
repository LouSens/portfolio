import React, { useEffect, useRef, useState } from 'react';
import { Check, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

/* CV download. The button confirms the click for a moment; a browser cannot tell us when the file has landed. */
export default function ResumeButton({ className = 'btn btn-soft' }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const onClick = () => {
    clearTimeout(timer.current);
    setDone(true);
    timer.current = setTimeout(() => setDone(false), 2500);
  };
  const Icon = done ? Check : Download;
  return (
    <a href={encodeURI(PERSONAL_INFO.resumeUrl)} download="CV_David_Kurniawan.pdf" onClick={onClick} className={`${className} gap-2`}>
      <Icon size={18} aria-hidden="true" /> Download CV
    </a>
  );
}
