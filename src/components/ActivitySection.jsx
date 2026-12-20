import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GITHUB_USER } from '../data/portfolioData';
import { fetchGitHub, readCache, isFresh, summariseCalendar } from '../utils/github';
import SNAPSHOT from '../data/githubSnapshot.json';

/* The GitHub section: commits, merged pull requests, a day-by-day activity map and languages. */

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const nf = (n) => (typeof n === 'number' ? n.toLocaleString('en-US') : '–');

/* ─── charts: plain SVG, so they follow the theme and weigh nothing ─── */

function Heatmap({ calendar, last = 53, className = '' }) {
  const cell = 11;
  const gap = 3;
  const left = 28;
  const top = 18;
  const weeks = calendar.weeks.slice(-last);
  const w = left + weeks.length * (cell + gap);
  const h = top + 7 * (cell + gap);
  const fills = ['rgb(var(--fg) / 0.07)', 'rgb(var(--accent-rgb) / 0.3)', 'rgb(var(--accent-rgb) / 0.55)', 'rgb(var(--accent-rgb) / 0.8)', 'rgb(var(--accent-rgb) / 1)'];
  let lastMonth = -1;
  return (
    <div className={className}>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label={`${nf(calendar.total)} contributions in the last year`}>
        {['Mon', 'Wed', 'Fri'].map((d, i) => (
          <text key={d} x={0} y={top + (i * 2 + 1) * (cell + gap) + cell - 2} fontSize="9" fill="rgb(var(--fg) / 0.4)">{d}</text>
        ))}
        {weeks.map((wk, x) => {
          const first = wk.find(Boolean);
          const m = first ? Number(first.date.slice(5, 7)) - 1 : -1;
          const label = m !== lastMonth && first && first.date.slice(8, 10) <= '14' ? MONTHS[m] : null;
          if (label) lastMonth = m;
          return (
            <g key={x}>
              {label && <text x={left + x * (cell + gap)} y={10} fontSize="9" fill="rgb(var(--fg) / 0.45)">{label}</text>}
              {wk.map((d, y) =>
                d ? (
                  <rect key={y} x={left + x * (cell + gap)} y={top + y * (cell + gap)} width={cell} height={cell} rx="2.5" fill={fills[d.level ?? (d.count ? 2 : 0)]}>
                    <title>{`${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}</title>
                  </rect>
                ) : null
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Languages({ languages }) {
  const top = languages.slice(0, 8);
  const rest = languages.slice(8).reduce((n, l) => n + l.share, 0);
  const shade = (i) => (i === 0 ? 'var(--accent)' : `rgb(var(--fg) / ${Math.max(0.12, 0.62 - i * 0.07)})`);
  return (
    <div>
      <div className="flex h-3 rounded-full overflow-hidden bg-white/[0.06]" role="img" aria-label="Language share by code size">
        {top.map((l, i) => (
          <span key={l.name} style={{ width: `${l.share * 100}%`, background: shade(i) }} title={`${l.name} ${(l.share * 100).toFixed(1)}%`} />
        ))}
        {rest > 0 && <span style={{ width: `${rest * 100}%`, background: 'rgb(var(--fg) / 0.1)' }} />}
      </div>
      <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(min(9rem,100%),1fr))] gap-x-5 gap-y-2 text-sm">
        {top.map((l, i) => (
          <li key={l.name} className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: shade(i) }} />
            <span className="text-white/85 whitespace-nowrap">{l.name}</span>
            <span className="ml-auto text-white/60 tabular-nums text-xs">{(l.share * 100).toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─── GitHub block ─── */

/* The numbers come from two places. The snapshot (built from git history, shipped with the site) is there at once,
   so the section never waits or goes blank. Live GitHub data replaces it when the browser can reach the API, and the
   last live copy is kept in the browser. If GitHub is rate limited, the section simply keeps what it has. */
function GitHubBlock({ near }) {
  const [live, setLive] = useState(() => readCache()?.data || null);
  // Start once the room has been reached, and keep going if you scroll on
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (near) setStarted(true);
  }, [near]);

  // Load once, then check again every few minutes while the page is open. A cached copy under 30 minutes old is reused.
  useEffect(() => {
    if (!started) return undefined;
    const ctl = new AbortController();
    const load = () => {
      const cached = readCache();
      if (cached && isFresh(cached)) {
        setLive(cached.data);
        return;
      }
      fetchGitHub(ctl.signal).then(setLive).catch(() => {});
    };
    load();
    const timer = setInterval(() => !document.hidden && load(), 5 * 60 * 1000);
    return () => {
      clearInterval(timer);
      ctl.abort();
    };
  }, [started]);

  const snapCal = useMemo(() => summariseCalendar(SNAPSHOT.days), []);
  const cal = live?.calendar || snapCal;
  // Live numbers win when they are higher, so a partial or private-repo-blind response never shows less than the build knew
  const commits = Math.max(live?.commits ?? 0, SNAPSHOT.commits);
  const opened = Math.max(live?.pullRequests ?? 0, SNAPSHOT.pullRequests ?? 0);
  const merged = Math.max(live?.mergedPullRequests ?? 0, SNAPSHOT.mergedPullRequests ?? 0);
  const repoCount = live?.profile?.publicRepos ?? SNAPSHOT.repositories;
  // Counted from source files. GitHub's own figure counts the saved output inside notebooks, which swamps real code.
  const languages = SNAPSHOT.languages.filter((l) => l.name !== 'C#');
  const since = live?.profile?.createdAt ? new Date(live.profile.createdAt).getFullYear() : new Date(SNAPSHOT.firstCommit).getFullYear();

  return (
    <div>
      <div className="git">
        <div className="tile tile-accent git-stat">
          <p>Commits</p>
          <div><strong>{nf(commits)}</strong><span>in {nf(repoCount)} repositories since {since}</span></div>
        </div>
        <div className="tile git-stat git-merged">
          <p>Pull requests</p>
          <div><strong>{nf(merged)}</strong><span>merged, of {nf(opened)} opened</span></div>
        </div>
        <div className="tile git-wide git-map">
          <h4>Contributions by day</h4>
          {/* A phone shows the last six months, so the squares stay readable without sideways scrolling */}
          <Heatmap calendar={cal} className="hidden md:block" />
          <Heatmap calendar={cal} last={26} className="md:hidden" />
        </div>
        <div className="tile git-wide">
          <h4>Languages</h4>
          <Languages languages={languages} />
        </div>
      </div>

      <p className="mt-5 text-xs text-white/60 flex flex-wrap items-center gap-x-3">
        <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-white/60 hover:text-white">
          github.com/{GITHUB_USER} <ArrowUpRight size={11} />
        </a>
      </p>
    </div>
  );
}

/* ─── room ─── */

export function GithubRoom({ near }) {
  return (
    <div className="wrap">
      <div className="head"><h2>GitHub activity</h2></div>
      <GitHubBlock near={near} />
    </div>
  );
}
