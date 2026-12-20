import React, { useState } from 'react';
import { Plus } from './Icons';

/* The less important part of a list, closed until asked for. The button sits above it, so nothing on screen moves
   except the list itself gliding open and shut. */
export default function More({ label, children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="more" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Show less' : label}<Plus size={20} /></button>
      <div className="more-body" data-open={open} inert={open ? undefined : ''}><div>{children}</div></div>
    </>
  );
}
