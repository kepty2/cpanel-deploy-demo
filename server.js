'use strict';
const http = require('node:http');
const { version } = require('./package.json');
function handle(req, res) {
  const route = req.url.split('?')[0];
  const headers = { 'Cache-Control': 'no-store' };
  if (route === '/health') {
    res.writeHead(200, { ...headers, 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', version }));
  } else if (route === '/') {
    res.writeHead(200, { ...headers, 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Deployment pilot</title><style>body{font:16px system-ui;background:#101b17;color:#e7f4ec;display:grid;place-items:center;min-height:100vh;margin:0}main{padding:2rem;border:1px solid #3b554b;border-radius:1rem;max-width:85vw}strong{color:#9ee4bd}h1{margin-top:0}</style><main><h1>cPanel deployment pilot</h1><p><strong>Version ${version}</strong> is running.</p><p>GitHub → cPanel</p><p><a style="color:#9ee4bd" href="/health">Health check</a></p></main></html>`);
  } else {
    res.writeHead(404, { ...headers, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}
if (require.main === module) {
  http.createServer(handle).listen(Number(process.env.PORT || 3000), '0.0.0.0');
}
module.exports = { handle };
