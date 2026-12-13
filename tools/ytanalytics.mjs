// Read-only YouTube Analytics for the English channel -> schedule/yt-analytics.json.
// Needs a refresh token that includes the scope https://www.googleapis.com/auth/yt-analytics.readonly.
// Token order: YT_ANALYTICS_TOKEN (dedicated read-only key), else YT_REFRESH_TOKEN_EN (upload key).
// If no token has the scope, it prints the scopes it found and exits 0 (nothing written). Never prints token values.
import fs from 'node:fs';
import { j } from './autopost/lib.mjs';

const SCOPE = 'https://www.googleapis.com/auth/yt-analytics.readonly';
const OUT = 'schedule/yt-analytics.json';

async function access(refresh) {
  const body = new URLSearchParams({ client_id: process.env.YT_CLIENT_ID, client_secret: process.env.YT_CLIENT_SECRET, refresh_token: refresh, grant_type: 'refresh_token' });
  const t = await j('https://oauth2.googleapis.com/token', { method: 'POST', body });
  const info = await j('https://oauth2.googleapis.com/tokeninfo?access_token=' + t.access_token);
  return { token: t.access_token, scopes: (info.scope || '').split(' ') };
}

let auth;
for (const name of ['YT_ANALYTICS_TOKEN', 'YT_REFRESH_TOKEN_EN', 'YT_REFRESH_TOKEN']) {
  if (!process.env[name]) { console.log(`${name}: not set`); continue; }
  try {
    const a = await access(process.env[name]);
    console.log(`${name}: scopes = ${a.scopes.map((s) => s.replace('https://www.googleapis.com/auth/', '')).join(', ')}`);
    if (!auth && name !== 'YT_REFRESH_TOKEN' && a.scopes.includes(SCOPE)) auth = a;
  } catch (e) { console.log(`${name}: refresh failed: ${e.message.slice(0, 200)}`); }
}
if (!auth) { console.log('::notice::No English-channel token has yt-analytics.readonly. See docs/AUTOPOST.md "YouTube Analytics".'); process.exit(0); }

const H = { headers: { Authorization: 'Bearer ' + auth.token } };
const day = (d) => d.toISOString().slice(0, 10);
const end = day(new Date()), start = day(new Date(Date.now() - 90 * 864e5));
const q = (p) => j('https://youtubeanalytics.googleapis.com/v2/reports?' + new URLSearchParams({ ids: 'channel==MINE', startDate: start, endDate: end, ...p }), H);
const table = (r) => (r.rows || []).map((row) => Object.fromEntries(r.columnHeaders.map((h, i) => [h.name, row[i]])));

const base = 'views,estimatedMinutesWatched,averageViewDuration,averageViewPercentage,likes,comments,shares,subscribersGained';
let videos;
try { videos = table(await q({ dimensions: 'video', metrics: 'engagedViews,' + base, sort: '-views', maxResults: '200' })); }
catch (e) { console.log('engagedViews not accepted, retrying without it: ' + e.message.slice(0, 150)); videos = table(await q({ dimensions: 'video', metrics: base, sort: '-views', maxResults: '200' })); }
const traffic = table(await q({ dimensions: 'insightTrafficSourceType', metrics: 'views,estimatedMinutesWatched' }));
const daily = table(await q({ dimensions: 'day', metrics: 'views,subscribersGained', sort: 'day' }));

fs.writeFileSync(OUT, JSON.stringify({ _doc: 'Auto-written by tools/ytanalytics.mjs (yt-analytics Action). English channel, last 90 days. engagedViews = views after the first seconds (Shorts "stayed to watch"); views count from first play.', updated: new Date().toISOString(), start, end, videos, traffic, daily }, null, 1) + '\n');
console.log(`wrote ${OUT}: ${videos.length} videos`);
