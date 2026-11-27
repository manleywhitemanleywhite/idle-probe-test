const http = require('http');
const boot = Math.random().toString(36).slice(2, 8);
const t0 = Date.now();
let last = Date.now(), ticks = 0, gaps = [], outOk = 0, outFail = 0, reqs = [];
setInterval(() => { const n = Date.now(); if (n - last > 8000) gaps.push({ at: new Date(last).toISOString(), gapSec: Math.round((n - last) / 100) / 10 }); last = n; ticks++; }, 2000);
setInterval(async () => { try { const r = await fetch('https://example.com/', { signal: AbortSignal.timeout(10000) }); if (r.ok) outOk++; else outFail++; } catch (e) { outFail++; } }, 30000);
http.createServer((q, s) => { reqs.push(new Date().toISOString()); if (reqs.length > 50) reqs.shift(); s.setHeader('content-type', 'application/json'); s.end(JSON.stringify({ boot, up: Math.round((Date.now() - t0) / 1000), ticks, gaps, outOk, outFail, now: new Date().toISOString(), prevReq: reqs.slice(-4) })); }).listen(process.env.PORT || 3000);
