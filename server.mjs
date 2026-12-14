// Local server: serves dist/ and stores demo requests in data/leads.jsonl. No dependencies.
import { createServer } from 'node:http';
import { readFile, appendFile, mkdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(root, 'dist');
const DATA = path.join(root, 'data');
const PORT = Number(process.env.PORT) || 4321;
const HOST = process.env.HOST || '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};
const SECURITY = {
  'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
};

const send = (res, status, body, headers = {}) => {
  res.writeHead(status, { ...SECURITY, ...headers });
  res.end(body);
};
const json = (res, status, obj) => send(res, status, JSON.stringify(obj), { 'Content-Type': MIME['.json'], 'Cache-Control': 'no-store' });

// Simple per-address limit: 5 requests per 10 minutes.
const hits = new Map();
const limited = (ip) => {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
};

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max);

async function lead(req, res) {
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) return json(res, 415, { error: 'json_required' });
  if (limited(req.socket.remoteAddress)) return json(res, 429, { error: 'too_many_requests' });
  let raw = '';
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10_000) return json(res, 413, { error: 'too_large' });
  }
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(res, 400, { error: 'bad_json' });
  }
  if (clean(body.website, 10)) return json(res, 200, { ok: true }); // honeypot: pretend success
  const entry = {
    at: new Date().toISOString(),
    name: clean(body.name, 120),
    email: clean(body.email, 160).toLowerCase(),
    company: clean(body.company, 160),
    size: clean(body.size, 40),
    message: clean(body.message, 2000),
    lang: clean(body.lang, 5),
  };
  if (!entry.name || !entry.company || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(entry.email)) return json(res, 422, { error: 'invalid' });
  await mkdir(DATA, { recursive: true });
  await appendFile(path.join(DATA, 'leads.jsonl'), JSON.stringify(entry) + '\n');
  console.log(`[lead] ${entry.at} ${entry.company} <${entry.email}> ${entry.size}`);
  json(res, 201, { ok: true });
}

async function file(req, res, pathname) {
  let rel;
  try {
    rel = decodeURIComponent(pathname);
  } catch {
    return send(res, 400, 'Bad request');
  }
  let target = path.join(DIST, path.normalize(rel));
  if (target !== DIST && !target.startsWith(DIST + path.sep)) return send(res, 403, 'Forbidden');
  try {
    if ((await stat(target)).isDirectory()) {
      if (!pathname.endsWith('/')) return send(res, 301, '', { Location: pathname + '/' });
      target = path.join(target, 'index.html');
    }
    const body = await readFile(target);
    const ext = path.extname(target);
    const cache = ext === '.html' ? 'no-cache' : pathname.startsWith('/assets/fonts/') ? 'public, max-age=31536000, immutable' : 'public, max-age=3600';
    send(res, 200, req.method === 'HEAD' ? '' : body, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': cache });
  } catch {
    send(res, 404, '<!doctype html><meta charset="utf-8"><title>404</title><p style="font:16px system-ui;padding:40px">Page not found. <a href="/">Home</a></p>', { 'Content-Type': MIME['.html'] });
  }
}

createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (pathname === '/api/lead') return req.method === 'POST' ? await lead(req, res) : json(res, 405, { error: 'method_not_allowed' });
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed');
    await file(req, res, pathname);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) send(res, 500, 'Server error');
  }
}).listen(PORT, HOST, () => console.log(`SmartDesk site → http://${HOST}:${PORT}`));
