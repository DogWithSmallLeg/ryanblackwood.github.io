import http from 'node:http';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { root } from './build.mjs';

const dev = process.argv.includes('--dev');
function rebuild() {
  execFileSync(process.execPath, [path.join(root, 'scripts/build.mjs')], { stdio: 'inherit' });
}
if (dev) rebuild();
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.svg':'image/svg+xml', '.webp':'image/webp', '.pdf':'application/pdf' };
const pages = new Set(['index.html','project.html','powertiles.html','homelab.html','manufacturing.html','app.js','data.js','styles.css','favicon.svg']);
http.createServer(async (req, res) => {
  try {
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405); res.end(); return; }
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const name = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (!pages.has(name) && !/^assets\/[a-zA-Z0-9/_().-]+$/.test(name)) { res.writeHead(404); res.end(); return; }
    const file = path.resolve(root, name);
    if (!file.startsWith(path.resolve(root) + path.sep)) { res.writeHead(403); res.end(); return; }
    if (dev && name.endsWith('.html')) rebuild();
    const bytes = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch { res.writeHead(404); res.end(); }
}).listen(Number(process.env.PORT || 4173), '127.0.0.1', () => console.log('Portfolio: http://127.0.0.1:' + (process.env.PORT || 4173)));
