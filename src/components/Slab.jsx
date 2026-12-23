import React from 'react';
import { small, srcSet } from '../utils/img';

/* A picture as an object: the front, an edge you can see and a shadow on its own plane. */
export default function Slab({ src, alt = '', sizes = '92vw', lean, onClick, label, className = '', style, eager }) {
  const front = <img src={small(src)} srcSet={src.endsWith('.webp') ? srcSet(src) : undefined} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
  return (
    <div className={`thing ${className}`} style={style}>
      <div className="thing-body" data-lean={lean ? '' : undefined}>
        <i className="thing-shade" /><i /><i /><i />
        {onClick ? <button type="button" onClick={onClick} aria-label={label}>{front}</button> : front}
      </div>
    </div>
  );
}
