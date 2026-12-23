import React from 'react';
import { MAIN_PROJECTS } from '../data/mainProjects';

/* Two walls of real project screens that curve around the name: left and right on a wide screen, above and below it on
   a phone. Each wall is two facets, and the screens roll along them. Neighbours come from different projects. */
const S = '/screenshots';
const A = `${S}/adept/`, K = `${S}/kerjacerdas-v2/`, N = `${S}/neuralvoid/`, R = `${S}/radar/`, O = '/media/orion/';
const WALLS = [
  [
    [['adept', `${A}cover-sm.webp`], ['radar', `${R}home-sm.webp`], ['kerjacerdas', `${K}seeker-dashboard-sm.webp`], ['neuralvoid', `${N}summary-sm.webp`], ['adept', `${A}team-gaps-sm.webp`], ['orion', `${O}01-splash.jpg`]],
    [['kerjacerdas', `${K}employer-applicants-sm.webp`], ['adept', `${A}me-plan-sm.webp`], ['radar', `${R}risk-sm.webp`], ['kerjacerdas', `${K}seeker-match-sm.webp`], ['neuralvoid', `${N}when-sm.webp`], ['radar', `${R}calendar-sm.webp`]],
  ],
  [
    [['kerjacerdas', `${K}landing-sm.webp`], ['neuralvoid', `${N}welcome-sm.webp`], ['adept', `${A}me-radar-sm.webp`], ['radar', `${R}bitcoin-sm.webp`], ['kerjacerdas', `${K}employer-dashboard-sm.webp`], ['orion', `${O}06-finance-control.jpg`]],
    [['radar', `${R}markets-sm.webp`], ['adept', `${A}team-home-sm.webp`], ['neuralvoid', `${N}plan-sm.webp`], ['adept', `${A}me-role-sm.webp`], ['kerjacerdas', `${K}seeker-learning-plan-sm.webp`], ['radar', `${R}check-sm.webp`]],
  ],
];
const byId = Object.fromEntries(MAIN_PROJECTS.map((m) => [m.id, m.project]));

/* A shortcut for the pointer only: the same projects follow right below for the keyboard and screen readers. */
export default function Walls({ onOpenProject }) {
  return WALLS.map((facets, w) => (
    <div key={w} className={`side side-${w ? 'b' : 'a'}`} aria-hidden="true">
      {facets.map((shots, f) => (
        <div key={f} className={`facet facet-${f + 1}`}>
          <div className="roll">
            {/* Two copies, so the roll can loop without a gap */}
            {[0, 1].map((copy) => (
              <div className="roll-set" key={copy}>
                {shots.map(([id, src]) => (
                  <button key={src} type="button" tabIndex={-1} onClick={() => onOpenProject(byId[id])}>
                    <img src={src} alt="" width="800" height="500" loading="lazy" decoding="async" draggable={false} />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ));
}
