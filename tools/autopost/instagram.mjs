// Publish a Reel with the "Instagram API with Instagram Login" (no Facebook Page needed).
// Uses resumable upload, so the video does not need a public URL.
// Secrets: IG_USER_ID, IG_ACCESS_TOKEN (long-lived, 60 days; see docs/AUTOPOST.md).
import fs from 'node:fs';
import { env, j } from './lib.mjs';
const G = 'https://graph.instagram.com/v23.0';
export async function igPublish({ file, caption }) {
  const tok = env('IG_ACCESS_TOKEN'), uid = env('IG_USER_ID');
  const c = await j(`${G}/${uid}/media`, { method: 'POST', body: new URLSearchParams({ media_type: 'REELS', upload_type: 'resumable', caption, share_to_feed: 'true', access_token: tok }) });
  const size = fs.statSync(file).size;
  const up = await fetch(c.uri || `https://rupload.facebook.com/ig-api-upload/v23.0/${c.id}`, { method: 'POST', headers: { Authorization: `OAuth ${tok}`, offset: '0', file_size: String(size) }, body: fs.readFileSync(file) });
  if (!up.ok) throw new Error(`IG upload ${up.status} ${(await up.text()).slice(0, 300)}`);
  for (let i = 0; i < 40; i++) {
    const s = await j(`${G}/${c.id}?fields=status_code,status&access_token=${tok}`);
    if (s.status_code === 'FINISHED') break;
    if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') throw new Error('IG processing failed: ' + JSON.stringify(s));
    await new Promise(r => setTimeout(r, 15000));
  }
  const p = await j(`${G}/${uid}/media_publish`, { method: 'POST', body: new URLSearchParams({ creation_id: c.id, access_token: tok }) });
  return p.id;
}
