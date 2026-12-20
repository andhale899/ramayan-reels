// Shared helpers for the auto-poster. No dependencies (Node 22 fetch).
import fs from 'node:fs';
// AP_LANG=hi -> Hindi channel queue schedule/autopost-hi.json (workflow autopost-hi, docs/HINDI.md)
export const HI = process.env.AP_LANG === 'hi';
export const SCHEDULE = HI ? 'schedule/autopost-hi.json' : 'schedule/autopost.json';
export const load = () => JSON.parse(fs.readFileSync(SCHEDULE, 'utf8'));
// Instagram fields (ig, igUrl, igAt...) are written by Chrome runs through PRs while an Action may be running with an
// older copy in memory. Keep any ig* field that is on disk but missing in memory, so a state save never erases a post.
export const save = (s) => {
  try {
    const disk = JSON.parse(fs.readFileSync(SCHEDULE, 'utf8')), byId = new Map((disk.episodes || []).map((e) => [e.id, e]));
    for (const e of s.episodes || []) for (const [k, v] of Object.entries(byId.get(e.id) || {})) if (k.startsWith('ig') && !(k in e)) e[k] = v;
  } catch {}
  fs.writeFileSync(SCHEDULE, JSON.stringify(s, null, 2) + '\n');
};
export function env(name) { const v = process.env[name]; if (!v) throw new Error(`missing secret/env ${name}`); return v; }
// post.md -> {igCaption, ytTitle, ytDescription}
export function parsePost(path) {
  const t = fs.readFileSync(path, 'utf8');
  const sec = (h) => { const m = t.match(new RegExp('^## ' + h + '[^\\n]*\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))', 'm')); return m ? m[1].trim() : ''; };
  return { igCaption: sec('Instagram caption'), ytTitle: sec('YouTube Shorts title').slice(0, 100), ytDescription: sec('YouTube description') };
}
export async function j(url, opts) {
  const r = await fetch(url, opts); const txt = await r.text();
  let body; try { body = JSON.parse(txt); } catch { body = txt; }
  if (!r.ok) throw new Error(`${opts?.method || 'GET'} ${url.split('?')[0]} -> ${r.status} ${typeof body === 'string' ? body.slice(0, 300) : JSON.stringify(body).slice(0, 500)}`);
  return body;
}
