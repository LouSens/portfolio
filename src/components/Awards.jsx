import React from 'react';
import { AWARDS, OLDER_AWARDS } from '../data/showcase';

export default function Awards({ onPictures }) {
  return (
    <section id="awards">
      <div className="wrap">
        <div className="head in"><h2>Awards</h2></div>
        <div className="aw">
          {AWARDS.map((a, i) => (
            <figure key={a.text} className={i ? 'in' : 'a1 in'} style={{ '--d': i % 3 }}>
              <img src={`/show/a-${i}.webp`} width="600" height="400" loading="lazy" decoding="async" alt="" />
              <figcaption>
                <h3><button type="button" className="over" aria-label={`${a.title}, see pictures`} onClick={() => onPictures(a.pictures)}>{a.title}</button></h3>
                <p>{a.text}</p>
                {a.links && <p className="files">{a.links.map((l) => <a key={l.href} className="link" href={encodeURI(l.href)} target="_blank" rel="noopener">{l.label}</a>)}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="rows">
          {OLDER_AWARDS.map((a) => (
            <li key={a.title}><b>{a.title}</b><span>{a.text}{a.pictures && <>. <button type="button" className="link" onClick={() => onPictures(a.pictures)}>See certificates</button></>}</span><span>{a.year}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
