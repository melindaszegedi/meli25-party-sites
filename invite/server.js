// Meli's 25th – invitation site + RSVP collector
// Run with:  node server.js   → then open http://localhost:3000
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const CSV = path.join(__dirname, 'rsvps.csv');

if (!fs.existsSync(CSV)) {
  fs.writeFileSync(CSV, 'timestamp,name,email,personality,answer\n');
}

const TYPES = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.ico':'image/x-icon' };
const esc = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';

const server = http.createServer((req, res) => {
  // --- RSVP endpoint ---
  if (req.method === 'POST' && req.url === '/api/rsvp') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 1e5) req.destroy(); });
    req.on('end', () => {
      try {
        const d = JSON.parse(body);
        const row = [new Date().toISOString(), d.name, d.email, d.personality, d.answer].map(esc).join(',') + '\n';
        fs.appendFileSync(CSV, row);
        console.log(`RSVP → ${d.name} <${d.email}> · ${d.personality || '-'} · ${d.answer}`);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end('{"ok":true}');
      } catch (e) {
        res.writeHead(400); res.end('bad request');
      }
    });
    return;
  }

  // --- quick peek at responses in the browser (only for you) ---
  if (req.method === 'GET' && req.url === '/admin/rsvps.csv') {
    res.writeHead(200, { 'Content-Type': 'text/csv' });
    res.end(fs.readFileSync(CSV));
    return;
  }

  // --- static files ---
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const file = path.join(__dirname, 'public', path.normalize(p).replace(/^(\.\.[\/\\])+/, ''));
  if (!file.startsWith(path.join(__dirname, 'public'))) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log('🎉 Meli\'s invitation is live!');
  console.log(`   Open:      http://localhost:${PORT}`);
  console.log(`   Responses: ${CSV}`);
});
