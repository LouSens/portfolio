// Refreshes the public numbers in src/data/githubSnapshot.json: contribution calendar, commits, pull requests.
// Run: node scripts/snapshot-github-public.mjs   (no token on purpose, so only public activity is counted)
import fs from 'node:fs';
const USER = 'LouSens', file = new URL('../src/data/githubSnapshot.json', import.meta.url), api = 'https://api.github.com';
const get = async (url) => { const r = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) throw new Error(`${r.status} ${url}`); return r; };
const total = async (kind, q) => (await (await get(`${api}/search/${kind}?q=author:${USER}${q}&per_page=1`)).json()).total_count;
const s = JSON.parse(fs.readFileSync(file, 'utf8'));
s.days = (await (await get(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)).json()).contributions;
s.commits = Math.max(s.commits, await total('commits', ''));
s.pullRequests = await total('issues', '+type:pr');
s.mergedPullRequests = await total('issues', '+type:pr+is:merged');
try { s.repositories = (await (await get(`${api}/users/${USER}`)).json()).public_repos; } catch (e) { console.log('kept repositories', e.message); }
for (const r of s.repos) {
  try {
    const last = /[?&]page=(\d+)>; rel="last"/.exec((await get(`${api}/repos/${USER}/${r.name}/commits?author=${USER}&per_page=1`)).headers.get('link') || '');
    if (last) r.commits = Math.max(r.commits, Number(last[1]));
  } catch (e) { console.log('kept', r.name, e.message); }
}
s.generatedAt = new Date().toISOString().slice(0, 10);
fs.writeFileSync(file, JSON.stringify(s));
console.log({ commits: s.commits, pr: s.pullRequests, merged: s.mergedPullRequests, repos: s.repositories, days: s.days.length });
