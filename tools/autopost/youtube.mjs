// Upload a video to YouTube as PRIVATE with publishAt (YouTube flips it public at that time).
// Secrets: YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN_EN (English channel). Quota: ~1600 units per upload (10,000/day).
import fs from 'node:fs';
import crypto from 'node:crypto';
import { env, j, HI } from './lib.mjs';
// The ONLY channel we post to: English "Ramayan Retold" (@ramayan.retold). The same Google account also owns the
// Hindi channel (UChUBWQw9a-ZUILid1BQTYmg, reserved for month 2); a token picked for it uploads there. See docs/AUTOPOST.md.
export const YT_CHANNEL = HI ? 'UChUBWQw9a-ZUILid1BQTYmg' : 'UCX6-yo5ABbBrcWcnQAiCSTA';   // AP_LANG=hi: Hindi channel queue only
// Keys (GitHub secrets): YT_REFRESH_TOKEN_EN = English channel (used here). YT_REFRESH_TOKEN = Hindi channel
// UChUBWQw9a-ZUILid1BQTYmg, kept for month 2 (do NOT use it for English posts).
export const YT_TOKEN_SECRET = HI ? 'YT_REFRESH_TOKEN' : 'YT_REFRESH_TOKEN_EN';
// Short fingerprint of the refresh token, so a token known to be for the wrong channel can be held back.
export const ytTokenTag = () => crypto.createHash('sha256').update(env(YT_TOKEN_SECRET)).digest('hex').slice(0, 12);
async function accessToken() {
  const body = new URLSearchParams({ client_id: env('YT_CLIENT_ID'), client_secret: env('YT_CLIENT_SECRET'), refresh_token: env(YT_TOKEN_SECRET), grant_type: 'refresh_token' });
  return (await j('https://oauth2.googleapis.com/token', { method: 'POST', body })).access_token;
}
// privacy: 'private' + publishAtISO for scheduled; 'unlisted' / 'private' without publishAt for tests.
export async function ytUpload({ file, title, description, publishAt, privacy = 'private' }) {
  const tok = await accessToken();
  const meta = { snippet: { title, description, categoryId: '24', defaultLanguage: HI ? 'hi' : 'en' },
    status: { privacyStatus: privacy, selfDeclaredMadeForKids: false, ...(publishAt ? { publishAt } : {}) } };
  const size = fs.statSync(file).size;
  const r = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', {
    method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Length': String(size), 'X-Upload-Content-Type': 'video/mp4' }, body: JSON.stringify(meta) });
  if (!r.ok) throw new Error(`YT init ${r.status} ${(await r.text()).slice(0, 400)}`);
  const up = r.headers.get('location');
  const put = await fetch(up, { method: 'PUT', headers: { 'Content-Type': 'video/mp4', 'Content-Length': String(size) }, body: fs.readFileSync(file) });
  if (!put.ok) throw new Error(`YT upload ${put.status} ${(await put.text()).slice(0, 400)}`);
  const v = await put.json();
  return { id: v.id, channelId: v.snippet?.channelId };
}
// Set a custom thumbnail (JPEG <= 2 MB). Needs the channel to be allowed custom thumbnails (phone-verified).
export async function ytThumb(videoId, file) {
  const tok = await accessToken();
  const r = await fetch(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${videoId}&uploadType=media`, {
    method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'image/jpeg' }, body: fs.readFileSync(file) });
  if (!r.ok) throw new Error(`YT thumb ${r.status} ${(await r.text()).slice(0, 300)}`);
  return true;
}
