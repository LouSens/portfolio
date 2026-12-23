import { useEffect, useState } from 'react';
import SNAPSHOT from '../data/githubSnapshot.json';
import { GITHUB_USER } from '../data/portfolioData';

/* Commit numbers. The snapshot, counted from git history, ships with the site and is there at once. One public call then
   asks GitHub for a newer total; the answer is kept for an hour. The higher number wins, so a limited or partial answer
   never shows less than the snapshot. */
const KEY = `dk-commits-${GITHUB_USER}`;
const HOUR = 60 * 60 * 1000;
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || null;
  } catch {
    return null;
  }
};

export function useCommits() {
  const [live, setLive] = useState(() => read()?.n || 0);
  useEffect(() => {
    if (Date.now() - (read()?.at || 0) < HOUR) return undefined;
    const ctl = new AbortController();
    const ask = setTimeout(() => {
      fetch(`https://api.github.com/search/commits?q=author:${GITHUB_USER}&per_page=1`, { signal: ctl.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (!d?.total_count) return;
          setLive(d.total_count);
          localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), n: d.total_count }));
        })
        .catch(() => {});
    }, 4000);
    return () => {
      clearTimeout(ask);
      ctl.abort();
    };
  }, []);
  return [{
    total: Math.max(live, SNAPSHOT.commits).toLocaleString('en-US'),
    repositories: SNAPSHOT.repositories,
    since: new Date(SNAPSHOT.firstCommit).getFullYear(),
  }];
}
