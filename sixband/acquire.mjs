import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

// Evidence acquisition is a build-time utility, never part of the offline entrypoint.
const directory = path.resolve('.makefun-kit/sixband-sources');
fs.mkdirSync(directory, { recursive: true });
const decode = value => value.replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
  .replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal)))
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const text = html => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '))
  .replace(/\s+/g, ' ').trim();
const list = process.argv.slice(2);
if (!list.length) throw Error('Pass one or more source URLs.');
const results = await Promise.allSettled(list.map(async url => {
  const id = crypto.createHash('sha256').update(url).digest('hex').slice(0, 12);
  const response = await fetch(url, { signal: AbortSignal.timeout(40000), headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!response.ok) throw Error(`${response.status} ${url}`);
  const html = await response.text();
  const published = [...html.matchAll(/(?:datePublished|dateModified|article:published_time|article:modified_time|date_created|date_published)["']?\s*(?:content=["']|[:=]\s*["'])\s*([^"'<>]+)/gi)]
    .map(match => ({ field: match[0].split(/["'\s:=]/)[0], value: match[1] }));
  const articles = [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi)].map(match => match[1]);
  const article = articles.sort((a, b) => b.length - a.length)[0] || html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  const result = { id, url, accessedUtc: new Date().toISOString(), title: text(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || ''), published, text: text(article) };
  fs.writeFileSync(path.join(directory, `${id}.json`), JSON.stringify(result, null, 2));
  return { id, url, title: result.title, published, excerpt: result.text.slice(0, 240) };
}));
for (const result of results) console.log(JSON.stringify(result.status === 'fulfilled' ? result.value : { error: result.reason.message }));
