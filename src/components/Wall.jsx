import React from 'react';
import { MAIN_PROJECTS } from '../data/mainProjects';

/* The last look at the work before the contact form, which lies over the wall's lower edge. Real screens from the main
   projects, laid on a tilted wall that slides slowly. Neighbours come from different projects.
   Only the small copies are used, and a phone loads the first four of each row. */
const S = '/screenshots';
const ROWS = [
  [
    ['adept', `${S}/adept/cover-sm.webp`],
    ['radar', `${S}/radar/home-sm.webp`],
    ['kerjacerdas', `${S}/kerjacerdas-v2/seeker-dashboard-sm.webp`],
    ['neuralvoid', `${S}/neuralvoid/summary-sm.webp`],
    ['orion', '/media/orion/01-splash.jpg'],
    ['kerjacerdas', `${S}/kerjacerdas-v2/employer-applicants-sm.webp`],
  ],
  [
    ['kerjacerdas', `${S}/kerjacerdas-v2/landing-sm.webp`],
    ['neuralvoid', `${S}/neuralvoid/welcome-sm.webp`],
    ['adept', `${S}/adept/me-radar-sm.webp`],
    ['orion', '/media/orion/08-claim-history.jpg'],
    ['radar', `${S}/radar/bitcoin-sm.webp`],
    ['neuralvoid', `${S}/neuralvoid/when-sm.webp`],
  ],
  [
    ['radar', `${S}/radar/risk-sm.webp`],
    ['adept', `${S}/adept/team-home-sm.webp`],
    ['orion', '/media/orion/06-finance-control.jpg'],
    ['kerjacerdas', `${S}/kerjacerdas-v2/seeker-match-sm.webp`],
    ['neuralvoid', `${S}/neuralvoid/plan-sm.webp`],
    ['adept', `${S}/adept/team-gaps-sm.webp`],
  ],
];
const byId = Object.fromEntries(MAIN_PROJECTS.map((m) => [m.id, m]));

/* A shortcut for the pointer only: the same projects are listed in the pile above for the keyboard and screen readers. */
export default function Wall({ onOpenProject }) {
  return (
    <div className="wall" aria-hidden="true">
      <div className="wall-plane">
        {ROWS.map((row, r) => (
          <div className="wall-row" key={r}>
            {/* Two copies, so the row can loop without a gap */}
            {[0, 1].map((copy) => (
              <div className="wall-set" key={copy}>
                {row.map(([id, src]) => (
                  <button key={src} type="button" tabIndex={-1} style={{ '--card': byId[id].color }} onClick={() => onOpenProject(byId[id].project)}>
                    <img src={src} alt="" width="800" height="500" loading="lazy" decoding="async" draggable={false} />
                  </button>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
