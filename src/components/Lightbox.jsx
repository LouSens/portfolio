import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Close, Left, Right } from './Icons';

/* One viewer for every picture, with next and previous and the arrow keys. A native dialog keeps the focus inside. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const box = useRef(null);
  const item = items[index];
  const step = (d) => onIndex((index + d + items.length) % items.length);
  useEffect(() => { box.current.showModal(); }, []);
  const key = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'Escape') e.stopPropagation();
  };
  return createPortal(
    <dialog ref={box} className="viewer dark" aria-label={item.caption} data-lenis-prevent onClose={onClose} onKeyDown={key} onClick={(e) => e.target.tagName !== 'BUTTON' && !e.target.closest('button') && e.target.tagName !== 'IMG' && box.current.close()}>
      <img src={item.src} alt={item.caption} />
      <div>
        <p>{item.caption}</p>
        {items.length > 1 && <><button type="button" className="round" onClick={() => step(-1)} aria-label="Previous picture"><Left /></button><button type="button" className="round" onClick={() => step(1)} aria-label="Next picture"><Right /></button></>}
        <button type="button" className="round" onClick={() => box.current.close()} aria-label="Close"><Close /></button>
      </div>
    </dialog>,
    document.body
  );
}
